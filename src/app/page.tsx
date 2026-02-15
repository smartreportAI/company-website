import { HeroSection, LogosSection } from "@/components/ui/hero-1";
import Problem from "@/components/sections/Problem";
import HowItWorks from "@/components/sections/HowItWorks";
import ReportTypes from "@/components/sections/ReportTypes";
import Features from "@/components/sections/Features";
import Differentiators from "@/components/sections/Differentiators";
import UseCases from "@/components/sections/UseCases";
import Integrations from "@/components/sections/Integrations";
import PricingCTA from "@/components/sections/PricingCTA";
import FAQ from "@/components/sections/FAQ";
import FooterSection from "@/components/sections/FooterSection";

export default function Home() {
  return (
    <div className="flex w-full flex-col">
      <HeroSection />
      <LogosSection />
      <Problem />
      <HowItWorks />
      <ReportTypes />
      <Features />
      <Differentiators />
      <UseCases />
      <Integrations />
      <PricingCTA />
      <FAQ />
      <FooterSection />
    </div>
  );
}
