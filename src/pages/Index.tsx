import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { useTracking } from "@/hooks/useTracking";
import { useNavigate } from "react-router-dom";
import { ensureVariant, setVariant } from "@/lib/ab";

import HeroSection from "@/components/HeroSection";

const MirrorPainSection = lazy(() => import("@/components/MirrorPainSection"));
const ResultsSection = lazy(() => import("@/components/ResultsSection"));
const HowItWorksSection = lazy(() => import("@/components/HowItWorksSection"));
const TreatmentsSection = lazy(() => import("@/components/TreatmentsSection"));

const FAQSection = lazy(() => import("@/components/FAQSection"));
const InstagramSection = lazy(() => import("@/components/InstagramSection"));
const FloatingCTA = lazy(() => import("@/components/FloatingCTA"));
const FooterSection = lazy(() => import("@/components/FooterSection"));

const Index = () => {
  // A/B test 50/50 entre / (A) e /avaliacao (B). Sorteia a cada visita.
  const [variant] = useState<"A" | "B">(() => { const v = ensureVariant(); return v === "A" || v === "B" ? v : "A"; });
  const navigate = useNavigate();

  useEffect(() => {
    if (variant === "B") {
      setVariant("B");
      navigate("/avaliacao", { replace: true });
    } else {
      setVariant("A");
    }
  }, [variant, navigate]);

  useTracking(variant);
  const pushed = useRef(false);

  useEffect(() => {
    const fired = { current: false };

    const hasShownDiscount = () => sessionStorage.getItem("exit_shown") === "1";

    const markDiscountPending = () => {
      if (hasShownDiscount()) return;
      sessionStorage.setItem("exit_pending", "1");
    };

    const goDiscount = () => {
      if (fired.current || hasShownDiscount()) return;
      fired.current = true;
      navigate("/desconto", { replace: true });
    };

    const consumePendingDiscount = () => {
      if (document.visibilityState === "hidden") return;
      if (sessionStorage.getItem("exit_pending") !== "1") return;
      goDiscount();
    };

    consumePendingDiscount();

    if (!pushed.current) {
      window.history.pushState({ discount: true }, "");
      pushed.current = true;
    }
    const onBack = () => {
      markDiscountPending();
      goDiscount();
    };
    window.addEventListener("popstate", onBack);

    const onMouseLeave = (e: MouseEvent) => {
      if (e.clientY > 0) return;
      markDiscountPending();
      goDiscount();
    };
    document.addEventListener("mouseleave", onMouseLeave);

    const onVisibility = () => {
      if (document.visibilityState === "hidden") {
        markDiscountPending();
        return;
      }
      consumePendingDiscount();
    };
    document.addEventListener("visibilitychange", onVisibility);

    const onPageHide = () => { markDiscountPending(); };
    window.addEventListener("pagehide", onPageHide);

    const onBlur = () => { markDiscountPending(); };
    window.addEventListener("blur", onBlur);

    const onFocus = () => { consumePendingDiscount(); };
    window.addEventListener("focus", onFocus);

    const onPageShow = () => { consumePendingDiscount(); };
    window.addEventListener("pageshow", onPageShow);

    return () => {
      window.removeEventListener("popstate", onBack);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pagehide", onPageHide);
      window.removeEventListener("blur", onBlur);
      window.removeEventListener("focus", onFocus);
      window.removeEventListener("pageshow", onPageShow);
    };
  }, [navigate]);

  // Se cair em B ou C, o useEffect acima já redireciona
  if (variant === "B") return null;

  return (
    <div className="relative">
      <HeroSection />
      <Suspense fallback={null}>
        <MirrorPainSection />
        <TreatmentsSection />
        <HowItWorksSection />
        <ResultsSection />
        <FAQSection />
        <InstagramSection />
        <FooterSection />
        <FloatingCTA />
      </Suspense>
    </div>
  );
};

export default Index;
