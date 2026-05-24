import { useEffect, useRef, useState } from "react";
import treatmentsBannerImg from "@/assets/treatments-banner.webp";
import bocaCaso1 from "@/assets/boca-caso1.webp";
import bocaCaso2 from "@/assets/boca-caso2.webp";
import bocaCaso3 from "@/assets/boca-caso3.webp";
import elasCaso1 from "@/assets/elas-caso1.webp";
import elasCaso2 from "@/assets/elas-caso2.webp";
import elasCaso3 from "@/assets/elas-caso3.webp";
import elasCaso4 from "@/assets/elas-caso4.webp";
import elasCaso5 from "@/assets/elas-caso5.webp";
import elasCaso6 from "@/assets/elas-caso6.webp";
import elasCaso7 from "@/assets/elas-caso7.webp";
import elasCaso8 from "@/assets/elas-caso8.webp";
import elasCaso9 from "@/assets/elas-caso9.webp";
import elasCaso10 from "@/assets/elas-caso10.webp";
import elasCaso11 from "@/assets/elas-caso11.webp";
import elasCaso12 from "@/assets/elas-caso12.webp";
import elasCaso13 from "@/assets/elas-caso13.webp";
import elasCaso14 from "@/assets/elas-caso14.webp";
import elasCaso15 from "@/assets/elas-caso15.webp";
import elasCaso16 from "@/assets/elas-caso16.webp";
import narizCaso1 from "@/assets/nariz-caso1.webp";
import narizCaso2 from "@/assets/nariz-caso2.webp";
import narizCaso3 from "@/assets/nariz-caso3.webp";
import masculinoCaso1 from "@/assets/masculino-caso1.webp";
import masculinoCaso2 from "@/assets/masculino-caso2.webp";
import masculinoCaso3 from "@/assets/masculino-caso3.webp";
import masculinoCaso4 from "@/assets/masculino-caso4.webp";
import masculinoCaso5 from "@/assets/masculino-caso5.webp";
import papadaCaso1 from "@/assets/papada-caso1.webp";
import papadaCaso2 from "@/assets/papada-caso2.webp";
import papadaCaso3 from "@/assets/papada-caso3.webp";
import papadaCaso4 from "@/assets/papada-caso4.webp";

/* ─── Fade-up on scroll ─── */
function useFadeUp() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.05, rootMargin: "400px 0px" }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return { ref, visible };
}

const TREATMENTS = [
  {
    title: "Para Elas",
    description: "Suavidade e equilíbrio respeitando a feminilidade dos seus traços.",
    cta: "Quero saber mais — Para Elas",
    link: "https://api.whatsapp.com/send/?phone=5521XXXXXXXXX&text=Ol%C3%A1%2C%20vim%20do%20site%20e%20gostaria%20de%20saber%20mais%20sobre%20os%20tratamentos%20Para%20Elas.",
    compositeImages: [elasCaso1, elasCaso2, elasCaso3, elasCaso4, elasCaso5, elasCaso6, elasCaso7, elasCaso8, elasCaso9, elasCaso10, elasCaso11, elasCaso12, elasCaso13, elasCaso14, elasCaso15, elasCaso16],
  },
  {
    title: "Para Eles",
    description: "Definição e estrutura adaptadas à anatomia masculina.",
    cta: "Quero saber mais — Para Eles",
    link: "https://api.whatsapp.com/send/?phone=5521XXXXXXXXX&text=Ol%C3%A1%2C%20vim%20do%20site%20e%20gostaria%20de%20saber%20mais%20sobre%20os%20tratamentos%20Para%20Eles.",
    compositeImages: [masculinoCaso1, masculinoCaso2, masculinoCaso3, masculinoCaso4, masculinoCaso5],
  },
  {
    title: "Boca",
    description: "Volume, contorno e definição labial com ácido hialurônico. Resultado natural.",
    cta: "Quero saber mais sobre Boca",
    link: "https://api.whatsapp.com/send/?phone=5521XXXXXXXXX&text=Ol%C3%A1%2C%20vim%20do%20site%20e%20gostaria%20de%20saber%20mais%20sobre%20o%20tratamento%20para%20Boca.",
    compositeImages: [bocaCaso1, bocaCaso2, bocaCaso3],
  },
  {
    title: "Nariz",
    description: "Rinomodelação sem cirurgia. Correção de imperfeições com resultado imediato.",
    cta: "Quero saber mais sobre Nariz",
    link: "https://api.whatsapp.com/send/?phone=5521XXXXXXXXX&text=Ol%C3%A1%2C%20vim%20do%20site%20e%20gostaria%20de%20saber%20mais%20sobre%20o%20tratamento%20para%20Nariz.",
    compositeImages: [narizCaso1, narizCaso2, narizCaso3],
  },
  {
    title: "Lipo de Papada",
    description: "Redução de papada com definição superior do contorno mandibular.",
    cta: "Saber mais — Lipo de Papada",
    link: "https://api.whatsapp.com/send/?phone=5521XXXXXXXXX&text=Ol%C3%A1%2C%20vim%20do%20site%20e%20gostaria%20de%20saber%20mais%20sobre%20a%20Lipo%20de%20Papada%20com%20Plicatura%20de%20Platisma.",
    compositeImages: [papadaCaso1, papadaCaso2, papadaCaso3, papadaCaso4],
  },
];

/* ═══════════════════════════════════════════════════
   BLOCO A — Banner de Tratamentos (claro → escuro)
   ═══════════════════════════════════════════════════ */
const TreatmentsBanner = () => {
  const { ref, visible } = useFadeUp();

  return (
    <div
      ref={ref}
      className="relative w-full overflow-hidden"
    >
      <img
        src={treatmentsBannerImg}
        alt="Profissional realizando tratamento estético"
        loading="lazy"
        width={1024}
        height={768}
        className="w-full h-[400px] md:h-[500px] object-cover"
      />

      {/* Gradient overlay: light top → dark bottom */}
      <div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(to bottom, hsl(30 33% 94% / 0.3) 0%, hsl(28 35% 18% / 0.7) 60%, hsl(28 35% 18% / 0.95) 100%)",
        }}
      />

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 px-6 md:px-[60px] pb-12 text-center">
        <h2
          className={`font-serif text-[32px] md:text-[64px] font-semibold text-white leading-[1.1] mb-2 whitespace-nowrap transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          Método Leal à Face
        </h2>
        <p
          className={`text-[14.5px] leading-[1.6] max-w-[520px] mx-auto font-medium text-white whitespace-nowrap transition-all duration-700 delay-100 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          Seu rosto é único, seu tratamento também.
        </p>
        <p
          className={`text-[13.5px] leading-[1.6] max-w-[520px] mx-auto mt-1 whitespace-nowrap transition-all duration-700 delay-200 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
          style={{ color: "hsl(var(--cream) / 0.85)" }}
        >
          Soluções personalizadas focadas na sua beleza natural.
        </p>
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════════════════
   WhatsApp icon SVG
   ═══════════════════════════════════════════════════ */
const WhatsAppIcon = () => (
  <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

/* ═══════════════════════════════════════════════════
   Before/After placeholder
   ═══════════════════════════════════════════════════ */
const BeforeAfterPlaceholder = () => (
  <div className="flex gap-3 my-6 max-w-[520px] mx-auto">
    <div
      className="flex-1 h-[140px] md:h-[180px] rounded-xl"
      style={{ backgroundColor: "hsl(var(--background))" }}
    />
    <div
      className="flex-1 h-[140px] md:h-[180px] rounded-xl"
      style={{ backgroundColor: "hsl(var(--background))" }}
    />
  </div>
);

const BeforeAfterReal = ({ cases }: { cases: { before: string; after: string }[] }) => (
  <div className="flex flex-col gap-6 my-8 max-w-[520px] mx-auto">
    {cases.map((c, i) => (
      <div
        key={i}
        className="rounded-2xl overflow-hidden shadow-md"
        style={{ backgroundColor: "hsl(var(--cream-light))" }}
      >
        <div className="flex">
          {/* Before */}
          <div className="flex-1 overflow-hidden">
            <img
              src={c.before}
              alt="Antes"
              className="w-full h-full object-cover aspect-[2/3] object-top"
              loading="lazy"
              width={340}
              height={510}
            />
          </div>
          {/* Divider */}
          <div className="w-[1px] flex-shrink-0" style={{ backgroundColor: "hsl(var(--primary) / 0.15)" }} />
          {/* After */}
          <div className="flex-1 overflow-hidden">
            <img
              src={c.after}
              alt="Depois"
              className="w-full h-full object-cover aspect-[2/3] object-top"
              loading="lazy"
              width={340}
              height={510}
            />
          </div>
        </div>
      </div>
    ))}
  </div>
);

/* ═══════════════════════════════════════════════════
   Composite Image Grid (single before+after images)
   ═══════════════════════════════════════════════════ */
const CompositeGrid = ({ images }: { images: string[] }) => {
  const [expanded, setExpanded] = useState(false);
  const visibleImages = images.length > 3 && !expanded ? images.slice(0, 3) : images;

  return (
    <div className="flex flex-col gap-6 my-8 w-full mx-auto">
      {visibleImages.map((src, i) => (
        <div
          key={i}
          className="rounded-2xl overflow-hidden shadow-md"
          style={{ minHeight: 200, backgroundColor: "hsl(var(--background-alt))" }}
        >
          <img
            src={src}
            alt={`Resultado ${i + 1}`}
            className="w-full object-cover object-center"
            loading="lazy"
            width={680}
            height={680}
            decoding="async"
            style={{ aspectRatio: "1/1" }}
          />
        </div>
      ))}
      {images.length > 3 && (
        <button
          onClick={() => setExpanded(!expanded)}
          className="mx-auto font-sans text-sm font-semibold border-2 border-primary/40 rounded-2xl py-3 px-8 transition-all duration-300 hover:bg-primary/10"
          style={{ color: "hsl(var(--foreground))" }}
        >
          {expanded ? "Ver menos" : `Ver mais (${images.length - 3})`}
        </button>
      )}
    </div>
  );
};

/* ═══════════════════════════════════════════════════
   BLOCO B — Lista de Tratamentos (todos visíveis)
   ═══════════════════════════════════════════════════ */
const TreatmentsList = () => {
  return (
    <div
      className="pt-[60px] pb-[80px] px-4 md:px-16"
      style={{ backgroundColor: "hsl(var(--background-alt))", minHeight: "80vh" }}
    >
      <div className="max-w-[680px] mx-auto flex flex-col items-center">
        {TREATMENTS.map((t, i) => (
          <TreatmentItem key={t.title} treatment={t} index={i} />
        ))}
      </div>
    </div>
  );
};

const TreatmentItem = ({ treatment, index }: { treatment: typeof TREATMENTS[0]; index: number }) => {
  const { ref, visible } = useFadeUp();

  return (
    <div ref={ref}>
      <div
        className={`text-center transition-all duration-700 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
        style={{ transitionDelay: `${Math.min(index, 3) * 0.1}s` }}
      >
        <h3
          className="font-serif text-[28px] md:text-[36px] font-medium leading-tight mb-3"
          style={{ color: "hsl(var(--foreground))" }}
        >
          {treatment.title}
        </h3>
        <p
          className="text-[14px] leading-[1.7] mb-2 max-w-[560px] mx-auto"
          style={{ color: "hsl(var(--muted-foreground))" }}
        >
          {treatment.description}
        </p>

        {/* Images */}
        {'compositeImages' in treatment && treatment.compositeImages ? (
          <CompositeGrid images={treatment.compositeImages as string[]} />
        ) : (
          <BeforeAfterPlaceholder />
        )}

      </div>

      {/* Separator */}
      {index < TREATMENTS.length - 1 && (
        <div
          className="w-[200px] h-[1px] mx-auto my-12"
          style={{ backgroundColor: "hsl(var(--primary) / 0.2)" }}
        />
      )}
    </div>
  );
};

/* ─── Main Section ─── */
const TreatmentsSection = ({ hideBanner = false }: { hideBanner?: boolean }) => (
  <section id="tratamentos">
    {!hideBanner && <TreatmentsBanner />}
    <TreatmentsList />
  </section>
);

export default TreatmentsSection;
