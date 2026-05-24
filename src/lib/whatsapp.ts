import { getCurrentVariant } from "@/lib/ab";

const PHONE = "5521971718571";

/**
 * Gera o link do WhatsApp com UTM da versão A/B atual.
 * @param page  rótulo da página de origem (ex.: "home", "avaliacao")
 * @param messageOverride  permite customizar o texto da mensagem
 */
export function buildWhatsAppLink(
  page: "home" | "avaliacao" | "desconto" = "home",
  messageOverride?: string,
) {
  const fallback = page === "avaliacao" ? "B" : "A";
  const variant = getCurrentVariant() ?? fallback;
  const utmSource = variant === "B" ? "ab_b" : "ab_a";
  const pageLabel =
    page === "avaliacao" ? "/avaliacao" : page === "desconto" ? "/desconto" : "";

  const defaultMsg = `Olá vim pelo site beatrizleal.com${pageLabel} e gostaria de agendar minha avaliação.`;
  const msg = messageOverride ?? defaultMsg;

  const text = encodeURIComponent(`${msg} [${utmSource}]`);
  return `https://wa.me/${PHONE}?text=${text}`;
}
