"use client";

import { motion } from "framer-motion";
import {
  FlaskConical,
  Building2,
  Video,
  Heart,
  Microscope,
} from "lucide-react";

const useCases = [
  {
    icon: FlaskConical,
    title: "Diagnostic labs",
    description: "Scale reporting across thousands of tests. Differentiate with patient-friendly output.",
  },
  {
    icon: Building2,
    title: "Hospital chains",
    description: "Unified reporting across locations. Consistent branding and formats.",
  },
  {
    icon: Video,
    title: "Telehealth",
    description: "Deliver reports digitally. Integrate with virtual care platforms.",
  },
  {
    icon: Heart,
    title: "Corporate wellness",
    description: "Employee health screenings with clear, actionable reports.",
  },
  {
    icon: Microscope,
    title: "Research and clinical trials",
    description: "Structured outputs for studies. Multi-site, multi-format support.",
  },
];

export default function UseCases() {
  return (
    <section
      id="use-cases"
      className="relative py-24 lg:py-32 bg-background"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center"
          initial={{ opacity: 0.01, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground">
            Use cases
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Built for the full spectrum of diagnostic and wellness providers.
          </p>
        </motion.div>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8">
          {useCases.map((uc, i) => (
            <motion.div
              key={uc.title}
              className="rounded-2xl bg-muted/50 p-6 border border-border hover:border-primary/30 hover:bg-card transition-all duration-300"
              initial={{ opacity: 0.01, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.5,
                delay: i * 0.1,
                ease: "easeOut",
              }}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <uc.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold text-foreground">
                {uc.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {uc.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
