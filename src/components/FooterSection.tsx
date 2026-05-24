import { MapPin, Phone } from "lucide-react";

const WHATSAPP_LINK =
  "https://wa.me/5521971718571?text=Ol%C3%A1%20vim%20pelo%20site%20beatrizleal.com%20e%20gostaria%20de%20agendar%20minha%20avalia%C3%A7%C3%A3o.";

const FooterSection = () => {
  return (
    <section
    className="relative py-24 px-6 md:px-16 overflow-hidden bg-secondary"
    >

      <div className="relative max-w-lg mx-auto flex flex-col items-center text-center">
        {/* Signature */}
        <div
          className="mb-10 opacity-85 drop-shadow-sm select-none pointer-events-none"
          style={{ fontFamily: "'Pinyon Script', cursive" }}
        >
          <span className="block text-[36px] md:text-[52px] text-primary-foreground leading-[1]">Beatriz</span>
          <span className="block text-[36px] md:text-[52px] text-primary-foreground leading-[1] pl-[2.2em]">Leal</span>
        </div>

        {/* Headline */}
        <h2 className="font-serif text-3xl md:text-4xl font-semibold text-primary-foreground tracking-tight mb-4">
          O próximo passo é seu.
        </h2>

        {/* Supporting text */}
        <p className="font-sans text-[15px] md:text-base text-primary-foreground/70 leading-relaxed max-w-sm mb-10">
          Uma avaliação completa, com planejamento pensado para a sua melhor versão.
        </p>


        {/* Contact info */}
        <div className="mt-14 flex flex-col gap-5 text-primary-foreground/70">
          <div className="flex flex-col items-center gap-1.5">
            <MapPin className="w-4 h-4 text-primary" />
            <span className="font-sans text-[13px] leading-relaxed">
              Av. das Américas, 2480 — Bloco 3<br />
              Lojas 138 e 139 — Lead America Business<br />
              Barra da Tijuca, RJ
            </span>
          </div>

          <div className="flex flex-col items-center gap-1.5">
            <Phone className="w-4 h-4 text-primary" />
            <a
              href="tel:+5521971718571"
              className="font-sans text-[13px] hover:text-primary transition-colors text-primary-foreground/70"
            >
              (21) 97171-8571
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-6 border-t border-primary/15 w-full">
          <p className="font-sans text-[11px] text-primary-foreground/40">
            © {new Date().getFullYear()} Instituto Leal. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </section>
  );
};

export default FooterSection;
