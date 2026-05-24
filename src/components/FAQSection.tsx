import { useEffect, useRef, useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Como funciona a consulta?",
    answer:
      "Consulta com a Dra. Beatriz: R$ 500 (não reembolsável). Equipe: R$ 350 (reembolsável). Duração de 2h com tour pela clínica, avaliação completa, protocolo fotográfico e plano personalizado.",
  },
  {
    question: "Como funcionam os procedimentos?",
    answer:
      "Podem ser feitos no mesmo dia. Sem pós-operatório específico — atividade física e trabalho normais no dia seguinte. Medicação pré e pós incluídas.",
  },
  {
    question: "Os procedimentos doem?",
    answer:
      "Não. Usamos anestésico tópico e anestesia intraoral. Procedimento praticamente indolor e pós-operatório tranquilo.",
  },
  {
    question: "Vocês realizam avaliação online?",
    answer:
      "Sim. Recomendamos presencial para avaliação mais completa (pele, colágeno, fotos padronizadas), mas também oferecemos avaliação online de qualidade.",
  },
  {
    question: "Posso escolher quem faz minha consulta?",
    answer:
      "Sim! Dra. Beatriz (R$ 500) ou equipe especializada (R$ 350, reembolsável). Mesmo protocolo completo de avaliação.",
  },
];

const FAQSection = () => {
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
      { threshold: 0.1 }
    );

    const items = sectionRef.current?.querySelectorAll("[data-index]");
    items?.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="bg-secondary py-20 px-6">
      <div className="max-w-3xl mx-auto">
        <h2
          data-index={0}
          className={`font-serif text-[42px] md:text-[60px] font-bold leading-[1.05] text-primary-foreground text-center mb-12 transition-all duration-700 ${
            visibleItems.has(0)
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-6"
          }`}
        >
          Perguntas frequentes
        </h2>

        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((faq, index) => (
            <div
              key={index}
              data-index={index + 1}
              className={`transition-all duration-700 ${
                visibleItems.has(index + 1)
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-6"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <AccordionItem
                value={`item-${index}`}
                className="border border-primary/20 rounded-xl overflow-hidden bg-secondary-foreground/5 backdrop-blur-sm"
              >
                <AccordionTrigger className="px-6 py-5 text-left text-primary-foreground font-medium text-base md:text-lg hover:no-underline hover:bg-primary/5 transition-colors [&[data-state=open]]:bg-primary/10">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-5 text-primary-foreground/70 text-sm md:text-base leading-relaxed">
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

export default FAQSection;
