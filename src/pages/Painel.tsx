import { useState, useEffect, useCallback } from "react";
import { getDashboardData, exportAnalyticsJSON, clearAnalytics, type DashboardData } from "@/lib/analytics";
import { Progress } from "@/components/ui/progress";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { CalendarIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

const PASSWORD = "0357";

const Painel = () => {
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const [data, setData] = useState<DashboardData | null>(null);
  const [dateFrom, setDateFrom] = useState<Date | undefined>(undefined);
  const [dateTo, setDateTo] = useState<Date | undefined>(undefined);

  const handleLogin = () => {
    if (password === PASSWORD) {
      setAuthenticated(true);
      setError(false);
    } else {
      setError(true);
    }
  };

  const refreshData = useCallback(async () => {
    const fromDate = dateFrom ? new Date(dateFrom) : undefined;
    if (fromDate) fromDate.setHours(0, 0, 0, 0);
    const toDate = dateTo ? new Date(dateTo) : undefined;
    if (toDate) toDate.setHours(23, 59, 59, 999);
    const d = await getDashboardData(fromDate?.toISOString(), toDate?.toISOString());
    setData(d);
  }, [dateFrom, dateTo]);

  useEffect(() => {
    if (!authenticated) return;
    refreshData();
    const interval = setInterval(refreshData, 5000);
    return () => clearInterval(interval);
  }, [authenticated, refreshData]);

  const handleExport = async () => {
    const raw = await exportAnalyticsJSON();
    const blob = new Blob([JSON.stringify(raw, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `analytics_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleClear = async () => {
    if (window.confirm("Tem certeza que deseja limpar todos os dados de analytics?")) {
      await clearAnalytics();
      refreshData();
    }
  };

  if (!authenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background px-4">
        <div className="w-full max-w-sm space-y-4">
          <h1 className="text-2xl font-semibold text-foreground text-center">Painel de Performance</h1>
          <p className="text-sm text-muted-foreground text-center">Digite a senha para acessar</p>
          <input
            type="password"
            value={password}
            onChange={(e) => { setPassword(e.target.value); setError(false); }}
            onKeyDown={(e) => e.key === "Enter" && handleLogin()}
            className="w-full px-4 py-3 rounded-xl border border-border bg-card text-foreground text-center text-lg tracking-widest focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="••••"
            autoFocus
          />
          {error && <p className="text-destructive text-sm text-center">Senha incorreta</p>}
          <button
            onClick={handleLogin}
            className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:opacity-90 transition"
          >
            Entrar
          </button>
        </div>
      </div>
    );
  }

  if (!data) return null;

  const pct = (v: number) => `${v.toFixed(1)}%`;
  const fmtTime = (s: number) => s >= 60 ? `${(s / 60).toFixed(1)}min` : `${s.toFixed(0)}s`;

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-semibold text-foreground">Dashboard de Performance</h1>
            <p className="text-sm text-muted-foreground mt-1">Atualizado automaticamente a cada 5s</p>
          </div>
          <div className="flex gap-2">
            <button onClick={refreshData} className="px-4 py-2 rounded-lg bg-card border border-border text-sm text-foreground hover:bg-muted transition">Atualizar</button>
            <button onClick={handleExport} className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition">Exportar JSON</button>
            <button onClick={handleClear} className="px-4 py-2 rounded-lg bg-destructive text-destructive-foreground text-sm font-medium hover:opacity-90 transition">Limpar</button>
          </div>
        </div>

        {/* Date Range Filter */}
        <div className="flex items-center gap-3 flex-wrap">
          <span className="text-sm text-muted-foreground font-medium">Período:</span>
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className={cn("w-[180px] justify-start text-left font-normal", !dateFrom && "text-muted-foreground")}>
                <CalendarIcon className="mr-2 h-4 w-4" />
                {dateFrom ? format(dateFrom, "dd/MM/yyyy", { locale: ptBR }) : "Data início"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar mode="single" selected={dateFrom} onSelect={setDateFrom} initialFocus className="p-3 pointer-events-auto" />
            </PopoverContent>
          </Popover>
          <span className="text-muted-foreground">até</span>
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className={cn("w-[180px] justify-start text-left font-normal", !dateTo && "text-muted-foreground")}>
                <CalendarIcon className="mr-2 h-4 w-4" />
                {dateTo ? format(dateTo, "dd/MM/yyyy", { locale: ptBR }) : "Data fim"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar mode="single" selected={dateTo} onSelect={setDateTo} initialFocus className="p-3 pointer-events-auto" />
            </PopoverContent>
          </Popover>
          {(dateFrom || dateTo) && (
            <Button variant="ghost" size="sm" onClick={() => { setDateFrom(undefined); setDateTo(undefined); }} className="text-muted-foreground">
              Limpar filtro
            </Button>
          )}
        </div>

        {/* Live Visitors */}
        <div className="rounded-2xl border border-green-500/30 bg-green-500/5 p-4 md:p-5 flex items-center gap-3">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
          </span>
          <div>
            <p className="text-xs text-muted-foreground">Ao vivo agora</p>
            <p className="text-2xl md:text-3xl font-bold text-green-500">{data.liveVisitors}</p>
          </div>
        </div>

        {/* Overview Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card label="Visitantes" value={data.totalVisitors.toString()} />
          <Card label="Cliques WhatsApp" value={data.totalWhatsAppClicks.toString()} accent />
          <Card label="Taxa de Conversão" value={pct(data.conversionRate)} accent />
          <Card label="Taxa de Saída" value={pct(data.exitRate)} negative />
        </div>

        {/* Back Redirect (Desconto) */}
        <Section title="Página de Desconto (Back Redirect)">
          <div className="grid grid-cols-3 gap-4 mb-4">
            <div>
              <p className="text-xs text-muted-foreground">Visitaram</p>
              <p className="text-2xl font-bold text-foreground">{data.backRedirectViews}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Clicaram no botão</p>
              <p className="text-2xl font-bold text-primary">{data.backRedirectClicks}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Conversão</p>
              <p className="text-2xl font-bold text-primary">{pct(data.backRedirectConversionRate)}</p>
            </div>
          </div>
          <FunnelBar label="Visitou /desconto" value={data.backRedirectViews} max={data.totalVisitors || 1} />
          <div className="mt-2">
            <FunnelBar label="Clicou WhatsApp" value={data.backRedirectClicks} max={data.backRedirectViews || 1} />
          </div>
        </Section>

        {/* Funnel */}
        <Section title="Funil de Conversão">
          <div className="space-y-3">
            <FunnelBar label="Visitou a página" value={data.funnelVisited} max={data.funnelVisited} />
            <FunnelBar label="Engajou (scroll/tempo)" value={data.funnelEngaged} max={data.funnelVisited} />
            <FunnelBar label="Clicou no WhatsApp" value={data.funnelConverted} max={data.funnelVisited} />
          </div>
        </Section>

        {/* Engagement */}
        <div className="grid md:grid-cols-3 gap-4">
          <Section title="Tempo na Página">
            <p className="text-2xl font-semibold text-foreground mb-3">{fmtTime(data.avgTimeOnPage)}</p>
            <div className="space-y-2 text-sm">
              {Object.entries(data.timeDistribution).map(([sec, count]) => (
                <div key={sec} className="flex justify-between text-muted-foreground">
                  <span>≥ {sec}s</span>
                  <span className="font-medium text-foreground">{count} usuários</span>
                </div>
              ))}
            </div>
          </Section>

          <Section title="Profundidade de Scroll">
            <p className="text-2xl font-semibold text-foreground mb-3">{pct(data.avgScrollDepth)}</p>
            <div className="space-y-2 text-sm">
              {Object.entries(data.scrollDistribution).map(([pctVal, count]) => (
                <div key={pctVal} className="flex justify-between text-muted-foreground">
                  <span>≥ {pctVal}%</span>
                  <span className="font-medium text-foreground">{count} usuários</span>
                </div>
              ))}
            </div>
          </Section>

          <Section title="Progresso do Vídeo">
            <p className="text-2xl font-semibold text-foreground mb-3">{pct(data.avgVideoProgress)}</p>
            <div className="space-y-2 text-sm">
              {Object.entries(data.videoDistribution).map(([pctVal, count]) => (
                <div key={pctVal} className="flex justify-between text-muted-foreground">
                  <span>≥ {pctVal}%</span>
                  <span className="font-medium text-foreground">{count} usuários</span>
                </div>
              ))}
            </div>
          </Section>
        </div>

        {/* Loss Analysis */}
        <Section title="Perda de Usuários">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-2">Saídas sem conversão: <span className="text-foreground font-semibold">{data.exitWithoutConversion}</span></p>
              <p className="text-xs text-muted-foreground mb-3">Em que ponto do scroll saíram:</p>
              <div className="space-y-2 text-sm">
                {Object.entries(data.exitByScroll).map(([pctVal, count]) => (
                  <div key={pctVal} className="flex justify-between text-muted-foreground">
                    <span>{Number(pctVal) === 0 ? "< 25%" : `${pctVal}–${Number(pctVal) + 25}%`}</span>
                    <span className="font-medium text-foreground">{count}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-3">Em que momento do tempo saíram:</p>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-muted-foreground">
                  <span>{"< 10s"}</span>
                  <span className="font-medium text-foreground">{data.exitByTime[10]}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>10–30s</span>
                  <span className="font-medium text-foreground">{data.exitByTime[30]}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>{"> 30s"}</span>
                  <span className="font-medium text-foreground">{data.exitByTime[60]}</span>
                </div>
              </div>
            </div>
          </div>
        </Section>

        {/* A/B/C Test — Detailed */}
        {data.abMetrics.length > 0 && (
          <Section title="Teste A/B/C — Comparativo por Variante">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[...data.abMetrics].sort((a, b) => a.variant.localeCompare(b.variant)).map((ab) => {
                const dotColor =
                  ab.variant === "A" ? "bg-blue-500"
                  : ab.variant === "B" ? "bg-emerald-500"
                  : ab.variant === "C" ? "bg-amber-500"
                  : "bg-muted-foreground";
                const variantLabel =
                  ab.variant === "A" ? "Variante A (/)"
                  : ab.variant === "B" ? "Variante B (/avaliacao)"
                  : ab.variant === "C" ? "Variante C"
                  : `Variante ${ab.variant}`;
                return (
                <div key={ab.variant} className="rounded-xl border border-border p-5 space-y-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`inline-block w-3 h-3 rounded-full ${dotColor}`} />
                    <p className="text-base font-bold text-foreground">{variantLabel}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <MiniCard label="Visitantes" value={ab.visitors.toString()} />
                    <MiniCard label="Cliques WhatsApp" value={ab.whatsappClicks.toString()} accent />
                    <MiniCard label="Conversões" value={ab.conversions.toString()} accent />
                    <MiniCard label="Taxa de Conversão" value={`${ab.conversionRate.toFixed(1)}%`} accent />
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between text-muted-foreground">
                      <span>Engajados (scroll/tempo)</span>
                      <span className="font-semibold text-foreground">{ab.funnelEngaged}</span>
                    </div>
                    <div className="flex justify-between text-muted-foreground">
                      <span>Tempo médio na página</span>
                      <span className="font-semibold text-foreground">{fmtTime(ab.avgTimeOnPage)}</span>
                    </div>
                    <div className="flex justify-between text-muted-foreground">
                      <span>Scroll médio</span>
                      <span className="font-semibold text-foreground">{pct(ab.avgScrollDepth)}</span>
                    </div>
                    <div className="flex justify-between text-muted-foreground">
                      <span>Vídeo médio</span>
                      <span className="font-semibold text-foreground">{pct(ab.avgVideoProgress)}</span>
                    </div>
                    <div className="flex justify-between text-muted-foreground">
                      <span>Saídas sem conversão</span>
                      <span className="font-semibold text-destructive">{ab.exitWithoutConversion}</span>
                    </div>
                  </div>

                  {/* Mini funnel */}
                  <div className="space-y-2">
                    <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">Funil</p>
                    <FunnelBar label="Visitou" value={ab.visitors} max={ab.visitors} />
                    <FunnelBar label="Engajou" value={ab.funnelEngaged} max={ab.visitors} />
                    <FunnelBar label="Converteu" value={ab.conversions} max={ab.visitors} />
                  </div>
                </div>
                );
              })}
            </div>
          </Section>
        )}

        <p className="text-xs text-muted-foreground text-center pt-4">
          Dados armazenados localmente no navegador. Exporte regularmente para backup.
          <br />Compatível com Google Analytics e Looker Studio via exportação JSON.
        </p>
      </div>
    </div>
  );
};

// Sub-components
const Card = ({ label, value, accent, negative }: { label: string; value: string; accent?: boolean; negative?: boolean }) => (
  <div className="rounded-2xl border border-border bg-card p-4 md:p-5">
    <p className="text-xs text-muted-foreground mb-1">{label}</p>
    <p className={`text-2xl md:text-3xl font-bold ${negative ? "text-destructive" : accent ? "text-primary" : "text-foreground"}`}>
      {value}
    </p>
  </div>
);

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="rounded-2xl border border-border bg-card p-5 md:p-6">
    <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">{title}</h2>
    {children}
  </div>
);

const FunnelBar = ({ label, value, max }: { label: string; value: number; max: number }) => {
  const pct = max > 0 ? (value / max) * 100 : 0;
  return (
    <div>
      <div className="flex justify-between text-sm mb-1">
        <span className="text-foreground">{label}</span>
        <span className="text-muted-foreground">{value} ({pct.toFixed(1)}%)</span>
      </div>
      <Progress value={pct} className="h-3" />
    </div>
  );
};

const MiniCard = ({ label, value, accent }: { label: string; value: string; accent?: boolean }) => (
  <div className="rounded-lg border border-border bg-muted/30 p-3">
    <p className="text-[10px] text-muted-foreground">{label}</p>
    <p className={`text-lg font-bold ${accent ? "text-primary" : "text-foreground"}`}>{value}</p>
  </div>
);

export default Painel;
