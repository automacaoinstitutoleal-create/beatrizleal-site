import { useState, useRef, useEffect, useCallback } from "react";
import { useTracking } from "@/hooks/useTracking";
import heroImage from "@/assets/dra-beatriz-hero-new.webp";
import { trackWhatsAppClick } from "@/lib/analytics";

// All composite case images
import bigodeCaso1 from "@/assets/bigode-caso1.webp";
import bigodeCaso2 from "@/assets/bigode-caso2.webp";
import bigodeCaso3 from "@/assets/bigode-caso3.webp";
import olheiraCaso1 from "@/assets/olheira-caso1.webp";
import olheiraCaso2 from "@/assets/olheira-caso2.webp";
import olheiraCaso3 from "@/assets/olheira-caso3.webp";
import perfilCaso1 from "@/assets/perfil-caso1.webp";
import perfilCaso2 from "@/assets/perfil-caso2.webp";
import perfilCaso3 from "@/assets/perfil-caso3.webp";
import rosto50Caso1 from "@/assets/rosto50-caso1.webp";
import rosto50Caso2 from "@/assets/rosto50-caso2.webp";
import rosto50Caso3 from "@/assets/rosto50-caso3.webp";
import fullfaceCaso1 from "@/assets/fullface-caso1.webp";
import fullfaceCaso2 from "@/assets/fullface-caso2.webp";
import fullfaceCaso3 from "@/assets/fullface-caso3.webp";
import masculinoCaso1 from "@/assets/masculino-caso1.webp";
import masculinoCaso2 from "@/assets/masculino-caso2.webp";
import masculinoCaso3 from "@/assets/masculino-caso3.webp";
import masculinoCaso4 from "@/assets/masculino-caso4.webp";
import masculinoCaso5 from "@/assets/masculino-caso5.webp";
import bocaCaso1 from "@/assets/boca-caso1.webp";
import bocaCaso2 from "@/assets/boca-caso2.webp";
import bocaCaso3 from "@/assets/boca-caso3.webp";
import narizCaso1 from "@/assets/nariz-caso1.webp";
import narizCaso2 from "@/assets/nariz-caso2.webp";
import narizCaso3 from "@/assets/nariz-caso3.webp";
import papadaCaso1 from "@/assets/papada-caso1.webp";
import papadaCaso2 from "@/assets/papada-caso2.webp";
import papadaCaso3 from "@/assets/papada-caso3.webp";
import papadaCaso4 from "@/assets/papada-caso4.webp";

const WHATSAPP_LINK =
  "https://wa.me/5521971718571?text=Quero%20aproveitar%20e%20agendar%20agora%20minha%20avalia%C3%A7%C3%A3o.";

const ALL_RESULTS = [
  bigodeCaso1, bigodeCaso2, bigodeCaso3,
  olheiraCaso1, olheiraCaso2, olheiraCaso3,
  perfilCaso1, perfilCaso2, perfilCaso3,
  rosto50Caso1, rosto50Caso2, rosto50Caso3,
  fullfaceCaso1, fullfaceCaso2, fullfaceCaso3,
  masculinoCaso1, masculinoCaso2, masculinoCaso3, masculinoCaso4, masculinoCaso5,
  bocaCaso1, bocaCaso2, bocaCaso3,
  narizCaso1, narizCaso2, narizCaso3,
  papadaCaso1, papadaCaso2, papadaCaso3, papadaCaso4,
];

/* ─── Hold-to-confirm popup ─── */
const HoldPopup = ({ open, onClose }: { open: boolean; onClose: () => void }) => {
  const [holding, setHolding] = useState(false);
  const [progress, setProgress] = useState(0);
  const [redirecting, setRedirecting] = useState(false);
  const timerRef = useRef<number>(0);
  const startRef = useRef(0);

  const startHold = useCallback(() => {
    setHolding(true);
    startRef.current = Date.now();
    const tick = () => {
      const elapsed = Date.now() - startRef.current;
      const pct = Math.min((elapsed / 1000) * 100, 100);
      setProgress(pct);
      if (pct >= 100) {
        setRedirecting(true);
        trackWhatsAppClick("variant_b_hold");
        setTimeout(() => {
          window.open(WHATSAPP_LINK, "_blank");
          setRedirecting(false);
          setProgress(0);
          onClose();
        }, 1200);
        return;
      }
      timerRef.current = requestAnimationFrame(tick);
    };
    timerRef.current = requestAnimationFrame(tick);
  }, [onClose]);

  const stopHold = useCallback(() => {
    setHolding(false);
    cancelAnimationFrame(timerRef.current);
    setProgress(0);
  }, []);

  useEffect(() => {
    return () => cancelAnimationFrame(timerRef.current);
  }, []);

  if (!open) return null;

  if (redirecting) {
    return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center bg-background/95 backdrop-blur-sm">
        <div className="text-center animate-pulse">
          <p className="font-serif text-2xl text-foreground mb-2">Redirecionando…</p>
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm" onClick={onClose}>
      <div
        className="bg-card rounded-3xl p-8 mx-4 max-w-sm w-full text-center shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="font-serif text-lg text-foreground mb-1">
          Você será redirecionado para atendimento do Instituto Leal
        </p>
        <p className="text-sm text-muted-foreground mb-8">
          Segure o botão durante um segundo
        </p>

        {/* Hold button */}
        <div className="relative inline-flex items-center justify-center">
          {/* Pulse ring */}
          <span
            className="absolute w-24 h-24 rounded-full animate-ping opacity-20"
            style={{ backgroundColor: "hsl(var(--whatsapp))" }}
          />
          {/* Progress ring */}
          <svg className="absolute w-28 h-28 -rotate-90" viewBox="0 0 100 100">
            <circle
              cx="50" cy="50" r="45"
              fill="none"
              stroke="hsl(var(--whatsapp) / 0.2)"
              strokeWidth="4"
            />
            <circle
              cx="50" cy="50" r="45"
              fill="none"
              stroke="hsl(var(--whatsapp))"
              strokeWidth="4"
              strokeDasharray={`${2 * Math.PI * 45}`}
              strokeDashoffset={`${2 * Math.PI * 45 * (1 - progress / 100)}`}
              strokeLinecap="round"
              className="transition-none"
            />
          </svg>
          <button
            onMouseDown={startHold}
            onMouseUp={stopHold}
            onMouseLeave={stopHold}
            onTouchStart={startHold}
            onTouchEnd={stopHold}
            className="relative w-20 h-20 rounded-full flex items-center justify-center shadow-lg select-none transition-transform active:scale-95"
            style={{ backgroundColor: "hsl(var(--whatsapp))" }}
          >
            <svg className="w-9 h-9 text-white" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
          </button>
        </div>

      </div>
    </div>
  );
};

/* ─── Floating CTA (35% larger) ─── */
const FloatingCTAB = ({ onClick }: { onClick: () => void }) => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShow(window.scrollY > window.innerHeight * 0.5);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-50 transition-all duration-300 ${
        show ? "translate-y-0 opacity-100" : "translate-y-full opacity-0 pointer-events-none"
      }`}
    >
      <div
        className="bg-background px-4 py-2"
        style={{ paddingBottom: "max(env(safe-area-inset-bottom, 0px), 8px)" }}
      >
        <div className="relative mx-auto w-full max-w-[420px] overflow-hidden rounded-2xl p-[1.5px]">
          <div
            className="absolute inset-0 rounded-2xl"
            style={{
              background:
                "conic-gradient(from var(--shimmer-angle, 0deg), transparent 0%, transparent 70%, rgba(255,255,255,0.6) 78%, rgba(220,220,255,0.8) 82%, rgba(255,255,255,0.6) 86%, transparent 94%, transparent 100%)",
              animation: "shimmer-rotate 3s linear infinite",
            }}
          />
          <button
            onClick={onClick}
            className="relative flex w-full items-center justify-center gap-3 rounded-2xl bg-whatsapp px-6 py-5 font-sans text-[21px] font-semibold text-white shadow-[0_4px_24px_rgba(37,211,102,0.35)] transition-all duration-300 hover:bg-whatsapp-hover overflow-hidden"
          >
            <span
              className="absolute inset-0 pointer-events-none"
              style={{
                background: "linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.4) 50%, transparent 60%)",
                animation: "shine-sweep 3s linear infinite",
              }}
            />
            <svg className="relative h-7 w-7 shrink-0" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            <span className="relative">Agendar avaliação</span>
          </button>
        </div>
      </div>

      <style>{`
        @property --shimmer-angle {
          syntax: "<angle>";
          initial-value: 0deg;
          inherits: false;
        }
        @keyframes shimmer-rotate {
          to { --shimmer-angle: 360deg; }
        }
        @keyframes shine-sweep {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </div>
  );
};

/* ─── Main Variant B Page ─── */
type VariantBProps = {
  enableTracking?: boolean;
};

const VariantB = ({ enableTracking = true }: VariantBProps) => {
  useTracking("B", !enableTracking);
  const [popupOpen, setPopupOpen] = useState(false);

  return (
    <div className="relative">
      {/* Top bar */}
      <div
        className="relative z-[60] flex items-center justify-center gap-2 py-2 font-sans text-[15px]"
        style={{ backgroundColor: "#162340", color: "white" }}
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
        </span>
        <span>Atendendo na Barra da Tijuca</span>
      </div>

      {/* Hero */}
      <section className="relative h-[100svh] md:h-[100dvh] overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute inset-0">
            <img
              src={heroImage}
              alt="Dra. Beatriz Leal — Especialista em Harmonização Facial"
              className="w-full h-full object-cover"
              style={{ objectPosition: "center center" }}
              width={960}
              height={1280}
              fetchPriority="high"
              decoding="async"
            />
          </div>
          <div className="absolute inset-x-0 bottom-0 h-[calc(30%+30px)]" style={{ background: "linear-gradient(to bottom, transparent 0px, hsl(var(--background)) 10px)" }} />
          {/* Signature */}
          <div
            className="absolute top-4 left-4 md:top-8 md:left-10 z-10 select-none pointer-events-none text-left"
            style={{ fontFamily: "'Pinyon Script', cursive" }}
          >
            <span className="block text-[28px] md:text-[40px] text-foreground leading-[1]">Beatriz</span>
            <span className="block text-[28px] md:text-[40px] text-foreground leading-[1]">Leal</span>
          </div>
        </div>

        <div className="relative z-10 flex h-full flex-col items-center justify-end px-6 pb-10 text-center md:px-16 md:pb-20">
          <h1
            className="animate-fade-up font-serif text-[72px] md:text-[120px] leading-[0.95] font-bold text-foreground mb-4 tracking-tight"
            style={{ animationDelay: "0.3s" }}
          >
            Mãos<br />de fada
          </h1>
          <div className="max-w-[480px]">
            <p className="font-sans text-[22px] md:text-[28px] leading-[1.3] text-foreground font-bold tracking-tight uppercase">
              Não é cirurgia plástica!
            </p>
            <p className="font-sans text-[16px] md:text-[20px] leading-[1.5] text-muted-foreground mt-1 font-light">
              É harmonização facial executada com perfeição.
            </p>
          </div>
        </div>
      </section>

      {/* WhatsApp title + gallery */}
      <section
        className="px-4 md:px-16 py-12"
        style={{ backgroundColor: "hsl(var(--background-alt))" }}
      >
        <div className="max-w-[680px] mx-auto">
          <div className="text-center mb-8">
            <p className="font-serif text-2xl font-bold text-foreground mb-1">Meu WhatsApp é o</p>
            <button
              onClick={() => setPopupOpen(true)}
              className="font-sans text-2xl font-semibold underline"
              style={{ color: "hsl(var(--primary))" }}
            >
              (021) 97171-8571
            </button>
          </div>
          <div className="flex flex-col gap-6">
          {ALL_RESULTS.map((src, i) => (
            <div
              key={i}
              className="rounded-2xl overflow-hidden shadow-md"
              style={{ backgroundColor: "hsl(var(--background-alt))" }}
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
          </div>
        </div>
      </section>

      {/* Floating CTA (35% larger) */}
      <FloatingCTAB onClick={() => setPopupOpen(true)} />

      {/* Hold popup */}
      <HoldPopup open={popupOpen} onClose={() => setPopupOpen(false)} />
    </div>
  );
};

export default VariantB;
