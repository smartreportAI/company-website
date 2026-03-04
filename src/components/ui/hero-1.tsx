"use client";

import { useRef } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { RocketIcon, ArrowRightIcon, PhoneCallIcon, FileText } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";

/* Startup-friendly: capabilities we support (not third-party logos) */
const capabilityBadges = [
  "LIS integration",
  "API-first",
  "Multi-language",
  "White-label",
  "900+ biomarkers",
  "40+ profiles",
  "PDF & digital",
  "Enterprise-ready",
];

export function HeroSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  // Parallax effects - background moves slower than foreground
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const borderY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  return (
    <section ref={ref} className="mx-auto w-full max-w-5xl">
      {/* Top Shades with Parallax */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 isolate hidden overflow-hidden contain-strict lg:block pointer-events-none"
        style={{ y: backgroundY }}
      >
        <div
          className="absolute inset-0 -top-14 isolate -z-10 contain-strict"
          style={{
            background: "radial-gradient(35% 80% at 49% 0%, hsl(var(--foreground) / 0.08), transparent)",
          }}
        />
      </motion.div>

      {/* X Bold Faded Borders with Parallax */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 mx-auto hidden min-h-screen w-full max-w-5xl lg:block"
        style={{ y: borderY }}
      >
        <div className="absolute inset-y-0 left-0 z-10 h-full w-px bg-foreground/15 [mask-image:linear-gradient(to_bottom,transparent_0%,black_80%,black_100%)]" />
        <div className="absolute inset-y-0 right-0 z-10 h-full w-px bg-foreground/15 [mask-image:linear-gradient(to_bottom,transparent_0%,black_80%,black_100%)]" />
      </motion.div>

      {/* main content */}
      <div className="relative flex flex-col items-center justify-center gap-5 pt-32 pb-24">
        {/* X Content Faded Borders */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 size-full overflow-hidden"
        >
          <div className="absolute inset-y-0 left-4 w-px bg-gradient-to-b from-transparent via-border to-border md:left-8" />
          <div className="absolute inset-y-0 right-4 w-px bg-gradient-to-b from-transparent via-border to-border md:right-8" />
          <div className="absolute inset-y-0 left-8 w-px bg-gradient-to-b from-transparent via-border/50 to-border/50 md:left-12" />
          <div className="absolute inset-y-0 right-8 w-px bg-gradient-to-b from-transparent via-border/50 to-border/50 md:right-12" />
        </div>

        <Link
          href="#upload-pdf"
          className={cn(
            "group mx-auto flex w-fit items-center gap-3 rounded-full border bg-card px-3 py-1 shadow",
            "fade-in slide-in-from-bottom-10 animate-in fill-mode-backwards transition-all delay-500 duration-500 ease-out"
          )}
        >
          <RocketIcon className="size-3 text-muted-foreground" />
          <span className="text-xs">New: Smarter lab reports, API-first</span>
          <span className="block h-5 border-l border-border" />
          <ArrowRightIcon className="size-3 duration-150 ease-out group-hover:translate-x-1" />
        </Link>

        <h1
          className={cn(
            "fade-in slide-in-from-bottom-10 animate-in text-balance fill-mode-backwards text-center tracking-tight delay-100 duration-500 ease-out font-display font-bold text-foreground",
            "text-2xl sm:text-3xl md:text-4xl lg:text-[2.75rem]"
          )}
          style={{
            textShadow: "0 0 40px hsl(var(--foreground) / 0.12)",
          }}
        >
          The intelligence layer for diagnostic reports
        </h1>

        <p className="fade-in slide-in-from-bottom-10 mx-auto max-w-lg animate-in fill-mode-backwards text-center text-sm text-foreground/85 tracking-wide delay-200 duration-500 ease-out sm:text-base md:text-lg">
          Patient-friendly, multi-language reports, White-label and API-first.
        </p>

        <div className="fade-in slide-in-from-bottom-10 flex animate-in flex-row flex-wrap items-center justify-center gap-3 fill-mode-backwards pt-2 delay-300 duration-500 ease-out">
          <Button className="rounded-full" size="lg" asChild>
            <Link href="#book-demo">
              <PhoneCallIcon className="size-4 mr-2" data-icon="inline-start" />
              Book a Demo
            </Link>
          </Button>
          <Button className="rounded-full" size="lg" variant="outline" asChild>
            <Link href="#how-it-works">
              See How It Works
              <ArrowRightIcon className="size-4 ms-2" data-icon="inline-end" />
            </Link>
          </Button>
          <Button className="rounded-full" size="lg" variant="outline" asChild>
            <Link href="#upload-pdf">
              <FileText className="size-4 mr-2" data-icon="inline-start" />
              Parse PDF
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

export function LogosSection() {
  return (
    <section className="relative space-y-4 border-t border-border pt-6 pb-10 scroll-mt-4 overflow-hidden">
      <h2 className="mb-7 text-center font-medium text-sm text-muted-foreground tracking-tight sm:text-base md:text-lg">
        Built for <span className="text-foreground font-medium">diagnostic labs</span> partner ready from day one
      </h2>
      <div
        className="relative z-10 w-full overflow-hidden py-2"
        style={{
          maskImage: "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
        }}
      >
        <div className="cursor-pointer hero-badges-track gap-3" style={{ gap: "12px" }}>
          {capabilityBadges.map((label) => (
            <span
              key={label}
              className="shrink-0 rounded-full border border-border bg-card px-4 py-2 text-xs font-medium text-muted-foreground sm:text-sm"
            >
              {label}
            </span>
          ))}
          {capabilityBadges.map((label) => (
            <span
              key={`dup-${label}`}
              className="shrink-0 rounded-full border border-border bg-card px-4 py-2 text-xs font-medium text-muted-foreground sm:text-sm"
              aria-hidden
            >
              {label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
