"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Palette,
  Activity,
  FolderHeart,
  Languages,
  Gauge,
  TrendingUp,
  MessageSquare,
  BadgeCheck,
  Send,
} from "lucide-react";
import { motion } from "framer-motion";

const features = [
  {
    title: "Color-coded indicators",
    icon: Palette,
    desc: "Visual cues that patients understand at a glance—green for normal, yellow for borderline, red for abnormal.",
  },
  {
    title: "900+ biomarkers",
    icon: Activity,
    desc: "Comprehensive coverage for diagnostic and wellness testing, from routine panels to specialized markers.",
  },
  {
    title: "40+ health profiles",
    icon: FolderHeart,
    desc: "Organized views for different test panels and conditions, making complex data easy to navigate.",
  },
  {
    title: "Multi-language support",
    icon: Languages,
    badge: "New",
    desc: "Reports in English, Hindi, Arabic, Czech, and more—delivering insights in the patient's native language.",
  },
  {
    title: "Risk scores",
    icon: Gauge,
    desc: "Calculated risk indicators for cardiovascular, metabolic, and other conditions based on latest guidelines.",
  },
  {
    title: "Historical trends",
    icon: TrendingUp,
    desc: "Track changes over time with clear trend visualizations, helping patients see their health journey.",
  },
  {
    title: "Smart recommendations",
    icon: MessageSquare,
    desc: "Actionable next steps based on results and clinical guidelines, empowering patients to take control.",
  },
  {
    title: "White-label ready",
    icon: BadgeCheck,
    desc: "Your brand, your look, your identity—no ReportForge branding if you prefer complete customization.",
  },
  {
    title: "Flexible delivery",
    icon: Send,
    desc: "PDF, S3, WhatsApp, VizApp, API—deliver reports however your workflow demands, seamlessly integrated.",
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="relative w-full bg-background border-t border-border"
    >
      <div className="mx-auto max-w-7xl px-4 py-24 lg:py-32">
        <motion.div
          className="text-center"
          initial={{ opacity: 0.01, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <p className="text-xs tracking-widest text-muted-foreground uppercase">
            [ CAPABILITIES ]
          </p>
          <h2 className="mt-3 text-4xl font-bold tracking-tight text-foreground sm:text-5xl font-display">
            Features that transform reports
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to deliver reports that patients understand and clinicians trust.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ title, icon: Icon, desc, badge }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0.01, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.5,
                delay: (i % 3) * 0.1,
                ease: "easeOut",
              }}
            >
              <Card className="group relative h-full overflow-visible border-border bg-card/50 backdrop-blur-sm p-0 transition-all duration-300 hover:border-primary/40 hover:bg-card">
                {/* Subtle gradient on hover */}
                <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <div className="absolute -inset-[1px] rounded-xl bg-gradient-to-br from-primary/10 via-primary/5 to-transparent" />
                </div>

                {/* Faint inner glow on hover */}
                <div className="pointer-events-none absolute inset-0 rounded-xl bg-gradient-to-tr from-primary/0 to-primary/0 group-hover:from-primary/[0.03] group-hover:to-primary/[0.06] transition-colors duration-300" />

                {/* Green corner squares on hover */}
                <div className="pointer-events-none absolute inset-0 hidden group-hover:block">
                  <div className="absolute -left-1.5 -top-1.5 h-2.5 w-2.5 bg-primary rounded-sm" />
                  <div className="absolute -right-1.5 -top-1.5 h-2.5 w-2.5 bg-primary rounded-sm" />
                  <div className="absolute -left-1.5 -bottom-1.5 h-2.5 w-2.5 bg-primary rounded-sm" />
                  <div className="absolute -right-1.5 -bottom-1.5 h-2.5 w-2.5 bg-primary rounded-sm" />
                </div>

                <CardHeader className="relative z-10 flex flex-row items-start gap-3 p-6">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-primary/10 text-primary transition-colors duration-300 group-hover:border-primary/30 group-hover:bg-primary/20">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <CardTitle className="text-lg font-semibold text-foreground">
                        {title}
                      </CardTitle>
                      {badge && (
                        <span className="rounded-full border border-primary/40 bg-primary/10 px-2 py-0.5 text-[10px] font-medium leading-none text-primary">
                          {badge}
                        </span>
                      )}
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="relative z-10 px-6 pb-6 text-sm text-muted-foreground leading-relaxed">
                  {desc}
                </CardContent>

                {/* Focus ring on hover */}
                <motion.div
                  className="pointer-events-none absolute inset-0 rounded-xl ring-0 ring-primary/0"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.25 }}
                />
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
