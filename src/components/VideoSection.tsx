const VideoSection = () => {
  return (
    <section
      className="py-10 md:py-16 px-4 md:px-16"
      style={{ backgroundColor: "hsl(var(--background-alt))" }}
    >
      <div className="max-w-3xl mx-auto text-center mb-8 md:mb-10">
        <h2 className="text-2xl md:text-3xl font-semibold text-foreground mb-3 tracking-tight">
          Conheça quem vai cuidar do seu rosto
        </h2>
        <p className="text-sm md:text-base text-muted-foreground max-w-xl mx-auto leading-relaxed">
          Antes de agendar, entenda nossa forma de trabalho, nossa equipe e por que nossos resultados são naturais.
        </p>
      </div>

      <div
        style={{
          width: "100%",
          maxWidth: "420px",
          margin: "0 auto",
          aspectRatio: "9 / 16",
          borderRadius: "12px",
          overflow: "hidden",
        }}
      >
        <iframe
          id="panda-5a76e71f-74b4-4384-8940-2d4dd99988fa"
          src="https://player-vz-0641d86b-b96.tv.pandavideo.com.br/embed/?v=5a76e71f-74b4-4384-8940-2d4dd99988fa"
          style={{ border: "none" }}
          allow="accelerometer;gyroscope;encrypted-media;picture-in-picture"
          allowFullScreen
          width="100%"
          height="100%"
          // @ts-ignore
          fetchpriority="high"
        />
      </div>
    </section>
  );
};

export default VideoSection;
