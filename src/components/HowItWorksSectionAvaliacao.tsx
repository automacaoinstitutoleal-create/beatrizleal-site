import { useEffect, useRef, useState } from "react";
import { Search, FileCheck, Sparkles, HeartHandshake, MapPin, Video } from "lucide-react";
import draBeatrizImg from "@/assets/dra-beatriz-portrait.webp";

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
    values: true,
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

const StepsBlock = () => {
  const { ref, visible } = useFadeUp();

  return (
    <div
      ref={ref}
      className="pt-[80px] md:pt-[100px] pb-[60px] px-6 md:px-16"
      style={{ backgroundColor: "hsl(var(--background-alt))" }}
    >
      <div className={`text-center mb-12 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
        <h2 className="font-serif text-[42px] md:text-[60px] font-bold text-foreground leading-[1.05]">
          Como funciona
        </h2>
        <p className="text-[14px] text-muted-foreground leading-[1.6] mt-3 max-w-[520px] mx-auto">
          Atendimento pela Dra. Beatriz ou equipe de especialistas.
        </p>
      </div>

      <div className="relative max-w-[600px] mx-auto">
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

              {step.values && (
                <div
                  className="mt-4 rounded-2xl p-5 border border-primary/30"
                  style={{ backgroundColor: "hsl(var(--background-alt))" }}
                >
                  <p className="uppercase text-[11px] font-semibold tracking-[2px] text-primary mb-3">
                    Valores
                  </p>
                  <ul className="space-y-2 mb-4">
                    <li className="text-[14px] text-foreground leading-[1.6]">
                      <span className="text-primary mr-2">✓</span>
                      Comigo, Dra. Beatriz Leal: <strong>R$500</strong>
                    </li>
                    <li className="text-[14px] text-foreground leading-[1.6]">
                      <span className="text-primary mr-2">✓</span>
                      Com minha Equipe: <strong>R$350</strong>
                    </li>
                  </ul>
                  <p className="text-[13px] text-muted-foreground leading-[1.6] mb-3">
                    Procedimentos realizados em até 30 dias o valor da consulta é totalmente abatido do valor do orçamento.
                  </p>
                  <p className="text-[13px] italic leading-[1.6]" style={{ color: "hsl(var(--foreground))" }}>
                    "Todas as profissionais da equipe do Instituto Leal são treinadas e supervisionadas diretamente por mim."
                  </p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const CtaBlock = () => {
  const { ref, visible } = useFadeUp();

  return (
    <div
      ref={ref}
      className="pt-[80px] pb-[80px] px-6 md:px-16"
      style={{ backgroundColor: "hsl(var(--secondary))" }}
    >
      <div className="max-w-[1000px] mx-auto flex flex-col items-center">
        <div className="relative max-w-[520px] w-full shrink-0 mb-10 rounded-2xl overflow-hidden">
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

const HowItWorksSectionAvaliacao = () => (
  <section id="como-funciona">
    <StepsBlock />
    <CtaBlock />
  </section>
);

export default HowItWorksSectionAvaliacao;
