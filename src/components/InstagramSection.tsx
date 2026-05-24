import { useEffect, useRef, useState } from "react";
import { Instagram } from "lucide-react";
import instagramProfile from "@/assets/instagram-profile.webp";

const InstagramSection = () => {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="bg-background py-20 px-6">
      <div className="max-w-lg mx-auto text-center">
        <h2
          className={`font-serif text-[42px] md:text-[60px] font-bold leading-[1.05] text-foreground mb-10 transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          Siga os conteúdos exclusivos da Dra. Beatriz Leal
        </h2>

        <a
          href="https://www.instagram.com/dra.beatrizleal/"
          target="_blank"
          rel="noopener noreferrer"
          className="block rounded-2xl overflow-hidden shadow-lg hover:opacity-90"
        >
          <img
            src={instagramProfile}
            alt="Perfil do Instagram da Dra. Beatriz Leal"
            className="w-full"
            loading="lazy"
            width={600}
            height={600}
          />
        </a>

        <a
          href="https://www.instagram.com/dra.beatrizleal?igsh=MXdwbzh4aGV6MmU3cg=="
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-2 mt-8 px-8 py-4 bg-primary text-primary-foreground font-semibold text-[15px] rounded-full hover:opacity-90 transition-all duration-700 delay-300 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <Instagram size={20} />
          Seguir no Instagram
        </a>
      </div>
    </section>
  );
};

export default InstagramSection;
