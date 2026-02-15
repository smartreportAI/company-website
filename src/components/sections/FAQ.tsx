"use client";

import { motion } from "framer-motion";
import { InteractiveAccordion, type AccordionItem } from "@/components/ui/interactive-accordion";
import { faqs } from "@/data/faq";

// Transform FAQ data to accordion format
const accordionItems: AccordionItem[] = faqs.map((faq, index) => ({
  id: `faq-${index}`,
  number: String(index + 1).padStart(2, '0'),
  question: faq.question,
  answer: faq.answer,
}));

export default function FAQ() {
  return (
    <section
      id="faq"
      className="relative py-24 lg:py-32 bg-background"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0.01, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Frequently asked questions
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Common questions about ReportForge.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0.01, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <InteractiveAccordion items={accordionItems} defaultActiveId={accordionItems[0]?.id} />
        </motion.div>
      </div>
    </section>
  );
}
