import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import confetti from "canvas-confetti";
import { trackWhatsAppClick, trackBackRedirectView } from "@/lib/analytics";

const WHATSAPP_LINK =
  "https://wa.me/5521971718571?text=Ol%C3%A1%20vim%20pelo%20site%20Beatrizleal.com%20e%20quero%20agendar%20minha%20avalia%C3%A7%C3%A3o%20com%20desconto%20de%2020%25.";

const MAX_VIEWS = 2;
const STORAGE_KEY = "desconto_view_count";

const Desconto = () => {
  const fired = useRef(false);
  const navigate = useNavigate();
  const [blocked, setBlocked] = useState(false);

  useEffect(() => {
    const count = parseInt(localStorage.getItem(STORAGE_KEY) || "0", 10);
    if (count >= MAX_VIEWS) {
      setBlocked(true);
      navigate("/", { replace: true });
      return;
    }
    localStorage.setItem(STORAGE_KEY, String(count + 1));

    sessionStorage.setItem("exit_shown", "1");
    sessionStorage.removeItem("exit_pending");
    trackBackRedirectView();

    if (fired.current) return;
    fired.current = true;

    const end = Date.now() + 2500;

    const frame = () => {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.6 },
        colors: ["#C9A96E", "#E8D5B7", "#8B6914", "#FFFFFF"],
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.6 },
        colors: ["#C9A96E", "#E8D5B7", "#8B6914", "#FFFFFF"],
      });
      if (Date.now() < end) requestAnimationFrame(frame);
    };
    frame();
  }, []);

  if (blocked) return null;

  return (
    <div className="min-h-screen bg-secondary flex flex-col items-center justify-center px-4 text-center relative overflow-hidden">
      {/* Gift emoji */}
      <div className="text-[80px] md:text-[100px] mb-6 animate-bounce">
        🎁
      </div>

      {/* Main headline */}
      <h1 className="font-serif text-[45px] md:text-[65px] font-bold text-primary-foreground leading-[1.1] mb-4">
        Você ganhou<br />
        <span className="font-bold whitespace-nowrap text-[clamp(36px,12.5vw,90px)]" style={{ color: '#D4A843' }}>20% de desconto</span><br />
        na sua avaliação
      </h1>

      {/* Instructions */}
      <p className="text-primary-foreground/70 text-[15px] md:text-[17px] leading-relaxed max-w-md mb-10">
        Tire um <strong className="text-primary-foreground">print desta página</strong> e envie no nosso WhatsApp para ativar seu desconto exclusivo.
      </p>

      {/* WhatsApp CTA */}
      <a
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackWhatsAppClick("desconto")}
        className="inline-flex items-center justify-center gap-2.5 bg-whatsapp hover:bg-whatsapp-hover text-white font-sans text-lg font-semibold rounded-2xl py-5 px-12 transition-all duration-300 shadow-[0_4px_24px_rgba(37,211,102,0.35)] hover:-translate-y-0.5"
      >
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
        Quero meu desconto
      </a>

      {/* Fine print */}
      <p className="mt-12 text-white text-[14px] max-w-xs leading-relaxed">
        Se você fechar essa página, seu desconto será dado para a próxima pessoa.
      </p>
    </div>
  );
};

export default Desconto;
