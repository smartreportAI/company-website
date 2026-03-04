"use client";

import Link from "next/link";
import { ArrowRightIcon, PlusIcon, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useRef, useState, MouseEvent } from "react";

export default function PricingCTA() {
  const cardRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const handleMouseEnter = () => {
    setOpacity(1);
  };

  const handleMouseLeave = () => {
    setOpacity(0);
  };

  return (
    <section
      id="book-demo"
      className="relative w-full bg-background py-24 lg:py-32 flex items-center justify-center px-4"
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="relative mx-auto flex w-full max-w-5xl flex-col justify-between gap-y-8 border-y border-primary/20 bg-card/50 backdrop-blur-sm px-8 py-16 md:py-20 overflow-hidden"
        initial={{ opacity: 0.01, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        {/* Spotlight effect */}
        <div
          className="pointer-events-none absolute -inset-px transition-opacity duration-300"
          style={{
            opacity,
            background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, rgba(16, 185, 129, 0.15), transparent 40%)`,
          }}
        />

        {/* Corner Plus Icons - Green with glow */}
        <PlusIcon
          className="absolute top-[-12.5px] left-[-11.5px] z-10 size-7 text-primary drop-shadow-[0_0_8px_rgba(16,185,129,0.5)]"
          strokeWidth={2}
        />
        <PlusIcon
          className="absolute top-[-12.5px] right-[-11.5px] z-10 size-7 text-primary drop-shadow-[0_0_8px_rgba(16,185,129,0.5)]"
          strokeWidth={2}
        />
        <PlusIcon
          className="absolute bottom-[-12.5px] left-[-11.5px] z-10 size-7 text-primary drop-shadow-[0_0_8px_rgba(16,185,129,0.5)]"
          strokeWidth={2}
        />
        <PlusIcon
          className="absolute right-[-11.5px] bottom-[-12.5px] z-10 size-7 text-primary drop-shadow-[0_0_8px_rgba(16,185,129,0.5)]"
          strokeWidth={2}
        />

        {/* Side borders with glow */}
        <div className="-inset-y-6 pointer-events-none absolute left-0 w-px border-l border-primary/20 shadow-[0_0_8px_rgba(16,185,129,0.3)]" />
        <div className="-inset-y-6 pointer-events-none absolute right-0 w-px border-r border-primary/20 shadow-[0_0_8px_rgba(16,185,129,0.3)]" />

        {/* Center dashed line */}
        <div className="-z-10 absolute top-0 left-1/2 h-full border-l border-dashed border-primary/10" />

        {/* Radial gradient background */}
        <div className="absolute inset-0 bg-[radial-gradient(40%_80%_at_50%_0%,hsl(var(--primary)/.08),transparent)] pointer-events-none" />

        {/* Content - Relative to appear above spotlight */}
        <div className="relative z-10 space-y-3">
          <h2 className="text-center font-bold text-4xl sm:text-5xl lg:text-6xl text-foreground font-display leading-tight">
            Ready to transform your lab reports?
          </h2>
          <p className="text-center text-xl sm:text-2xl text-muted-foreground max-w-3xl mx-auto">
            See it in action—contact us for a live walkthrough.
          </p>
        </div>

        {/* Buttons - Relative to appear above spotlight */}
        <div className="relative z-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            variant="outline"
            size="lg"
            className="w-full sm:w-auto text-base px-8 py-6 border-primary/30 hover:border-primary/50 hover:bg-primary/5"
            asChild
          >
            <Link href="#upload-pdf">
              <FileText className="size-5 mr-2" />
              Parse PDF
            </Link>
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="w-full sm:w-auto text-base px-8 py-6 border-primary/30 hover:border-primary/50 hover:bg-primary/5"
          >
            Contact Sales
          </Button>
          <Button
            size="lg"
            className="w-full sm:w-auto text-base px-8 py-6 group shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-shadow"
            asChild
          >
            <Link href="#book-demo">
              Book a Demo
              <ArrowRightIcon className="size-5 ml-2 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>
      </motion.div>
    </section>
  );
}
