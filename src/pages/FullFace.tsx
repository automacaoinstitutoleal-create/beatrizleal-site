import { lazy, Suspense, useEffect } from "react";
import { useTracking } from "@/hooks/useTracking";
import HeroFullFace from "@/components/HeroFullFace";

const FullFaceExplanation = lazy(() => import("@/components/FullFaceExplanation"));
const ResultsSection = lazy(() => import("@/components/ResultsSection"));
const HowItWorksSection = lazy(() => import("@/components/HowItWorksSection"));
const FAQFullFace = lazy(() => import("@/components/FAQFullFace"));
const InstagramSection = lazy(() => import("@/components/InstagramSection"));
const FooterSection = lazy(() => import("@/components/FooterSection"));
const FloatingCTAFullFace = lazy(() => import("@/components/FloatingCTAFullFace"));

const FullFace = () => {
  useTracking();

  // SEO dinâmico (Bolo de Cenoura — alinhamento total)
  useEffect(() => {
    const previousTitle = document.title;
    document.title =
      "Full Face Barra da Tijuca | Instituto Leal à Face | Dra. Beatriz Leal";

    const setMeta = (name: string, content: string) => {
      let el = document.querySelector(`meta[name="${name}"]`) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute("name", name);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    const setOg = (property: string, content: string) => {
      let el = document.querySelector(
        `meta[property="${property}"]`,
      ) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute("property", property);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    const description =
      "Full Face em Barra da Tijuca com a Dra. Beatriz Leal, criadora do Método Leal à Face. Harmonização facial completa, resultado natural. Avaliação personalizada. Marque pelo WhatsApp.";

    setMeta(
      "description",
      description,
    );
    setMeta(
      "keywords",
      "full face barra da tijuca, full face rio de janeiro, harmonização facial completa barra, full face dra beatriz leal, harmonização facial barra da tijuca",
    );
    setOg("og:title", "Full Face Barra da Tijuca | Instituto Leal à Face");
    setOg("og:description", description);
    setOg("og:type", "website");
    setOg("og:url", "https://beatrizleal.com/full-face");

    // Schema.org MedicalProcedure + LocalBusiness
    const schemaId = "schema-full-face";
    let schemaScript = document.getElementById(schemaId) as HTMLScriptElement | null;
    if (!schemaScript) {
      schemaScript = document.createElement("script");
      schemaScript.id = schemaId;
      schemaScript.type = "application/ld+json";
      document.head.appendChild(schemaScript);
    }
    schemaScript.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "MedicalBusiness",
      name: "Instituto Leal à Face",
      description,
      image: "https://beatrizleal.com/og-image.jpg",
      "@id": "https://beatrizleal.com/full-face",
      url: "https://beatrizleal.com/full-face",
      telephone: "+5521999090011",
      priceRange: "$$$",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Av. das Américas, 2480, lojas 138 e 139",
        addressLocality: "Rio de Janeiro",
        addressRegion: "RJ",
        postalCode: "22640-101",
        addressCountry: "BR",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: -23.0019,
        longitude: -43.3654,
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "10:00",
          closes: "20:00",
        },
      ],
      medicalSpecialty: "HarmonizaçãoFacial",
      availableService: {
        "@type": "MedicalProcedure",
        name: "Full Face — Harmonização Facial Completa",
        procedureType: "https://schema.org/TherapeuticProcedure",
        bodyLocation: "Face",
      },
    });

    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <div className="relative">
      <HeroFullFace />
      <Suspense fallback={null}>
        <FullFaceExplanation />
        <HowItWorksSection />
        <ResultsSection />
        <FAQFullFace />
        <InstagramSection />
        <FooterSection />
        <FloatingCTAFullFace />
      </Suspense>
    </div>
  );
};

export default FullFace;
