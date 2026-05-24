import { useEffect, useRef, useState } from "react";
import { Search, FileCheck, Sparkles, HeartHandshake, MapPin, Video, Diamond, Star, Shield, Medal } from "lucide-react";
import draBeatrizImg from "@/assets/dra-beatriz-portrait.webp";

const WHATSAPP_LINK =
  "https://wa.me/5521971718571?text=Ol%C3%A1%20vim%20pelo%20site%20beatrizleal.com%20e%20gostaria%20de%20agendar%20minha%20avalia%C3%A7%C3%A3o.";

/* ─── Fade-up on scroll ─── */
function useFadeUp() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return { ref, visible };
}

/* ─── Data ─── */
const STEPS = [
  {
    num: "1",
    icon: Search,
    title: "Avaliação Personalizada",
    description: "Análise detalhada do seu rosto e dos seus desejos. Presencial na Barra da Tijuca ou online.",
    badges: [
      { icon: MapPin, label: "Presencial — Barra da Tijuca" },
      { icon: Video, label: "Online — para todo o Brasil" },
    ],
  },
  {
    num: "2",
    icon: FileCheck,
    title: "Escolha do Protocolo",
    description: "Indicação do protocolo ideal: Platinum, Gold, Silver ou Bronze do Método Leal A Face.",
  },
  {
    num: "3",
    icon: Sparkles,
    title: "Realização do Procedimento",
    description: "Procedimento pela Dra. Beatriz ou equipe de especialistas, conforme sua escolha.",
  },
  {
    num: "4",
    icon: HeartHandshake,
    title: "Acompanhamento",
    description: "Acompanhamento pós-procedimento para garantir o melhor resultado.",
  },
];

const PROTOCOLS = [
  {
    icon: Diamond,
    name: "Platinum",
    badge: "MAIS ESCOLHIDO",
    subtitle: "O protocolo mais completo",
    description: "Tratamento integral full face. A transformação mais completa com máxima naturalidade.",
    highlight: true,
    iconColor: "hsl(35,36%,54%)",
  },
  {
    icon: Star,
    name: "Gold",
    subtitle: "Equilíbrio entre resultado e investimento",
    description: "Foco nas áreas de maior impacto. Resultado harmonioso e natural.",
    highlight: false,
    iconColor: "hsl(37,48%,66%)",
  },
  {
    icon: Shield,
    name: "Silver",
    subtitle: "Resultado focado",
    description: "De 2 a 3 áreas da face. Resultado harmonioso e direcionado.",
    highlight: false,
    iconColor: "hsl(25,15%,45%)",
  },
  {
    icon: Medal,
    name: "Bronze",
    subtitle: "Ideal para começar",
    description: "Até 2 áreas da face. Perfeito para quem quer iniciar com excelência.",
    highlight: false,
    iconColor: "hsl(25,30%,40%)",
  },
];

/* ═══════════════════════════════════════════════════
   BLOCO A — Como Funciona (4 etapas)
   ═══════════════════════════════════════════════════ */
const StepsBlock = () => {
  const { ref, visible } = useFadeUp();

  return (
    <div
      ref={ref}
      className="pt-[80px] md:pt-[100px] pb-[60px] px-6 md:px-16"
      style={{ backgroundColor: "hsl(var(--background-alt))" }}
    >
      {/* Title */}
      <div className={`text-center mb-12 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
        <h2 className="font-serif text-[42px] md:text-[60px] font-bold text-foreground leading-[1.05]">
          Como funciona
        </h2>
        <p className="text-[14px] text-muted-foreground leading-[1.6] mt-3 max-w-[520px] mx-auto">
          Atendimento pela Dra. Beatriz ou equipe de especialistas.
        </p>
      </div>

      {/* Steps - clean layout with numbered circles */}
      <div className="relative max-w-[600px] mx-auto">
        {/* Timeline line */}
        <div
          className="absolute left-[24px] top-[30px] bottom-[30px] w-[1px]"
          style={{ backgroundColor: "hsl(var(--primary) / 0.2)" }}
        />

        {STEPS.map((step, i) => (
          <div
            key={step.num}
            className={`relative flex gap-5 mb-10 last:mb-0 transition-all duration-700 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
            style={{ transitionDelay: `${i * 0.15}s` }}
          >
            {/* Number circle */}
            <div className="shrink-0 relative z-10">
              <div
                className={`w-[48px] h-[48px] rounded-full flex items-center justify-center ${
                  step.num === "1"
                    ? "bg-primary border-2 border-primary"
                    : "border-2 border-primary/40"
                }`}
                style={step.num !== "1" ? { backgroundColor: "hsl(var(--background-alt))" } : undefined}
              >
                <span className={`font-serif text-[20px] font-medium ${
                  step.num === "1" ? "text-primary-foreground" : "text-primary"
                }`}>{step.num}</span>
              </div>
            </div>

            {/* Content */}
            <div className="pt-1">
              <h3 className="font-serif text-[20px] md:text-[24px] font-medium text-foreground leading-tight mb-2">
                {step.title}
              </h3>
              <p className="text-[14px] text-muted-foreground leading-[1.6]">
                {step.description}
              </p>
              {step.badges && (
                <div className="flex flex-wrap gap-2 mt-3">
                  {step.badges.map((b) => (
                    <span
                      key={b.label}
                      className="inline-flex items-center gap-1.5 text-[11px] text-muted-foreground px-3 py-1.5 rounded-full border border-primary/30"
                      style={{ backgroundColor: "hsl(var(--background-alt))" }}
                    >
                      <b.icon size={12} className="text-primary" />
                      {b.label}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════════════════
   BLOCO B — Protocolos Exclusivos
   ═══════════════════════════════════════════════════ */
const ProtocolsBlock = () => {
  const { ref, visible } = useFadeUp();

  return (
    <div
      ref={ref}
      className="pt-[60px] pb-[60px] px-6 md:px-16"
      style={{ backgroundColor: "hsl(var(--background))" }}
    >
      {/* Title */}
      <div className={`text-center mb-10 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
        <p className="uppercase text-[11px] font-semibold tracking-[3px] text-primary mb-3">
          MÉTODO LEAL A FACE
        </p>
        <h2 className="font-serif text-[42px] md:text-[60px] font-bold text-foreground leading-[1.05]">
          Protocolos exclusivos
        </h2>
      </div>

      {/* Protocol Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-[900px] mx-auto">
        {PROTOCOLS.map((p, i) => (
          <div
            key={p.name}
            className={`relative bg-white rounded-2xl p-7 transition-all duration-700 ${
              p.highlight
                ? "border-[1.5px] border-primary shadow-[0_4px_24px_rgba(184,151,92,0.12)]"
                : "border border-[hsl(var(--border))]"
            } ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
            style={{ transitionDelay: `${i * 0.15}s` }}
          >
            {/* Badge */}
            {p.badge && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <span className="bg-primary text-primary-foreground text-[10px] font-semibold tracking-[1px] px-3 py-1 rounded-full whitespace-nowrap">
                  {p.badge}
                </span>
              </div>
            )}

            <p.icon size={40} style={{ color: p.iconColor }} strokeWidth={1.2} className="mb-4" />
            <h3 className="font-serif text-[24px] font-medium text-foreground mb-1">
              {p.name}
            </h3>
            <p className="text-[13px] text-primary font-medium mb-3">
              {p.subtitle}
            </p>
            <p className="text-[13px] text-muted-foreground leading-[1.6]">
              {p.description}
            </p>
          </div>
        ))}
      </div>

      <p className="text-[13px] text-muted-foreground text-center italic mt-6 max-w-[500px] mx-auto">
        O protocolo ideal para você será definido na avaliação personalizada.
      </p>
    </div>
  );
};

/* ═══════════════════════════════════════════════════
   BLOCO C — CTA com foto da Dra. Beatriz
   ═══════════════════════════════════════════════════ */
const CtaBlock = () => {
  const { ref, visible } = useFadeUp();

  return (
    <div
      ref={ref}
      className="pt-[80px] pb-[80px] px-6 md:px-16"
      style={{ backgroundColor: "hsl(var(--secondary))" }}
    >
      <div className="max-w-[1000px] mx-auto flex flex-col items-center">
        {/* Photo */}
        <div
          className="relative max-w-[520px] w-full shrink-0 mb-10 rounded-2xl overflow-hidden"
        >
          <img
            src={draBeatrizImg}
            alt="Dra. Beatriz Leal"
            loading="lazy"
            width={520}
            height={693}
            className="block w-full h-auto rounded-2xl"
            style={{ transform: "scale(1.25) translateY(1px)", transformOrigin: "center 12%" }}
          />
        </div>

        {/* Text + CTA below photo */}
        <div className={`text-center transition-all duration-700 delay-200 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`} style={{ marginTop: "26px" }}>
          <p
            className="font-serif text-[20px] md:text-[24px] font-normal leading-[1.5] mb-8 max-w-[520px] mx-auto"
            style={{ color: "hsl(var(--cream) / 0.9)" }}
          >
            Agende sua avaliação e descubra o protocolo ideal para você. Atendimento presencial na Barra da Tijuca e online para todo o Brasil.
          </p>
        </div>
      </div>
    </div>
  );
};

/* ─── Main Section ─── */
const HowItWorksSection = () => (
  <section id="como-funciona">
    <StepsBlock />
    <ProtocolsBlock />
    <CtaBlock />
  </section>
);

export default HowItWorksSection;
