import { Component, lazy, Suspense, type ErrorInfo, type ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Avaliacao from "./pages/Avaliacao.tsx";
const Index = lazy(() => import("./pages/Index.tsx"));
const Desconto = lazy(() => import("./pages/Desconto.tsx"));
const Paginas = lazy(() => import("./pages/Paginas.tsx"));
const Painel = lazy(() => import("./pages/Painel.tsx"));
const NotFound = lazy(() => import("./pages/NotFound.tsx"));

const VarianteA = lazy(() => import("./pages/VarianteA.tsx"));
const VariantB = lazy(() => import("./pages/VariantB.tsx"));
const FullFace = lazy(() => import("./pages/FullFace.tsx"));


const queryClient = new QueryClient();

const isDynamicImportError = (error: unknown) =>
  /Failed to fetch dynamically imported module|Importing a module script failed|error loading dynamically imported module/i.test(
    error instanceof Error ? error.message : String(error)
  );

class ChunkLoadBoundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state = { error: null };

  static getDerivedStateFromError(error: Error) {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    if (!isDynamicImportError(error)) {
      console.error(error, info);
      return;
    }

    const key = "__chunk_boundary_reload_ts";
    const lastReload = Number(sessionStorage.getItem(key) || 0);
    if (Date.now() - lastReload > 10_000) {
      sessionStorage.setItem(key, String(Date.now()));
      window.location.reload();
    }
  }

  render() {
    if (this.state.error) {
      return isDynamicImportError(this.state.error) ? (
        <main className="grid min-h-screen place-items-center bg-background px-6 text-center text-foreground">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm"
          >
            Recarregar página
          </button>
        </main>
      ) : null;
    }

    return this.props.children;
  }
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ChunkLoadBoundary>
          <Suspense fallback={null}>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/desconto" element={<Desconto />} />
              <Route path="/paginas" element={<Paginas />} />
              
              <Route path="/painel" element={<Painel />} />
              <Route path="/variante-a" element={<VarianteA />} />
              <Route path="/variante-b" element={<VariantB />} />
              <Route path="/avaliacao" element={<Avaliacao />} />
              <Route path="/full-face" element={<FullFace />} />
              
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </ChunkLoadBoundary>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
