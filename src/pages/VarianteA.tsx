import { useTracking } from "@/hooks/useTracking";
import HeroSectionA from "@/components/HeroSectionA";
import MirrorPainSection from "@/components/MirrorPainSection";
import ResultsSection from "@/components/ResultsSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import TreatmentsSection from "@/components/TreatmentsSection";
import VideoSection from "@/components/VideoSection";
import FAQSection from "@/components/FAQSection";
import InstagramSection from "@/components/InstagramSection";
import FloatingCTA from "@/components/FloatingCTA";
import FooterSection from "@/components/FooterSection";

const VarianteA = () => {
  useTracking("A");

  return (
    <div className="relative">
      <HeroSectionA />
      <MirrorPainSection />
      <TreatmentsSection />
      <VideoSection />
      <HowItWorksSection />
      <ResultsSection />
      <FAQSection />
      <InstagramSection />
      <FooterSection />
      <FloatingCTA />
    </div>
  );
};

export default VarianteA;
