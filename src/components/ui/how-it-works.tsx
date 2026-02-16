"use client";

import { cn } from "@/lib/utils";
import { Plug, ArrowRightLeft, FileOutput, Share2 } from "lucide-react";
import { motion } from "framer-motion";
import type React from "react";

interface HowItWorksProps extends React.HTMLAttributes<HTMLElement> {}

interface StepCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  benefits: string[];
  index: number;
}

const StepCard: React.FC<StepCardProps> = ({
  icon,
  title,
  description,
  benefits,
  index,
}) => (
  <motion.div
    initial={{ opacity: 0.01, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    whileHover={{
      scale: 1.02,
      transition: { duration: 0.2, ease: "easeOut" },
    }}
    viewport={{ once: true, margin: "-40px" }}
    transition={{ duration: 0.5, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
    className={cn(
      "group relative rounded-2xl border border-border bg-card p-6 text-card-foreground",
      "transition-[box-shadow,border-color,background-color] duration-300 ease-out",
      "hover:shadow-xl hover:shadow-primary/5 hover:border-primary/40 hover:bg-card/90"
    )}
  >
    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
      {icon}
    </div>
    <h3 className="font-display mb-2 text-xl font-semibold text-foreground">{title}</h3>
    <p className="mb-6 text-muted-foreground leading-relaxed">{description}</p>
    <ul className="list-none space-y-3 pl-0">
      {benefits.map((benefit, i) => (
        <li key={i} className="flex items-center gap-3">
          <span className="flex h-4 w-4 flex-shrink-0 items-center justify-center">
            <span className="h-2 w-2 rounded-full bg-primary" />
          </span>
          <span className="text-sm text-muted-foreground leading-snug">{benefit}</span>
        </li>
      ))}
    </ul>
  </motion.div>
);

/**
 * A responsive "How It Works" section for ReportForge.
 * Displays a 4-step lab report workflow with shadcn/ui theme support.
 */
export const HowItWorks: React.FC<HowItWorksProps> = ({
  className,
  ...props
}) => {
  const stepsData = [
    {
      icon: <Plug className="h-6 w-6" />,
      title: "Connect",
      description:
        "Integrate via API or LIS. Seamless connection to your existing lab infrastructure.",
      benefits: [
        "REST API and HL7/FHIR compatibility",
        "LIS plug-and-play integration",
        "Secure, authenticated connections",
      ],
    },
    {
      icon: <ArrowRightLeft className="h-6 w-6" />,
      title: "Transform",
      description:
        "We map and enrich your data—normalizing formats, adding context, and preparing for generation.",
      benefits: [
        "50+ lab formats auto-normalized",
        "Biomarker mapping and validation",
        "Historical trend enrichment",
      ],
    },
    {
      icon: <FileOutput className="h-6 w-6" />,
      title: "Generate",
      description:
        "Reports are created automatically with the right layout, visualizations, and language.",
      benefits: [
        "Patient-friendly language output",
        "Multi-language (English, Hindi & more)",
        "Essential, In-Depth & Adaptive formats",
      ],
    },
    {
      icon: <Share2 className="h-6 w-6" />,
      title: "Deliver",
      description:
        "Output to PDF, S3, WhatsApp, VizApp, or your preferred channel. White-label ready.",
      benefits: [
        "Direct delivery to patients",
        "White-label branding support",
        "API webhooks for real-time sync",
      ],
    },
  ];

  return (
    <section
      id="how-it-works"
      className={cn(
        "relative w-full border-t border-border bg-background py-24 sm:py-32",
        className
      )}
      {...props}
    >
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="mx-auto mb-16 max-w-3xl text-center"
          initial={{ opacity: 0.01, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            How it works
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Four steps from your lab data to patient-ready, multi-language reports.
          </p>
        </motion.div>

        {/* Step indicators with connecting line */}
        <motion.div
          className="relative mx-auto mb-10 w-full max-w-4xl"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <div
            aria-hidden="true"
            className="absolute left-[12.5%] top-1/2 h-0.5 w-[75%] -translate-y-1/2 bg-gradient-to-r from-transparent via-border to-transparent"
          />
          <div className="relative grid grid-cols-4 gap-4">
            {stepsData.map((_, index) => (
              <div
                key={index}
                className="flex h-9 w-9 items-center justify-center justify-self-center rounded-full bg-primary font-display text-sm font-semibold text-primary-foreground ring-4 ring-background shadow-lg"
              >
                {index + 1}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Steps grid */}
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {stepsData.map((step, index) => (
            <StepCard
              key={index}
              icon={step.icon}
              title={step.title}
              description={step.description}
              benefits={step.benefits}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
