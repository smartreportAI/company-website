"use client";

import { cn } from "@/lib/utils";
import { useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  FileText,
  FileWarning,
  Loader2,
  Upload as IconUpload,
  WifiOff,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useDropzone } from "react-dropzone";
import type { LucideIcon } from "lucide-react";

const mainVariant = {
  initial: { x: 0, y: 0 },
  animate: { x: 20, y: -20, opacity: 0.9 },
};

const API_BASE = (
  typeof process !== "undefined" && process.env.NEXT_PUBLIC_PDF_PARSER_API
    ? process.env.NEXT_PUBLIC_PDF_PARSER_API
    : "https://pdf-parser-backend-production.up.railway.app"
).replace(/\/$/, "");

type UploadErrorState = {
  title: string;
  summary: string;
  detail?: string;
  hint?: string;
  icon: LucideIcon;
};

function truncateText(value: string, limit = 220) {
  if (value.length <= limit) return value;
  return `${value.slice(0, limit).trimEnd()}...`;
}

function cleanErrorMessage(raw: string) {
  return raw.replace(/\s+/g, " ").trim();
}

function getErrorPreview(raw: string) {
  const previewIndex = raw.toLowerCase().indexOf("preview:");
  if (previewIndex === -1) return undefined;

  const preview = raw.slice(previewIndex + "preview:".length).trim();
  return preview ? truncateText(preview, 260) : undefined;
}

function formatUploadError(raw: string): UploadErrorState {
  const message = cleanErrorMessage(raw);
  const lower = message.toLowerCase();

  if (lower.includes("invalid json") || lower.includes("parse error")) {
    return {
      title: "Parser returned malformed data",
      summary:
        "The PDF was uploaded, but the parsing service responded with lab report JSON the app could not safely read.",
      detail: getErrorPreview(message),
      hint: "Try parsing the file once more. If it keeps failing, the backend response for this PDF needs to be corrected.",
      icon: FileWarning,
    };
  }

  if (lower.includes("failed to fetch") || lower.includes("network error")) {
    return {
      title: "Parser service is unreachable",
      summary:
        "The app could not contact the PDF parsing service. This is usually a temporary network or backend availability issue.",
      detail: truncateText(message),
      hint: "Check the backend status, then retry the upload.",
      icon: WifiOff,
    };
  }

  if (
    lower.includes("maximum size") ||
    lower.includes("invalid file type") ||
    lower.includes("pdf only") ||
    lower.includes("upload failed")
  ) {
    return {
      title: "This file could not be uploaded",
      summary: truncateText(message),
      hint: "Use a single PDF file that matches the size limit, then try again.",
      icon: AlertTriangle,
    };
  }

  return {
    title: "Parsing failed",
    summary: truncateText(message),
    hint: "Retry with the same PDF. If the issue persists, inspect the backend response for this document.",
    icon: AlertTriangle,
  };
}

function UploadErrorPanel({ error }: { error: string }) {
  const formatted = formatUploadError(error);
  const Icon = formatted.icon;

  return (
    <div className="w-full rounded-2xl border border-destructive/25 bg-[linear-gradient(180deg,hsl(var(--destructive)/0.12),hsl(var(--destructive)/0.04)_48%,hsl(var(--card))_100%)] p-4 text-left shadow-[0_0_0_1px_hsl(var(--destructive)/0.06)] backdrop-blur-sm sm:p-5">
      <div className="flex items-start gap-3">
        <div className="mt-0.5 rounded-xl border border-destructive/20 bg-destructive/10 p-2 text-destructive">
          <Icon className="h-4 w-4" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-sm font-semibold text-foreground">{formatted.title}</p>
            <span className="rounded-full border border-destructive/20 bg-destructive/10 px-2 py-0.5 text-[11px] font-medium uppercase tracking-[0.16em] text-destructive">
              Parse error
            </span>
          </div>
          <p className="mt-1 text-sm leading-6 text-muted-foreground">{formatted.summary}</p>
          {formatted.detail && (
            <div className="mt-3 rounded-xl border border-white/5 bg-black/20 p-3 text-xs leading-5 text-foreground/80">
              <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-destructive/80">
                Backend preview
              </p>
              <p className="break-words">{formatted.detail}</p>
            </div>
          )}
          {formatted.hint && (
            <p className="mt-3 text-xs leading-5 text-muted-foreground">{formatted.hint}</p>
          )}
        </div>
      </div>
    </div>
  );
}

/** PDF upload for lab report parsing. Themed for ReportForge. Parse button calls POST /parse-and-report (see INTEGRATION.md). */
export function FileUpload({
  onChange,
  onParseSuccess,
  maxSize = 10 * 1024 * 1024, // 10 MB
  accept = "application/pdf",
}: {
  onChange?: (files: File[]) => void;
  onParseSuccess?: (data: { tenantId: string; output: string; reportData: unknown }) => void;
  maxSize?: number;
  accept?: string;
}) {
  const [files, setFiles] = useState<File[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [parseLoading, setParseLoading] = useState(false);
  const [parseError, setParseError] = useState<string | null>(null);
  const [parseSuccess, setParseSuccess] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (newFiles: File[]) => {
    setError(null);
    // Single PDF only: take at most one file (first one)
    const singleFile = newFiles.slice(0, 1);
    const validFiles = singleFile.filter((file) => file.size <= maxSize);

    if (singleFile.length > 0 && validFiles.length === 0) {
      setError(
        `File exceeds the maximum size of ${(maxSize / (1024 * 1024)).toFixed(0)} MB. Please upload a PDF under ${(maxSize / (1024 * 1024)).toFixed(0)} MB.`
      );
      return;
    }

    if (validFiles.length > 0) {
      // Replace any existing file with the new single PDF
      setFiles(validFiles);
      onChange?.(validFiles);
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const acceptMap = accept
    ? accept.split(",").reduce(
        (acc, type) => {
          acc[type.trim()] = [];
          return acc;
        },
        {} as Record<string, string[]>
      )
    : undefined;

  const { getRootProps, isDragActive } = useDropzone({
    multiple: false,
    noClick: true,
    onDrop: handleFileChange,
    onDropRejected: () => {
      setError(`Invalid file type or size. Use PDF only, max ${(maxSize / (1024 * 1024)).toFixed(0)}MB.`);
    },
    accept: acceptMap,
    maxSize,
  });

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
    setParseError(null);
    setParseSuccess(false);
  };

  const handleParseReport = async (e: React.MouseEvent) => {
    e.stopPropagation();
    const file = files[0];
    if (!file) return;
    setParseError(null);
    setParseSuccess(false);
    setParseLoading(true);
    try {
      const formData = new FormData();
      formData.append("pdf", file);
      const response = await fetch(`${API_BASE}/parse-and-report`, {
        method: "POST",
        body: formData,
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        const message = data.detail ?? data.error ?? response.statusText ?? "Upload failed";
        setParseError(typeof message === "string" ? message : "Parse failed");
        return;
      }
      setParseSuccess(true);
      onParseSuccess?.(data);
    } catch (err) {
      setParseError(err instanceof Error ? err.message : "Network error. Please try again.");
    } finally {
      setParseLoading(false);
    }
  };

  return (
    <div className="w-full" {...getRootProps()}>
      <motion.div
        onClick={handleClick}
        whileHover="animate"
        className={cn(
          "group/file relative block w-full cursor-pointer overflow-hidden rounded-xl border border-border bg-card p-8",
          "border-primary/20 transition-colors hover:border-primary/40 hover:bg-card/95",
          "shadow-[0_0_0_1px_hsl(var(--primary)/0.08)]"
        )}
      >
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-primary/[0.06] to-transparent"
          aria-hidden
        />
        <input
          ref={fileInputRef}
          id="file-upload-handle"
          type="file"
          accept={accept}
          multiple={false}
          onChange={(e) => {
            const chosen = e.target.files;
            if (chosen?.length) handleFileChange(Array.from(chosen));
            e.target.value = "";
          }}
          className="hidden"
        />
        <div className="absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,white,transparent)]">
          <GridPattern />
        </div>
        <div className="relative z-10 flex flex-col items-center justify-center">
          <p className="font-display text-base font-medium text-foreground">
            Upload PDF
          </p>
          <p className="mt-1 text-sm font-normal text-muted-foreground">
            Drag or drop your lab report PDF here, or click to upload
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            PDF only, max {(maxSize / (1024 * 1024)).toFixed(0)} MB
          </p>

          {error && (
            <div className="mt-4 w-full max-w-xl">
              <UploadErrorPanel error={error} />
            </div>
          )}

          <div className="relative mx-auto mt-6 w-full max-w-xl">
            {files.length > 0 ? (
              <>
                {files.map((file, idx) => (
                  <motion.div
                    key={"file" + idx}
                    layoutId={"file-" + idx}
                    className={cn(
                      "relative z-40 mx-auto mb-2 flex w-full flex-col items-start justify-start rounded-lg border border-border bg-muted/50 p-4 shadow-sm"
                    )}
                  >
                    <div className="flex w-full items-center justify-between gap-4">
                      <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        layout
                        className="max-w-xs truncate text-sm text-foreground"
                      >
                        {file.name}
                      </motion.p>
                      <motion.button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          removeFile(idx);
                        }}
                        className="text-muted-foreground transition-colors hover:text-foreground"
                        aria-label="Remove file"
                      >
                        <X className="h-4 w-4" />
                      </motion.button>
                    </div>
                    <div className="mt-2 flex w-full justify-between text-xs text-muted-foreground">
                      <span>
                        {(file.size / (1024 * 1024)).toFixed(2)} MB
                      </span>
                      <span>{file.type || "application/pdf"}</span>
                    </div>
                  </motion.div>
                ))}
                <div className="relative z-40 mt-4 flex w-full flex-col items-center gap-3">
                  {parseError && <UploadErrorPanel error={parseError} />}
                  {parseSuccess && (
                    <div className="w-full rounded-2xl border border-primary/20 bg-[linear-gradient(180deg,hsl(var(--primary)/0.14),hsl(var(--primary)/0.05)_52%,hsl(var(--card))_100%)] px-4 py-3 text-left shadow-[0_0_0_1px_hsl(var(--primary)/0.08)]">
                      <p className="text-sm font-medium text-foreground">Report parsed successfully.</p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        Structured lab data is ready below. You can now review it or generate the smart report PDF.
                      </p>
                    </div>
                  )}
                  <Button
                    type="button"
                    size="lg"
                    className="rounded-full"
                    onClick={handleParseReport}
                    disabled={parseLoading}
                  >
                    {parseLoading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Parsing…
                      </>
                    ) : (
                      "Parse report"
                    )}
                  </Button>
                </div>
              </>
            ) : (
              <motion.div
                layoutId="file-upload"
                variants={mainVariant}
                transition={{
                  type: "spring",
                  stiffness: 300,
                  damping: 20,
                }}
                className={cn(
                  "relative z-40 mx-auto flex h-24 w-full max-w-[7rem] items-center justify-center rounded-lg border border-dashed border-border bg-muted/50",
                  "border-primary/20 bg-primary/[0.03]",
                  "group-hover/file:border-primary/40 group-hover/file:bg-primary/5 group-hover/file:shadow-md",
                  isDragActive && "border-primary/50 bg-primary/10"
                )}
              >
                {isDragActive ? (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex flex-col items-center text-sm text-muted-foreground"
                  >
                    Drop here
                    <IconUpload className="mt-1 h-4 w-4 text-primary" />
                  </motion.p>
                ) : (
                  <FileText className="h-8 w-8 text-primary/70 group-hover/file:text-primary" />
                )}
              </motion.div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function GridPattern() {
  const columns = 41;
  const rows = 11;
  return (
    <div className="flex shrink-0 flex-wrap items-center justify-center gap-x-px gap-y-px scale-105 bg-card">
      {Array.from({ length: rows }).map((_, row) =>
        Array.from({ length: columns }).map((_, col) => {
          const index = row * columns + col;
          const isGreenery = index % 5 === 0; // subtle primary tiles
          return (
            <div
              key={`${col}-${row}`}
              className={cn(
                "flex h-10 w-10 shrink-0 rounded-[2px]",
                isGreenery
                  ? "bg-primary/10"
                  : index % 2 === 0
                    ? "bg-muted/30"
                    : "bg-muted/50 shadow-[inset_0_0_1px_2px_hsl(var(--foreground)/0.05)]"
              )}
            />
          );
        })
      )}
    </div>
  );
}
