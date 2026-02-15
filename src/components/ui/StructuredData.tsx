import { faqs } from "@/data/faq";

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "ReportForge",
  url: "https://reportforge.io",
  description:
    "The intelligence layer for diagnostic reports. Turn raw lab data into patient-friendly, multi-language reports.",
  email: "hello@reportforge.io",
};

const softwareSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "ReportForge",
  applicationCategory: "HealthApplication",
  operatingSystem: "Web",
  description:
    "Intelligent medical laboratory report generation platform. API-first, white-label, multi-language reports for diagnostic labs.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export default function StructuredData() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(softwareSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema),
        }}
      />
    </>
  );
}
