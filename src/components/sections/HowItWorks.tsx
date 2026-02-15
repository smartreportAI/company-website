"use client";

import { motion } from "framer-motion";
import { Plug, ArrowRightLeft, FileOutput, Share2 } from "lucide-react";

const steps = [
  {
    number: "1",
    icon: Plug,
    title: "Connect",
    description: "Integrate via API or LIS. Seamless connection to your existing lab infrastructure.",
  },
  {
    number: "2",
    icon: ArrowRightLeft,
    title: "Transform",
    description: "We map and enrich your data—normalizing formats, adding context, and preparing for generation.",
  },
  {
    number: "3",
    icon: FileOutput,
    title: "Generate",
    description: "Reports are created automatically with the right layout, visualizations, and language.",
  },
  {
    number: "4",
    icon: Share2,
    title: "Deliver",
    description: "Output to PDF, S3, WhatsApp, VizApp, or your preferred channel. White-label ready.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative py-24 lg:py-32 border-t border-border bg-background"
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
            How it works
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Four steps from your data to patient-ready reports.
          </p>
        </motion.div>

        {/* Timeline / step diagram */}
        <div className="mt-20 relative">
          {/* Connecting line - desktop */}
          <div className="hidden lg:block absolute top-24 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                className="relative flex flex-col items-center text-center"
                initial={{ opacity: 0.01, y: 20, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  duration: 0.5,
                  delay: i * 0.15,
                  ease: "easeOut",
                }}
              >
                {/* Step number circle */}
                <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground font-display text-xl font-bold shadow-lg">
                  {step.number}
                </div>
                <div className="mt-6 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <step.icon className="h-7 w-7" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {step.description}
                </p>
                {i < steps.length - 1 && (
                  <div className="hidden lg:flex absolute top-8 left-[calc(50%+4rem)] w-8 items-center justify-center">
                    <span className="text-primary-300">→</span>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
