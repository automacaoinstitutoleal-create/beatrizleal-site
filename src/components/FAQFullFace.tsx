import { useEffect, useRef, useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Quanto custa o Full Face na clínica?",
    answer:
      "O Full Face é planejado individualmente — cada rosto tem necessidades únicas. Os valores variam conforme as áreas tratadas, técnicas indicadas e número de sessões. O orçamento detalhado é apresentado na avaliação clínica. A avaliação com a Dra. Beatriz custa R$ 500; com nossa Equipe especializada, R$ 350.",
  },
  {
    question: "Quanto custa o preenchimento por ml?",
    answer:
      "No Instituto Leal à Face não vendemos por ml — vendemos resultado. Analisamos seu rosto inteiro, definimos o que cada região precisa e apresentamos o plano completo. Sem surpresa, sem upselling. Marque sua avaliação e entenda o Método Leal à Face.",
  },
  {
    question: "Quanto tempo dura o resultado do Full Face?",
    answer:
      "Depende dos procedimentos do seu plano. Toxina botulínica: 4 a 6 meses. Preenchimento com ácido hialurônico: 12 a 18 meses. Bioestimuladores (Sculptra, Radiesse): 18 a 24 meses. Detalhamos a durabilidade de cada técnica do seu plano na avaliação.",
  },
  {
    question: "O resultado fica natural?",
    answer:
      "Sim. Nossa filosofia é 'harmonização sem exageros'. A Dra. Beatriz Leal é reconhecida no setor justamente pelo resultado natural — ninguém deve perceber que você fez, apenas que você está mais bonita.",
  },
  {
    question: "Como é feita a avaliação para o Full Face?",
    answer:
      "Dura cerca de 2h. Inclui tour pela clínica, análise facial completa (8 regiões), protocolo fotográfico padronizado e plano personalizado. Você sai sabendo exatamente o que precisa, em quantas sessões e o investimento total.",
  },
  {
    question: "Quem faz o procedimento — a Dra. Beatriz ou a Equipe?",
    answer:
      "Você escolhe. A Dra. Beatriz Leal atende pessoalmente (avaliação R$ 500). Nossa Equipe — profissionais treinados e supervisionados pela Dra. Beatriz, seguindo o Método Leal à Face — também atende (avaliação R$ 350). O padrão técnico é o mesmo.",
  },
  {
    question: "E se eu não gostar do resultado?",
    answer:
      "Oferecemos retoque gratuito em até 30 dias, retornos de avaliação em 15 e 30 dias e acompanhamento direto pelo WhatsApp pós-procedimento. Você não fica sozinha — nossa equipe te acompanha em todo o pós.",
  },
  {
    question: "Vocês atendem pacientes do exterior ou de outros estados?",
    answer:
      "Sim. Recebemos pacientes de todo Brasil e do exterior. Atendemos em Português, Inglês e Espanhol (a Dra. Beatriz é fluente nos 3 idiomas). Indicamos hotéis próximos quando solicitado.",
  },
  {
    question: "Onde fica a clínica?",
    answer:
      "Av. das Américas, 2480, lojas 138 e 139 — Barra da Tijuca, Rio de Janeiro. Estamos no Lead Americas, com estacionamento próprio. Atendimento de segunda a sexta, das 10h às 20h.",
  },
];

const FAQFullFace = () => {
  const [visibleItems, setVisibleItems] = useState<Set<number>>(new Set());
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.getAttribute("data-index"));
            setVisibleItems((prev) => new Set(prev).add(index));
          }
        });
      },
      { threshold: 0.1 },
    );

    const items = sectionRef.current?.querySelectorAll("[data-index]");
    items?.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="bg-secondary px-6 py-20">
      <div className="mx-auto max-w-3xl">
        <h2
          data-index={0}
          className={`mb-12 text-center font-serif text-[42px] font-bold leading-[1.05] text-primary-foreground transition-all duration-700 md:text-[60px] ${
            visibleItems.has(0)
              ? "translate-y-0 opacity-100"
              : "translate-y-6 opacity-0"
          }`}
        >
          Perguntas sobre Full Face
        </h2>

        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((faq, index) => (
            <div
              key={index}
              data-index={index + 1}
              className={`transition-all duration-700 ${
                visibleItems.has(index + 1)
                  ? "translate-y-0 opacity-100"
                  : "translate-y-6 opacity-0"
              }`}
              style={{ transitionDelay: `${index * 50}ms` }}
            >
              <AccordionItem
                value={`item-${index}`}
                className="rounded-2xl border border-primary-foreground/10 bg-background/95 px-6"
              >
                <AccordionTrigger className="text-left font-serif text-lg font-semibold text-foreground hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="font-sans text-base leading-relaxed text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            </div>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default FAQFullFace;
