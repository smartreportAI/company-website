"use client";

import { cn } from "@/lib/utils";
import React from "react";
import { motion } from "framer-motion";

type FeatureType = {
  title: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  description: string;
};

type FeatureCardProps = React.ComponentProps<"div"> & {
  feature: FeatureType;
  index?: number;
};

function genRandomPattern(length?: number): number[][] {
  length = length ?? 5;
  return Array.from({ length }, () => [
    Math.floor(Math.random() * 4) + 7,
    Math.floor(Math.random() * 6) + 1,
  ]);
}

function GridPattern({
  width,
  height,
  x,
  y,
  squares,
  className,
  ...props
}: React.ComponentProps<"svg"> & {
  width: number;
  height: number;
  x: string;
  y: string;
  squares?: number[][];
}) {
  const patternId = React.useId();

  return (
    <svg aria-hidden="true" className={className} {...props}>
      <defs>
        <pattern
          id={patternId}
          width={width}
          height={height}
          patternUnits="userSpaceOnUse"
          x={x}
          y={y}
        >
          <path d={`M.5 ${height}V.5H${width}`} fill="none" stroke="currentColor" strokeOpacity="0.06" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" strokeWidth={0} fill={`url(#${patternId})`} />
      {squares && (
        <g transform={`translate(${x}, ${y})`}>
          {squares.map(([sx, sy], index) => (
            <rect
              key={index}
              strokeWidth={0}
              fill="currentColor"
              fillOpacity={0.04}
              width={width + 1}
              height={height + 1}
              x={sx * width}
              y={sy * height}
            />
          ))}
        </g>
      )}
    </svg>
  );
}

export function FeatureCard({
  feature,
  className,
  index = 0,
  onDrag,
  onDragStart,
  onDragEnd,
  onAnimationStart,
  onAnimationEnd,
  ...props
}: FeatureCardProps) {
  const p = genRandomPattern();

  return (
    <motion.div
      initial={{ opacity: 0.01, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-border bg-card",
        "transition-all duration-300 ease-out",
        "hover:border-primary/30 hover:shadow-[0_0_40px_-12px_hsl(var(--primary)/0.35)]",
        className
      )}
      {...props}
    >
      {/* Spotlight effect - soft radial glow from top-left */}
      <div
        className="pointer-events-none absolute -top-12 -left-12 h-48 w-48 rounded-full opacity-60 blur-3xl transition-opacity duration-300 group-hover:opacity-80"
        style={{
          background: "radial-gradient(circle, hsl(var(--primary) / 0.2) 0%, transparent 70%)",
        }}
      />
      {/* Secondary spotlight - subtle center highlight */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-30 blur-2xl transition-opacity duration-300 group-hover:opacity-50"
        style={{
          background: "radial-gradient(circle, hsl(var(--primary) / 0.15) 0%, transparent 70%)",
        }}
      />

      <div className="relative p-8">
        {/* Grid pattern overlay */}
        <div className="pointer-events-none absolute inset-0 opacity-80 [mask-image:linear-gradient(to_bottom,black_40%,transparent_85%)]">
          <GridPattern
            width={24}
            height={24}
            x="-4"
            y="0"
            squares={p}
            className="absolute inset-0 h-full w-full fill-foreground/[0.03] stroke-foreground/[0.06]"
          />
        </div>

        <div className="relative z-10">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary/20 group-hover:scale-105">
            <feature.icon className="size-6" strokeWidth={1.5} aria-hidden />
          </div>
          <h3 className="font-display mt-5 text-lg font-semibold text-foreground md:text-xl">
            {feature.title}
          </h3>
          <p className="mt-3 text-sm font-light leading-relaxed text-muted-foreground">
            {feature.description}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
