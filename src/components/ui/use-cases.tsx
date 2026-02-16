"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import {
  FlaskConical,
  Building2,
  Video,
  Heart,
  Microscope,
} from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";

const CountUp = dynamic(() => import("react-countup"), { ssr: false });

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    if (typeof window === "undefined" || !("matchMedia" in window)) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    setReduced(mq.matches);
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);
  return reduced;
}

function parseMetricValue(raw: string) {
  const value = (raw ?? "").toString().trim();
  const m = value.match(
    /^([^\d\-+]*?)\s*([\-+]?\d{1,3}(?:,\d{3})*(?:\.\d+)?)\s*([^\d\s]*)$/
  );
  if (!m) {
    return { prefix: "", end: 0, suffix: value, decimals: 0 };
  }
  const [, prefix, num, suffix] = m;
  const normalized = num.replace(/,/g, "");
  const end = parseFloat(normalized);
  const decimals = (normalized.split(".")[1]?.length ?? 0);
  return {
    prefix: prefix ?? "",
    end: isNaN(end) ? 0 : end,
    suffix: suffix ?? "",
    decimals,
  };
}

function MetricStat({
  value,
  label,
  sub,
  duration = 1.6,
}: {
  value: string;
  label: string;
  sub?: string;
  duration?: number;
}) {
  const reduceMotion = usePrefersReducedMotion();
  const { prefix, end, suffix, decimals } = parseMetricValue(value);

  return (
    <div className="flex flex-col gap-2 p-6 text-left">
      <p
        className="font-display text-2xl font-semibold text-foreground sm:text-4xl"
        aria-label={`${label} ${value}`}
      >
        {prefix}
        {reduceMotion ? (
          <span>
            {end.toLocaleString(undefined, {
              minimumFractionDigits: decimals,
              maximumFractionDigits: decimals,
            })}
          </span>
        ) : (
          <CountUp
            end={end}
            decimals={decimals}
            duration={duration}
            separator=","
            enableScrollSpy
            scrollSpyOnce
          />
        )}
        {suffix}
      </p>
      <p className="font-medium text-foreground">{label}</p>
      {sub ? (
        <p className="text-left text-sm text-muted-foreground">{sub}</p>
      ) : null}
    </div>
  );
}

const useCasesData = [
  {
    id: 1,
    title: "Diagnostic labs",
    description:
      "Scale reporting across thousands of tests. Differentiate with patient-friendly output.",
    icon: FlaskConical,
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&q=80",
    metrics: [
      { value: "1000+", label: "Tests scaled", sub: "Across lab formats" },
      { value: "98%", label: "Patient clarity", sub: "Improved comprehension" },
    ],
  },
  {
    id: 2,
    title: "Hospital chains",
    description:
      "Unified reporting across locations. Consistent branding and formats.",
    icon: Building2,
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=600&q=80",
    metrics: [
      { value: "100%", label: "Format consistency", sub: "Across all sites" },
      { value: "1", label: "Unified brand", sub: "Single system" },
    ],
  },
  {
    id: 3,
    title: "Telehealth",
    description:
      "Deliver reports digitally. Integrate with virtual care platforms.",
    icon: Video,
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&q=80",
    metrics: [
      { value: "100%", label: "Digital delivery", sub: "Instant access" },
      { value: "99%", label: "Platform uptime", sub: "Anytime, anywhere" },
    ],
  },
  {
    id: 4,
    title: "Corporate wellness",
    description:
      "Employee health screenings with clear, actionable reports.",
    icon: Heart,
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80",
    metrics: [
      { value: "95%", label: "Actionable insights", sub: "Clear next steps" },
      { value: "100%", label: "Confidential", sub: "Privacy-first" },
    ],
  },
  {
    id: 5,
    title: "Research and clinical trials",
    description:
      "Structured outputs for studies. Multi-site, multi-format support.",
    icon: Microscope,
    image: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=600&q=80",
    metrics: [
      { value: "50+", label: "Formats supported", sub: "LIS & EMR ready" },
      { value: "100%", label: "Structured output", sub: "Study-ready data" },
    ],
  },
];

export default function UseCases() {
  return (
    <section
      id="use-cases"
      className="border-t border-border bg-background py-24 lg:py-32"
      aria-labelledby="use-cases-heading"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="mx-auto max-w-2xl text-center"
          initial={{ opacity: 0.01, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <h2
            id="use-cases-heading"
            className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl"
          >
            Use cases
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Built for the full spectrum of diagnostic and wellness providers.
          </p>
        </motion.div>

        {/* Cases */}
        <div className="mt-20 flex flex-col gap-20">
          {useCasesData.map((study, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <motion.div
                key={study.id}
                initial={{ opacity: 0.01, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: idx * 0.05, ease: "easeOut" }}
                className="grid gap-12 border-b border-border pb-16 last:border-0 last:pb-0 lg:grid-cols-3 xl:gap-24 xl:pb-20"
              >
                {/* Left: Image + Content */}
                <div
                  className={[
                    "flex flex-col gap-10 text-left sm:flex-row lg:col-span-2 lg:items-center",
                    reversed
                      ? "lg:order-2 lg:border-l lg:border-border lg:pl-12 lg:pr-0 xl:pl-16"
                      : "lg:border-r lg:border-border lg:pr-12 xl:pr-16",
                  ].join(" ")}
                >
                  <div className="relative shrink-0">
                    <Image
                      src={study.image}
                      alt={study.title}
                      width={300}
                      height={360}
                      className="aspect-[5/6] h-auto w-full max-w-[280px] rounded-2xl object-cover ring-1 ring-border transition-all duration-300 hover:scale-[1.02] hover:ring-primary/30"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="absolute -bottom-2 -right-2 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/90 text-primary-foreground shadow-lg">
                      <study.icon className="h-6 w-6" strokeWidth={1.5} />
                    </div>
                  </div>
                  <figure className="flex flex-col justify-center gap-4">
                    <blockquote className="text-left">
                      <h3 className="font-display text-xl font-semibold text-foreground sm:text-2xl">
                        {study.title}
                      </h3>
                      <p className="mt-3 text-base leading-relaxed text-muted-foreground sm:text-lg">
                        {study.description}
                      </p>
                    </blockquote>
                  </figure>
                </div>

                {/* Right: Metrics */}
                <div
                  className={[
                    "grid grid-cols-1 gap-6 self-center text-left sm:grid-cols-2 lg:grid-cols-1",
                    reversed ? "lg:order-1" : "",
                  ].join(" ")}
                >
                  {study.metrics.map((metric, i) => (
                    <MetricStat
                      key={`${study.id}-${i}`}
                      value={metric.value}
                      label={metric.label}
                      sub={metric.sub}
                    />
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
