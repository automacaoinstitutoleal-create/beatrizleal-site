const MONTHS = [
  "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
  "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro",
];

const TopBar = () => {
  const month = MONTHS[new Date().getMonth()];

  return (
    <div className="w-full bg-secondary text-primary-foreground py-5 px-4 text-center z-50 relative">
      <p className="font-serif text-lg md:text-xl leading-snug tracking-wide">
        Condição especial de {month}:
      </p>
      <p className="font-serif leading-tight mt-1">
        <span className="text-primary text-[28px] md:text-[34px] font-bold tracking-wide">12x sem juros</span>
        <span className="text-primary-foreground text-xl md:text-2xl font-medium ml-2">no cartão</span>
      </p>
    </div>
  );
};

export default TopBar;
