import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ProblemSolutionSection } from "@/components/ProblemSolutionSection";
import { WorkflowSection } from "@/components/WorkflowSection";
import { JsonModeSection } from "@/components/JsonModeSection";
import { FeaturesBentoSection } from "@/components/FeaturesBentoSection";
import { ShowcaseSection } from "@/components/ShowcaseSection";
import { PricingSection } from "@/components/PricingSection";
import { FaqSection } from "@/components/FaqSection";
import { Footer } from "@/components/Footer";
import { FloatingCtaBar } from "@/components/FloatingCtaBar";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#09090B] text-[#F4F4F5]">
      <Navbar />
      <main>
        <HeroSection />
        <ProblemSolutionSection />
        <WorkflowSection />
        <FeaturesBentoSection />
        <JsonModeSection />
        <ShowcaseSection />
        <PricingSection />
        <FaqSection />
      </main>
      <Footer />
      <FloatingCtaBar />
    </div>
  );
}
