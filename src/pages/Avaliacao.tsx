import { lazy, Suspense, useEffect } from "react";
import { useTracking } from "@/hooks/useTracking";
import { setVariant } from "@/lib/ab";
import HeroSectionAvaliacao from "@/components/HeroSectionAvaliacao";
import HowItWorksSectionAvaliacao from "@/components/HowItWorksSectionAvaliacao";
import heroImage from "@/assets/dra-beatriz-hero-home.webp";
import heroImageMobile from "@/assets/dra-beatriz-hero-home-mobile.webp";

const ResultsSection = lazy(() => import("@/components/ResultsSection"));
const FAQSection = lazy(() => import("@/components/FAQSection"));
const InstagramSection = lazy(() => import("@/components/InstagramSectionAvaliacao"));
const FloatingCTA = lazy(() => import("@/components/FloatingCTAAvaliacao"));
const FooterSection = lazy(() => import("@/components/FooterSection"));

const Avaliacao = () => {
  // Marca esta visita como variante B (acesso direto ou via redirect do A/B)
  useEffect(() => {
    setVariant("B");

    // Preload do hero LCP (variante mobile vs desktop via media)
    const isMobile = window.matchMedia("(max-width: 768px)").matches;
    const link = document.createElement("link");
    link.rel = "preload";
    link.as = "image";
    link.href = isMobile ? heroImageMobile : heroImage;
    link.fetchPriority = "high";
    document.head.appendChild(link);
    return () => {
      link.remove();
    };
  }, []);

  // Google Tag Manager específico desta página (/avaliacao)
  useEffect(() => {
    const GTM_ID = "GTM-57T34QGD";
    (window as any).dataLayer = (window as any).dataLayer || [];
    (window as any).dataLayer.push({ "gtm.start": new Date().getTime(), event: "gtm.js" });

    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
    script.setAttribute("data-gtm", GTM_ID);
    document.head.appendChild(script);

    const noscript = document.createElement("noscript");
    const iframe = document.createElement("iframe");
    iframe.src = `https://www.googletagmanager.com/ns.html?id=${GTM_ID}`;
    iframe.height = "0";
    iframe.width = "0";
    iframe.style.display = "none";
    iframe.style.visibility = "hidden";
    noscript.appendChild(iframe);
    noscript.setAttribute("data-gtm", GTM_ID);
    document.body.insertBefore(noscript, document.body.firstChild);

    return () => {
      script.remove();
      noscript.remove();
    };
  }, []);

  useTracking("B");

  // Pré-carrega chunks abaixo da dobra após o primeiro paint, sem bloquear o LCP
  useEffect(() => {
    const idle =
      (window as any).requestIdleCallback ||
      ((cb: () => void) => setTimeout(cb, 200));
    idle(() => {
      import("@/components/ResultsSection");
      import("@/components/InstagramSectionAvaliacao");
      import("@/components/FAQSection");
      import("@/components/FloatingCTAAvaliacao");
      import("@/components/FooterSection");
    });
  }, []);

  return (
    <div className="relative">
      <HeroSectionAvaliacao />
      <HowItWorksSectionAvaliacao />
      <Suspense fallback={null}>
        <ResultsSection />
        <InstagramSection />
        <FAQSection />
        <FooterSection />
        <FloatingCTA />
      </Suspense>
    </div>
  );
};

export default Avaliacao;
