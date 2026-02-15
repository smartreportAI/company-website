import React from "react";
import { cn } from "@/lib/utils";

export function ReportForgeWordmark({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "font-brand text-xl font-bold tracking-tight text-foreground",
        className
      )}
      aria-label="ReportForge"
      {...props}
    >
      Report<span className="text-primary">Forge</span>
    </span>
  );
}
