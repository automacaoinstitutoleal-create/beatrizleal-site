import { useEffect, useState } from "react";
import { trackWhatsAppClick } from "@/lib/analytics";
import { buildWhatsAppLink } from "@/lib/whatsapp";

const WHATSAPP_LINK = buildWhatsAppLink(
  "home",
  "Olá! Vim pelo site beatrizleal.com/full-face e gostaria de agendar minha avaliação de Full Face com a Dra. Beatriz Leal.",
);

const FloatingCTAFullFace = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const heroCta = document.getElementById("hero-cta");
    if (!heroCta) return;

    let rafId = 0;

    const updateVisibility = () => {
      const { bottom } = heroCta.getBoundingClientRect();
      setShow(bottom < 0);
    };

    const requestUpdate = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateVisibility);
    };

    requestUpdate();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
    };
  }, []);

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-50 transition-all duration-300 ${
        show
          ? "translate-y-0 opacity-100"
          : "translate-y-full opacity-0 pointer-events-none"
      }`}
    >
      <div
        className="bg-background px-4 py-1"
        style={{ paddingBottom: "max(env(safe-area-inset-bottom, 0px), 4px)" }}
      >
        <div className="relative mx-auto w-full max-w-[380px] overflow-hidden rounded-2xl p-[1.5px]">
          <div
            className="absolute inset-0 rounded-2xl"
            style={{
              background:
                "conic-gradient(from var(--shimmer-angle, 0deg), transparent 0%, transparent 70%, rgba(255,255,255,0.6) 78%, rgba(220,220,255,0.8) 82%, rgba(255,255,255,0.6) 86%, transparent 94%, transparent 100%)",
              animation: "shimmer-rotate 3s linear infinite",
            }}
          />
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick("floating_cta_fullface")}
            className="relative flex w-full items-center justify-center gap-2.5 rounded-2xl bg-whatsapp px-6 py-3.5 font-sans text-[14px] font-semibold text-white shadow-[0_4px_24px_rgba(37,211,102,0.35)] transition-all duration-300 hover:bg-whatsapp-hover overflow-hidden"
          >
            <span
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.4) 50%, transparent 60%)",
                animation: "shine-sweep 3s linear infinite",
              }}
            />
            <svg className="relative h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            <span className="relative">Agendar Full Face</span>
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
    </div>
  );
};

export default FloatingCTAFullFace;
