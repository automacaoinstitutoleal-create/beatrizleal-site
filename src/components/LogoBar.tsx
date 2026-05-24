const LogoBar = () => {
  return (
    <div className="bg-background/80 backdrop-blur-sm">
      <div className="flex items-center justify-between px-6 md:px-16 h-14">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full border border-primary flex items-center justify-center">
            <span className="font-serif text-foreground text-lg font-semibold leading-none">L</span>
          </div>
          <span className="font-sans text-[13px] font-medium text-foreground tracking-[2px] uppercase">
            Instituto Leal
          </span>
        </div>
        
        {/* Location */}
        <div className="hidden sm:flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-primary" />
          <span className="font-sans text-[11px] text-muted-foreground">
            Barra da Tijuca — RJ
          </span>
        </div>
      </div>
    </div>
  );
};

export default LogoBar;
