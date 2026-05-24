import { useEffect, useRef, useState } from "react";
import mirrorImage from "@/assets/espelho-dor.webp";

const MirrorPainSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="relative w-full flex flex-col">
      {/* Image area with gradient fade to solid color */}
      <div className="relative w-full h-[55vh] md:h-[60vh]">
        <img
          src={mirrorImage}
          alt="Mulher madura olhando no espelho com expressão pensativa"
          className="w-full h-full object-cover object-center"
          loading="lazy"
          width={960}
          height={1440}
        />
        {/* Gradient from image into solid bg */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, transparent 40%, hsl(28, 35%, 18%) 100%)",
          }}
        />
        {/* Title overlapping the gradient zone */}
        <h2
          className={`absolute bottom-4 left-0 right-0 text-center font-serif text-[42px] md:text-[60px] font-bold text-white leading-[1.05] transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          O espelho dói?
        </h2>
      </div>

      {/* Solid color area with text */}
      <div
        className="px-6 md:px-[60px] pt-3 pb-14"
        style={{ backgroundColor: "hsl(28, 35%, 18%)" }}
      >
        <div className="max-w-[440px] md:max-w-[540px] mx-auto text-center">
          <p
            className={`text-white font-semibold text-[15px] leading-[1.6] mb-4 transition-all duration-700 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
            style={{ transitionDelay: "0.2s" }}
          >
            Ninguém fala sobre isso. O incômodo silencioso de se olhar
            no espelho e sentir que o rosto não acompanha quem você é
            por dentro.
          </p>

          <p
            className={`text-white/85 text-[14px] leading-[1.6] transition-all duration-700 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
            style={{ transitionDelay: "0.4s" }}
          >
            Não é vaidade, é confiança que se perde aos poucos. Mas existe um caminho de volta, natural, sutil e transformador.
          </p>
        </div>
      </div>
    </section>
  );
};

export default MirrorPainSection;
