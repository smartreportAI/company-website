"use client";

import { motion } from "framer-motion";
import { HelpCircle, Stethoscope, Building2 } from "lucide-react";
import { SpotlightCard } from "@/components/ui/spotlight-card";

const painPoints = [
  {
    icon: HelpCircle,
    title: "Patients confused",
    description: "Complex medical jargon and dense reports leave patients anxious and uncertain about their results.",
    spotlightColor: "rgba(16, 185, 129, 0.15)",
    animation: {
      rotate: [0, -10, 10, -10, 0],
      transition: {
        duration: 2,
        repeat: Infinity,
        repeatDelay: 3,
        ease: "easeInOut",
      }
    }
  },
  {
    icon: Stethoscope,
    title: "Clinicians overwhelmed",
    description: "Clinicians spend valuable time explaining reports instead of focusing on care and diagnosis.",
    spotlightColor: "rgba(16, 185, 129, 0.15)",
    animation: {
      y: [0, -3, 0],
      transition: {
        duration: 2,
        repeat: Infinity,
        repeatDelay: 2,
        ease: "easeInOut",
      }
    }
  },
  {
    icon: Building2,
    title: "Labs miss differentiation",
    description: "Generic reports don't differentiate your lab or build trust with patients and referral networks.",
    spotlightColor: "rgba(16, 185, 129, 0.15)",
    animation: {
      scale: [1, 1.1, 1],
      transition: {
        duration: 2,
        repeat: Infinity,
        repeatDelay: 2.5,
        ease: "easeInOut",
      }
    }
  },
];

export default function Problem() {
  return (
    <section
      id="problem"
      className="relative py-24 lg:py-32 overflow-hidden border-t border-border bg-background"
    >
      {/* Subtle background gradient */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" aria-hidden />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.h2
          className="font-display text-3xl sm:text-4xl font-bold text-foreground text-center max-w-3xl mx-auto"
          initial={{ opacity: 0.01, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          Reports that confuse patients don&apos;t serve anyone.
        </motion.h2>
        <motion.p
          className="mt-4 text-lg text-muted-foreground text-center max-w-2xl mx-auto"
          initial={{ opacity: 0.01, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
        >
          Traditional lab reports create friction at every step of the patient journey.
        </motion.p>

        <div className="mt-16 grid md:grid-cols-3 gap-6 lg:gap-8">
          {painPoints.map((point, i) => (
            <motion.div
              key={point.title}
              initial={{ opacity: 0.01, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.5,
                delay: i * 0.15,
                ease: "easeOut",
              }}
            >
              <SpotlightCard
                className="p-8 h-full flex flex-col gap-6 group"
                spotlightColor={point.spotlightColor}
              >
                <div className="mb-2 relative flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 border border-primary/20 overflow-hidden">
                  {/* Gradient background on hover */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-primary/20 via-primary/10 to-transparent"
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                  {/* Animated icon */}
                  <motion.div
                    className="relative z-10"
                    animate={point.animation}
                  >
                    <point.icon className="h-5 w-5 text-primary" />
                  </motion.div>
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                    {point.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {point.description}
                  </p>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
