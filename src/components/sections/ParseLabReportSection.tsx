"use client";

import { useState, useRef, useEffect } from "react";
import { FileUpload } from "@/components/ui/file-upload";
import {
  ParsedReportView,
  type ParsedReportResponse,
  type ReportData,
} from "@/components/ui/parsed-report-view";
import { Button } from "@/components/ui/button";
import { Loader2, FileDown, ExternalLink } from "lucide-react";

const SMART_REPORT_BASE = (
  (typeof process !== "undefined" && process.env.NEXT_PUBLIC_SMART_REPORT_API) ||
  "https://smart-report-engine.onrender.com"
).replace(/\/$/, "");

type GenerateReportPayload = {
  tenantId: string;
  output: "pdf" | "html";
  reportData: ReportData;
};

type GenerateReportResponse = {
  success?: boolean;
  data?: {
    pdfBase64?: string;
  };
  message?: unknown;
  error?: unknown;
};

function base64ToBlobUrl(base64: string, mime: string): string {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  const blob = new Blob([bytes], { type: mime });
  return URL.createObjectURL(blob);
}

function buildUserErrorMessage(raw: unknown, statusText?: string): string {
  let base: string | undefined;

  if (typeof raw === "string") {
    base = raw;
  } else if (raw && typeof raw === "object") {
    const maybeAny = raw as { message?: unknown; error?: unknown; code?: unknown };
    if (typeof maybeAny.message === "string") {
      base = maybeAny.message;
    } else if (typeof maybeAny.error === "string") {
      base = maybeAny.error;
    }
  }

  if (!base && typeof statusText === "string" && statusText.length > 0) {
    base = statusText;
  }

  if (!base) {
    base = "Smart report generation failed.";
  }

  return `${base} Please try again in a few seconds.`;
}

export default function ParseLabReportSection() {
  const [parsedData, setParsedData] = useState<ParsedReportResponse | null>(null);
  const [generateLoading, setGenerateLoading] = useState(false);
  const [generateError, setGenerateError] = useState<string | null>(null);
  const [generatedPdfBase64, setGeneratedPdfBase64] = useState<string | null>(null);
  const reportRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (parsedData && reportRef.current) {
      reportRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [parsedData]);

  const buildGeneratePayload = (data: ParsedReportResponse): GenerateReportPayload => {
    const basePatientId = data.reportData.patientId || "PT-UNKNOWN";
    return {
      // Keep tenant fixed to the known configured template so QR/meta blocks resolve consistently.
      tenantId: "demo",
      output: "pdf",
      reportData: {
        ...data.reportData,
        // Force a fresh ID per request so backend cache does not return a stale generated report.
        patientId: `${basePatientId}-${Date.now()}`,
      },
    };
  };

  const handleGenerateSmartReport = async () => {
    if (!parsedData) return;
    setGenerateError(null);
    setGeneratedPdfBase64(null);
    setGenerateLoading(true);
    try {
      const payload = buildGeneratePayload(parsedData);
      const res = await fetch(`${SMART_REPORT_BASE}/reports/generate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await res.json().catch(() => ({}))) as GenerateReportResponse;
      if (!res.ok) {
        const raw = json || {};
        const message = buildUserErrorMessage(raw, res.statusText);
        setGenerateError(message);
        return;
      }
      if (json.success && json.data?.pdfBase64) {
        setGeneratedPdfBase64(json.data.pdfBase64);
      } else {
        setGenerateError("No PDF returned from the server. Please try again in a few seconds.");
      }
    } catch (err) {
      const message = buildUserErrorMessage(
        err instanceof Error ? { message: err.message } : undefined,
        "Network error while generating the smart report."
      );
      setGenerateError(message);
    } finally {
      setGenerateLoading(false);
    }
  };

  const handleViewPdf = () => {
    if (!generatedPdfBase64) return;
    const url = base64ToBlobUrl(generatedPdfBase64, "application/pdf");
    window.open(url, "_blank", "noopener,noreferrer");
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  };

  const handleDownloadPdf = () => {
    if (!generatedPdfBase64) return;
    const url = base64ToBlobUrl(generatedPdfBase64, "application/pdf");
    const a = document.createElement("a");
    a.href = url;
    a.download = "smart-report.pdf";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section
      id="upload-pdf"
      className="border-t border-border bg-background py-24 scroll-mt-20"
    >
      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-display mb-2 text-center text-2xl font-bold text-foreground sm:text-3xl">
          Parse a lab report
        </h2>
        <p className="mb-8 text-center text-muted-foreground">
          Upload a PDF to see structured report data with patient info, test results, and AI recommendations.
        </p>
        <div className="mx-auto max-w-2xl">
          <FileUpload
            accept="application/pdf"
            maxSize={10 * 1024 * 1024}
            onParseSuccess={(data) => {
              setParsedData(data as ParsedReportResponse);
              setGeneratedPdfBase64(null);
              setGenerateError(null);
            }}
          />
        </div>
        {parsedData && (
          <div ref={reportRef} className="w-full">
            <ParsedReportView data={parsedData} />
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-4">
              {!generatedPdfBase64 ? (
                <>
                  <Button
                    size="lg"
                    onClick={handleGenerateSmartReport}
                    disabled={generateLoading}
                  >
                    {generateLoading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Generating…
                      </>
                    ) : (
                      "Generate Smart Report"
                    )}
                  </Button>
                  {generateError && (
                    <p className="text-sm text-destructive">{generateError}</p>
                  )}
                </>
              ) : (
                <div className="flex flex-wrap gap-3">
                  <Button size="lg" variant="outline" onClick={handleViewPdf}>
                    <ExternalLink className="mr-2 h-4 w-4" />
                    View PDF
                  </Button>
                  <Button size="lg" variant="outline" onClick={handleDownloadPdf}>
                    <FileDown className="mr-2 h-4 w-4" />
                    Download PDF
                  </Button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
