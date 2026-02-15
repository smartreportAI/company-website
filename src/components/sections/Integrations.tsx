"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Code2, Cloud, Database, Zap } from "lucide-react";

const integrations = [
  {
    icon: Code2,
    label: "API-first",
  },
  {
    icon: Cloud,
    label: "AWS",
  },
  {
    icon: Database,
    label: "LIS compatibility",
  },
  {
    icon: Zap,
    label: "50+ lab formats",
  },
];

export default function Integrations() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      id="integrations"
      className="relative py-24 lg:py-32 bg-muted/30"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center"
          initial={{ opacity: 1, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 24 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground">
            Integrations
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            API-first. AWS. LIS compatibility. 50+ lab formats supported. Enterprise-ready.
          </p>
        </motion.div>

        <motion.div
          className="mt-16 flex flex-wrap justify-center gap-6 lg:gap-10"
          initial={{ opacity: 1, y: 32 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 32 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {integrations.map((item, i) => (
            <motion.div
              key={item.label}
              className="flex items-center gap-3 rounded-xl bg-card px-6 py-4 shadow-md border border-border hover:shadow-lg hover:border-primary/30 transition-all"
              initial={{ opacity: 1, scale: 0.98 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 1, scale: 0.98 }}
              transition={{
                duration: 0.4,
                delay: 0.2 + i * 0.08,
              }}
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <item.icon className="h-5 w-5" />
              </div>
              <span className="font-semibold text-foreground">{item.label}</span>
            </motion.div>
          ))}
        </motion.div>

        <motion.p
          className="mt-10 text-center text-muted-foreground"
          initial={{ opacity: 1 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          Connect your LIS, EMR, or custom systems. We handle the rest.
        </motion.p>
      </div>
    </section>
  );
}
