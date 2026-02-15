"use client";

import { motion } from "framer-motion";
import { FileText, Layers, SlidersHorizontal, Merge, LayoutGrid } from "lucide-react";

const reportTypes = [
  {
    name: "Essential",
    description: "Concise, space-efficient, print-first reports that get the job done.",
    icon: FileText,
  },
  {
    name: "In-Depth",
    description: "Detailed reports with rich visualizations for comprehensive analysis.",
    icon: Layers,
  },
  {
    name: "Adaptive",
    description: "Intelligently adapts layout and density to the data at hand.",
    icon: SlidersHorizontal,
  },
  {
    name: "Fusion",
    description: "A blend of concise and detailed—optimal for mixed use cases.",
    icon: Merge,
  },
  {
    name: "Overview",
    description: "High-level, at-a-glance summary for quick decision-making.",
    icon: LayoutGrid,
  },
];

export default function ReportTypes() {
  return (
    <section
      id="report-types"
      className="relative py-24 lg:py-32 border-t border-border bg-muted/30"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center"
          initial={{ opacity: 0.01, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground">
            Report types
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose the format that fits your workflow and patient needs.
          </p>
        </motion.div>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {reportTypes.map((type, i) => (
            <motion.div
              key={type.name}
              className="group rounded-2xl bg-card p-6 shadow-sm border border-border hover:shadow-md hover:-translate-y-0.5 hover:border-primary/30 transition-all duration-300"
              initial={{ opacity: 0.01, y: 20, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.5,
                delay: i * 0.1,
                ease: "easeOut",
              }}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary group-hover:bg-primary/20 transition-colors">
                <type.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold text-foreground">
                {type.name}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {type.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
