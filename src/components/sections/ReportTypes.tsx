"use client";

import { motion } from "framer-motion";
import { FileText, BarChart3 } from "lucide-react";
import { FeatureCard } from "@/components/ui/grid-feature-cards";

const reportTypes = [
  {
    title: "Essential",
    icon: FileText,
    description: "Concise, space-efficient, print-first reports that get the job done.",
  },
  {
    title: "In-Depth",
    icon: BarChart3,
    description: "Detailed reports with rich visualizations for comprehensive analysis.",
  },
];

export default function ReportTypes() {
  return (
    <section
      id="report-types"
      className="relative border-t border-border bg-muted/30 py-24 lg:py-32"
    >
      <div className="mx-auto w-full max-w-5xl space-y-14 px-4 sm:px-6 lg:px-8">
        <motion.div
          className="mx-auto max-w-3xl text-center"
          initial={{ opacity: 0.01, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Report types
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Choose the format that fits your workflow and patient needs.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
          {reportTypes.map((feature, i) => (
            <FeatureCard key={feature.title} feature={feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
