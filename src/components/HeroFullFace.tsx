import heroImage from "@/assets/dra-beatriz-hero-home.webp";
import { trackWhatsAppClick } from "@/lib/analytics";
import { buildWhatsAppLink } from "@/lib/whatsapp";

const WHATSAPP_LINK = buildWhatsAppLink(
  "home",
  "Olá! Vim pelo site beatrizleal.com/full-face e gostaria de agendar minha avaliação de Full Face com a Dra. Beatriz Leal.",
);

const HeroFullFace = () => {
  return (
    <section className="relative h-[100svh] overflow-hidden md:h-[100dvh]">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Full Face Barra da Tijuca — Dra. Beatriz Leal, especialista em Harmonização Facial completa"
            className="h-full w-full object-cover"
            style={{ objectPosition: "center center" }}
            width={960}
            height={1280}
            fetchPriority="high"
            loading="eager"
            decoding="async"
          />
        </div>
        <div className="absolute inset-x-0 bottom-0 h-[60%] bg-gradient-to-b from-transparent to-background" />
        <div
          className="absolute top-[70px] right-4 z-10 select-none text-right md:top-[48%] md:right-10"
          style={{ fontFamily: "'Pinyon Script', cursive" }}
        >
          <span className="block text-[28px] leading-[1] text-foreground md:text-[40px]">Beatriz</span>
          <span className="block text-[28px] leading-[1] text-foreground md:text-[40px]">Leal</span>
        </div>
      </div>

      <div className="relative z-10 flex h-full flex-col items-center justify-end px-6 pb-8 text-center md:px-16 md:pb-16">
        <span
          className="animate-fade-up mb-3 inline-block rounded-full bg-foreground/10 px-4 py-1 font-sans text-xs font-semibold uppercase tracking-wider text-foreground backdrop-blur-sm md:text-sm"
          style={{ animationDelay: "0.15s" }}
        >
          Full Face · Barra da Tijuca
        </span>

        <h1
          className="animate-fade-up mb-2 font-serif text-[38px] font-bold leading-[1.05] text-foreground md:text-[56px]"
          style={{ animationDelay: "0.3s" }}
        >
          Full Face com a<br />Dra. Beatriz Leal
        </h1>

        <p
          className="animate-fade-up mb-1 max-w-[520px] font-sans text-sm text-muted-foreground md:text-base"
          style={{ animationDelay: "0.45s" }}
        >
          Harmonização facial completa — Método Leal à Face. Resultado natural,
          sem exageros, em Barra da Tijuca.
        </p>

        <div
          className="animate-fade-up relative mt-4 w-full max-w-[380px] overflow-hidden rounded-2xl p-[1.5px] md:w-auto"
          style={{ animationDelay: "0.7s" }}
        >
          <div
            className="absolute inset-0 rounded-2xl"
            style={{
              background:
                "conic-gradient(from var(--shimmer-angle, 0deg), transparent 0%, transparent 60%, rgba(255,255,255,0.8) 72%, rgba(200,200,255,1) 78%, rgba(255,255,255,0.9) 84%, transparent 92%, transparent 100%)",
              animation: "shimmer-rotate 3s linear infinite",
            }}
          />
          <a
            id="hero-cta"
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick("hero_fullface")}
            className="relative flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-2xl bg-whatsapp px-8 py-[18px] font-sans text-base font-semibold text-cream-light shadow-[0_4px_20px_rgba(37,211,102,0.3)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-whatsapp-hover hover:shadow-[0_8px_30px_rgba(37,211,102,0.4)]"
          >
            <span
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.4) 50%, transparent 60%)",
                animation: "shine-sweep 3s linear infinite",
              }}
            />
            <svg className="relative h-6 w-6" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            <span className="relative">Agendar minha avaliação Full Face</span>
          </a>
        </div>
      </div>

      <style>{`
        @property --shimmer-angle {
          syntax: "<angle>";
          initial-value: 0deg;
          inherits: false;
        }
        @keyframes shimmer-rotate {
          to {
            --shimmer-angle: 360deg;
          }
        }
        @keyframes shine-sweep {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </section>
  );
};

export default HeroFullFace;
