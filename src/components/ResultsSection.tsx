import { useEffect, useRef, useState } from "react";

/* ─── Fade-up on scroll hook ─── */
function useFadeUp() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return { ref, visible };
}

const REVIEWS = [
  {
    name: "Noemy Sanfelice",
    reviews: "9 avaliações · 2 fotos",
    time: "um ano atrás",
    text: "Incrivel, superou minhas expectativas, hoje vim fazer meu retorno, e estou saindo daqui muito feliz com o resultado, afinal 5.0 e nunca fiz nenhuma procedimento por medo de perder a naturalidade... Mas o que e depois me deixou impactada. AMEIIIIII 😁✨😍\nQuero agradecer todo o carinho e cuidado, desce a recepção, ate o atendimento com a dra Bia e equipe maravilhosa, fui tratada coma uma rainha aqui... Fiquei encantada com a clínica, que lugar lindo e aconchegante!!!\nRecomendo e olhos fechados, agora tenho um lugar pra cuidar de mim. ✨💐",
    initials: "NS",
    color: "bg-orange-400",
    likes: 0,
  },
  {
    name: "Beatriz Schlanger",
    reviews: "3 avaliações",
    time: "um ano atrás",
    text: "Amei o resultado do meu procedimento, e o atendimento foi nota 10. Gostaria de destacar que a Dra. Beatriz Leal é uma excelente profissional. Recomendo!",
    initials: "B",
    color: "bg-gray-400",
    likes: 1,
  },
  {
    name: "Mirelle Pereira",
    reviews: "9 avaliações · 2 fotos",
    time: "um ano atrás",
    text: "Minha segunda vez no instituto e sempre me sinto bem recebida e acolhida por toda equipe. Fui paciente modelo no último curso de imersão e já me tornei cliente de carteirinha.❤️\nSuper recomendo o instituto! Dra. Bia sempre um amor e equipe nota 1000❤️",
    initials: "MP",
    color: "bg-purple-400",
    likes: 0,
  },
  {
    name: "Thuany Jovine Barthonelli",
    reviews: "6 avaliações · 4 fotos",
    time: "um ano atrás",
    text: "Excelente! A Dra Bia é uma profissional completa. E sua equipe super atenciosa. Instituto perfeito para sairmos lindas e realizadas.",
    initials: "T",
    color: "bg-green-500",
    likes: 1,
  },
  {
    name: "Evelyn Cozendei",
    reviews: "5 avaliações · 3 fotos",
    time: "2 meses atrás",
    text: "Amei desde o primeiro contato até o resultado final do meu procedimento! Equipe educada e atenciosa",
    initials: "EC",
    color: "bg-pink-400",
    likes: 0,
  },
  {
    name: "Juliana Santos Silva",
    reviews: "7 avaliações · 3 fotos",
    time: "um ano atrás",
    text: "Clinica maravilhosa, amei a experiência! Indico de olhos fechados.",
    initials: "JS",
    color: "bg-gray-500",
    likes: 0,
  },
  {
    name: "Barbara Louro",
    reviews: "2 avaliações",
    time: "um ano atrás",
    text: "Atendimento maravilhoso e acolhedor, profissionais de excelência, ambiente super limpo, pensam em cada detalhe 🖤 amo e indico",
    initials: "BL",
    color: "bg-teal-400",
    likes: 0,
  },
  {
    name: "Magda Perpetua",
    reviews: "2 avaliações",
    time: "2 anos atrás",
    text: "A atenção e o acolhimento começa desde o momento que você chega.\nEstou no início do meu tratamento, mas estou me sentindo segura, pois estou fazendo muitos implantes total na parte superior. Com certeza até o momento só posso fazer bons elogios. E total recomendação.",
    initials: "M",
    color: "bg-blue-600",
    likes: 0,
  },
];

const Stars = () => (
  <div className="flex gap-[2px]">
    {[...Array(5)].map((_, i) => (
      <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="#FBBC04">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    ))}
  </div>
);

const GoogleIcon = () => (
  <svg width="20" height="20" viewBox="0 0 48 48" className="shrink-0">
    <path fill="#4285F4" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
    <path fill="#34A853" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
    <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
    <path fill="#EA4335" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
  </svg>
);

interface ReviewCardProps {
  review: typeof REVIEWS[0];
  visible: boolean;
  delay: number;
}

const ReviewCard = ({ review, visible, delay }: ReviewCardProps) => (
  <div
    className={`bg-white rounded-lg p-4 shadow-[0_1px_3px_rgba(0,0,0,0.12)] border border-[#e0e0e0] transition-all duration-700 ${
      visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
    }`}
    style={{ transitionDelay: `${delay}s` }}
  >
    {/* Header */}
    <div className="flex items-start justify-between mb-3">
      <div className="flex items-center gap-3">
        <div className={`w-10 h-10 rounded-full ${review.color} flex items-center justify-center text-white text-sm font-medium shrink-0`}>
          {review.initials}
        </div>
        <div>
          <p className="text-[14px] font-medium text-[#202124] leading-tight">{review.name}</p>
          <p className="text-[12px] text-[#70757a]">{review.reviews}</p>
        </div>
      </div>
      <GoogleIcon />
    </div>

    {/* Stars + time */}
    <div className="flex items-center gap-2 mb-2">
      <Stars />
      <span className="text-[12px] text-[#70757a]">{review.time}</span>
    </div>

    {/* Text */}
    <p className="text-[14px] text-[#202124] leading-[1.58] whitespace-pre-line">
      {review.text}
    </p>

    {/* Footer */}
    {review.likes > 0 && (
      <div className="flex items-center gap-2 mt-3 pt-2">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#70757a" strokeWidth="1.5">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
        </svg>
        <span className="text-[12px] text-[#70757a]">{review.likes}</span>
      </div>
    )}
  </div>
);

const ResultsSection = () => {
  const { ref, visible } = useFadeUp();
  const [expanded, setExpanded] = useState(false);
  const visibleReviews = expanded ? REVIEWS : REVIEWS.slice(0, 4);

  return (
    <section id="resultados">
      <div
        ref={ref}
        className="py-[60px] md:py-[80px] px-6 md:px-16"
        style={{ backgroundColor: "hsl(var(--background))" }}
      >
        {/* Title */}
        <div className={`text-center mb-10 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          <h2 className="font-serif text-[42px] md:text-[60px] font-bold text-foreground leading-[1.05]">
            Histórias reais
          </h2>
          <p className="text-[14px] text-muted-foreground mt-3 max-w-[480px] mx-auto leading-[1.6]">
            Avaliações reais de pacientes no Google.
          </p>
        </div>

        {/* Reviews grid */}
        <div className="flex flex-col gap-3 max-w-[600px] mx-auto">
          {visibleReviews.map((review, i) => (
            <ReviewCard key={i} review={review} visible={visible} delay={i * 0.08} />
          ))}
        </div>

        {/* Show more / less */}
        {REVIEWS.length > 4 && (
          <div className="text-center mt-6">
            <button
              onClick={() => setExpanded(!expanded)}
              className="text-primary font-medium text-[14px] hover:underline transition-colors"
            >
              {expanded ? "Ver menos" : `Ver todas as ${REVIEWS.length} avaliações`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default ResultsSection;
