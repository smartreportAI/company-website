"use client";

import { cn } from "@/lib/utils";
import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Upload as IconUpload, X, FileText, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useDropzone } from "react-dropzone";

const mainVariant = {
  initial: { x: 0, y: 0 },
  animate: { x: 20, y: -20, opacity: 0.9 },
};

const API_BASE =
  typeof process !== "undefined" && process.env.NEXT_PUBLIC_PDF_PARSER_API
    ? process.env.NEXT_PUBLIC_PDF_PARSER_API
    : "https://pdf-parser-backend-ucsr.onrender.com";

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
            <p className="mt-2 text-sm text-destructive">{error}</p>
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
                <div className="relative z-40 mt-4 flex flex-col items-center gap-2">
                  {parseError && (
                    <p className="text-sm text-destructive">{parseError}</p>
                  )}
                  {parseSuccess && (
                    <p className="text-sm text-primary">Report parsed successfully.</p>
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
