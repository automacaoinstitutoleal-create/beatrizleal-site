import { useEffect, useRef, useState } from "react";

const benefits = [
  {
    title: "Avaliação completa de cada região",
    description:
      "Analisamos testa, olhos, têmporas, malar, nariz, lábios, mandíbula e queixo — não tratamos só um ponto isolado.",
  },
  {
    title: "Plano personalizado, não pacote padrão",
    description:
      "Cada rosto recebe um protocolo único. Você não compra mL — você recebe um plano que respeita sua anatomia.",
  },
  {
    title: "Método Leal à Face autoral",
    description:
      "Técnica desenvolvida pela Dra. Beatriz Leal, mestranda e palestrante reconhecida (Speaker Renova).",
  },
  {
    title: "Resultado natural, sem exageros",
    description:
      "Nossa filosofia: ninguém deve perceber que você fez Full Face — apenas que você está mais bonita.",
  },
  {
    title: "Acompanhamento pós-procedimento",
    description:
      "Retoque gratuito em até 30 dias. Retornos de avaliação em 15 e 30 dias. Acompanhamento direto pelo WhatsApp.",
  },
  {
    title: "Atendimento em 3 idiomas",
    description:
      "Português, Inglês e Espanhol. Pacientes de todo Brasil e do exterior atendidos no Instituto Leal à Face.",
  },
];

const FullFaceExplanation = () => {
  const [visible, setVisible] = useState<Set<number>>(new Set());
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute("data-idx"));
            setVisible((prev) => new Set(prev).add(idx));
          }
        });
      },
      { threshold: 0.1 },
    );

    const items = ref.current?.querySelectorAll("[data-idx]");
    items?.forEach((i) => observer.observe(i));
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="bg-background px-6 py-20">
      <div className="mx-auto max-w-4xl">
        <h2
          data-idx={0}
          className={`mb-4 text-center font-serif text-[38px] font-bold leading-[1.05] text-foreground transition-all duration-700 md:text-[52px] ${
            visible.has(0) ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
          }`}
        >
          O que é Full Face
        </h2>
        <p
          data-idx={1}
          className={`mx-auto mb-12 max-w-2xl text-center font-sans text-base text-muted-foreground transition-all duration-700 md:text-lg ${
            visible.has(1) ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
          }`}
        >
          Full Face é a harmonização facial completa — um plano que analisa e
          trata o rosto inteiro, respeitando suas proporções naturais. No
          Instituto Leal à Face seguimos o <strong className="text-foreground">Método Leal à Face</strong>,
          desenvolvido pela Dra. Beatriz Leal ao longo de 6 anos dedicados
          exclusivamente à harmonização facial, dentro do Instituto Leal com
          tradição de 31 anos.
        </p>

        <div className="grid gap-6 md:grid-cols-2">
          {benefits.map((b, i) => (
            <div
              key={i}
              data-idx={i + 2}
              className={`rounded-2xl border border-border bg-card p-6 transition-all duration-700 ${
                visible.has(i + 2)
                  ? "translate-y-0 opacity-100"
                  : "translate-y-6 opacity-0"
              }`}
              style={{ transitionDelay: `${i * 50}ms` }}
            >
              <h3 className="mb-2 font-serif text-xl font-semibold text-foreground">
                {b.title}
              </h3>
              <p className="font-sans text-sm leading-relaxed text-muted-foreground">
                {b.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FullFaceExplanation;
