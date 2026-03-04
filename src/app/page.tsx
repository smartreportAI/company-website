import { HeroSection, LogosSection } from "@/components/ui/hero-1";
import Problem from "@/components/sections/Problem";
import { HowItWorks } from "@/components/ui/how-it-works";
import ReportTypes from "@/components/sections/ReportTypes";
import Features from "@/components/sections/Features";
import Differentiators from "@/components/sections/Differentiators";
import UseCases from "@/components/ui/use-cases";
import IntegrationsSection from "@/components/ui/integrations-section";
import PricingCTA from "@/components/sections/PricingCTA";
import FAQ from "@/components/sections/FAQ";
import FooterSection from "@/components/sections/FooterSection";
import ParseLabReportSection from "@/components/sections/ParseLabReportSection";

export default function Home() {
  return (
    <div className="flex w-full flex-col">
      <HeroSection />
      <LogosSection />
      <ParseLabReportSection />
      <Problem />
      <HowItWorks />
      <ReportTypes />
      <Features />
      <Differentiators />
      <UseCases />
      <IntegrationsSection />
      <PricingCTA />
      <FAQ />
      <FooterSection />
    </div>
  );
}
