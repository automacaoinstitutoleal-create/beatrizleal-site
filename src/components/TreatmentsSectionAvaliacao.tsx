import { useEffect, useRef, useState } from "react";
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
    title: "Lipo de Papada",
    description: "Redução de papada com definição superior do contorno mandibular.",
    compositeImages: [papadaCaso1, papadaCaso2, papadaCaso3, papadaCaso4],
  },
];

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
        <CompositeGrid images={treatment.compositeImages} />
      </div>
    </div>
  );
};

const TreatmentsSectionAvaliacao = () => (
  <section id="tratamentos">
    <div
      className="pt-[60px] pb-[80px] px-4 md:px-16"
      style={{ backgroundColor: "hsl(var(--background-alt))" }}
    >
      <div className="max-w-[680px] mx-auto flex flex-col items-center">
        {TREATMENTS.map((t, i) => (
          <TreatmentItem key={t.title} treatment={t} index={i} />
        ))}
      </div>
    </div>
  </section>
);

export default TreatmentsSectionAvaliacao;
