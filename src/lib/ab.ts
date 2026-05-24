// A/B test entre 2 versões da home: A=/ (original), B=/avaliacao
// Distribuição 50/50, sorteada a cada visita (não persiste entre sessões)

const AB_KEY = "ab_variant";
const AB_DECIDED_KEY = "ab_decided";

export type ABVariant = "A" | "B";

/**
 * Sorteia a versão atual (50/50). Mantém a escolha durante a navegação
 * da sessão atual (sessionStorage) para que os botões saibam qual UTM usar.
 * Cada nova visita (nova aba/sessão) sorteia novamente.
 */
export function pickVariant(): ABVariant {
  const r = Math.random();
  const v: ABVariant = r < 0.5 ? "A" : "B";
  try {
    sessionStorage.setItem(AB_KEY, v);
    sessionStorage.setItem(AB_DECIDED_KEY, "1");
  } catch {}
  return v;
}

/** Lê a versão já sorteada nesta sessão (ou retorna null) */
export function getCurrentVariant(): ABVariant | null {
  try {
    const v = sessionStorage.getItem(AB_KEY);
    return v === "A" || v === "B" ? v : null;
  } catch {
    return null;
  }
}

/** Garante que existe uma versão sorteada para esta sessão */
export function ensureVariant(): ABVariant {
  return getCurrentVariant() ?? pickVariant();
}

/** Mantido por compatibilidade com código existente */
export function getVariant(): ABVariant {
  return ensureVariant();
}

/**
 * Marca manualmente a versão (útil quando o usuário acessa direto /avaliacao
 * — assim os UTMs do WhatsApp ficam corretos)
 */
export function setVariant(v: ABVariant) {
  try {
    sessionStorage.setItem(AB_KEY, v);
    sessionStorage.setItem(AB_DECIDED_KEY, "1");
  } catch {}
}
