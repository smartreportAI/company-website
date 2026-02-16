"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  Code2,
  Cloud,
  Database,
  FileStack,
  Plug,
  Shield,
  Puzzle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { InfiniteSlider } from "@/components/ui/infinite-slider";
import { cn } from "@/lib/utils";

const IntegrationCard = ({
  children,
  className,
  isCenter = false,
}: {
  children: React.ReactNode;
  className?: string;
  isCenter?: boolean;
}) => (
  <div
    className={cn(
      "relative z-20 flex size-12 shrink-0 items-center justify-center rounded-full border border-border bg-card",
      "text-muted-foreground transition-colors hover:border-primary/30 hover:bg-card/90 hover:text-primary",
      className
    )}
  >
    <div className={cn("m-auto size-fit *:size-5", isCenter && "*:size-8")}>
      {children}
    </div>
  </div>
);

const integrations = [
  { icon: Code2, label: "API-first" },
  { icon: Cloud, label: "AWS" },
  { icon: Database, label: "LIS" },
  { icon: FileStack, label: "50+ formats" },
  { icon: Plug, label: "EMR" },
  { icon: Shield, label: "Enterprise" },
];

const row1 = [
  integrations[0],
  integrations[1],
  integrations[2],
  integrations[3],
  integrations[4],
  integrations[5],
];
const row2 = [
  integrations[3],
  integrations[4],
  integrations[5],
  integrations[0],
  integrations[1],
  integrations[2],
];
const row3 = [
  integrations[2],
  integrations[3],
  integrations[0],
  integrations[1],
  integrations[5],
  integrations[4],
];

export default function IntegrationsSection() {
  return (
    <section id="integrations" className="border-t border-border bg-muted/30 py-24 md:py-32">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Infinite Slider Area */}
        <motion.div
          className="group relative mx-auto flex min-h-[180px] max-w-[22rem] flex-col items-center justify-between gap-6 sm:max-w-md"
          initial={{ opacity: 0.01, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          style={{
            maskImage:
              "radial-gradient(ellipse 50% 50% at 50% 50%, #000 70%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 50% 50% at 50% 50%, #000 70%, transparent 100%)",
          }}
        >
          {/* Grid background */}
          <div
            className="pointer-events-none absolute inset-0 -z-10 rounded-2xl opacity-50"
            style={{
              backgroundImage: `
                linear-gradient(to right, hsl(var(--border)) 1px, transparent 1px),
                linear-gradient(to bottom, hsl(var(--border) / 0.3) 1px, transparent 1px)
              `,
              backgroundSize: "32px 32px",
            }}
          />

          {/* Row 1 */}
          <div className="w-full">
            <InfiniteSlider gap={24} speed={20} speedOnHover={10}>
              {row1.map((item) => (
                <IntegrationCard key={item.label}>
                  <item.icon />
                </IntegrationCard>
              ))}
            </InfiniteSlider>
          </div>

          {/* Row 2 */}
          <div className="w-full">
            <InfiniteSlider gap={24} speed={20} speedOnHover={10} reverse>
              {row2.map((item, i) => (
                <IntegrationCard key={`row2-${i}-${item.label}`}>
                  <item.icon />
                </IntegrationCard>
              ))}
            </InfiniteSlider>
          </div>

          {/* Row 3 */}
          <div className="w-full">
            <InfiniteSlider gap={24} speed={20} speedOnHover={10}>
              {row3.map((item, i) => (
                <IntegrationCard key={`row3-${i}-${item.label}`}>
                  <item.icon />
                </IntegrationCard>
              ))}
            </InfiniteSlider>
          </div>

          {/* Center Logo */}
          <div className="absolute inset-0 m-auto flex size-fit items-center justify-center">
            <IntegrationCard
              className="size-16 border-primary/30 bg-primary/10 shadow-lg shadow-primary/10 backdrop-blur-sm dark:border-primary/20 dark:bg-primary/5"
              isCenter
            >
              <Puzzle className="text-primary" />
            </IntegrationCard>
          </div>
        </motion.div>

        {/* Text Content */}
        <motion.div
          className="mx-auto mt-14 max-w-2xl space-y-6 text-center"
          initial={{ opacity: 0.01, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, delay: 0.15, ease: "easeOut" }}
        >
          <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Integrations
          </h2>
          <p className="text-lg text-muted-foreground">
            API-first, AWS, LIS compatibility and 50+ lab formats supported. Enterprise-ready.
          </p>
          <p className="text-muted-foreground">
            Connect your LIS, EMR, or custom systems. We handle the rest.
          </p>
          <Button asChild variant="outline" size="sm">
            <Link href="#book-demo">Get started</Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
