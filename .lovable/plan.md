## Auditoria das imagens — situação atual

Rodei `identify` em todos os assets. As imagens **estão em WebP** (bom), mas várias estão **super-dimensionadas para o uso real** e algumas continuam em PNG/JPEG. Os principais problemas:

### Hero da /avaliacao (LCP da página)
- Usa `dra-beatriz-hero-home.webp` em **1000x1500 / 52KB**
- No mobile (390px viewport, seu caso), bastaria **500x750**
- Já existe `dra-beatriz-hero-home-mobile.webp` (500x750 / 23KB) — **não está sendo usado** na /avaliacao (só na /sucesso)
- Falta `<link rel="preload">` do hero no `<head>` para LCP

### Depoimentos (testimonials) — ainda em PNG/JPEG
- `depoimento-08.jpeg` 1200x766 → **100KB**
- `depoimento-09.jpeg` 684x1083 → **100KB**
- `depoimento-05.png` 816x278 → **74KB** (PNG!)
- `depoimento-02.png` 816x156 → **42KB** (PNG!)
- Convertendo para WebP com qualidade 80 → economia esperada de **60-70%** (de ~600KB para ~200KB total)

### Imagens de cases super-dimensionadas
Várias imagens dos carrosséis estão a 1200x1200 / 1200x687, mas são exibidas em cards de ~400-600px:
- `instagram-profile.webp` 1200x687 (60KB) — usado num card pequeno
- `treatments-banner.webp` 1200x1205 (44KB)
- `espelho-dor.webp` 1200x1200 (48KB)
- 16 imagens `elas-caso*.webp` em torno de 47-94KB
- Redimensionar para 800px de lado maior → economia ~30-40%

### Favicon
- `favicon.ico` 256x256 / **20KB** — exagerado. 32x32 ou 48x48 resolveria em ~2KB.

### Vídeo (não é imagem, mas pesa)
- `public/videos/apresentacao.mp4` = **13MB** — só carrega quando scroll chega lá, então não afeta LCP, mas vale comprimir num próximo passo.

---

## Plano de execução (ordem de impacto)

### 1. Hero da /avaliacao — usar versão mobile + preload (maior ganho de LCP)
- Em `src/components/HeroSectionAvaliacao.tsx`: trocar `<img>` por `<picture>` com `<source media="(max-width: 768px)" srcSet={heroMobile}>` apontando para `dra-beatriz-hero-home-mobile.webp`
- Em `src/pages/Avaliacao.tsx`: adicionar `<link rel="preload" as="image" href={heroImage}>` (e versão mobile via media query) no `<head>` usando React, garantindo que o LCP comece a baixar antes do JS executar

### 2. Converter testimonials PNG/JPEG → WebP
- Reprocessar os 10 arquivos em `src/assets/testimonials/` para `.webp` qualidade 80, redimensionando para no máx. 900px no lado maior
- Atualizar imports no componente que usa (provavelmente `ResultsSection.tsx`)
- Economia esperada: ~400KB

### 3. Redimensionar imagens de cases para 800px
- Reprocessar `elas-caso*.webp`, `boca-caso*.webp`, `nariz-caso*.webp`, `papada-caso*.webp`, `rosto50-caso*.webp`, `bigode-caso*.webp`, `masculino-caso*.webp`, `perfil-caso*.webp`, `olheira-caso*.webp`, `fullface-caso*.webp` para máx. 800px de lado maior, qualidade 78
- `instagram-profile.webp`, `treatments-banner.webp`, `espelho-dor.webp` → 800px máx
- Economia esperada: ~500KB no total da página

### 4. Adicionar `loading="lazy"` + `decoding="async"` em imagens abaixo da dobra
- Garantir que todas as imagens de carrosséis e depoimentos tenham `loading="lazy"` (algumas já têm, vou auditar)

### 5. Reduzir favicon
- Substituir `public/favicon.ico` 256x256 por versão 48x48 (~2KB)

### 6. Remover assets duplicados não usados
- `dra-beatriz-hero-v3.webp` e `dra-beatriz-hero-new.webp` — verificar se ainda são referenciados; se não, remover

---

## Detalhes técnicos

- Conversão usando `cwebp -q 80 -resize 800 0` (mantém aspect ratio quando uma dimensão é 0)
- Para PNGs com transparência (`depoimento-02.png`, `depoimento-05.png`), usar `cwebp -q 85` mantendo alpha
- Os imports continuam funcionando: o Vite hasheia os novos arquivos automaticamente no build
- O `<picture>` com `<source media="...">` evita download duplo: o navegador escolhe **antes** de baixar

---

## Impacto esperado

- **Mobile (seu caso)**: hero baixa 23KB em vez de 52KB (-55%)
- **Total da página /avaliacao**: redução estimada de ~900KB-1.2MB
- **LCP**: deve cair de 4.2s para ~2.5-3s no PageSpeed mobile
- **Score PageSpeed**: ganho esperado de 10-20 pontos

Posso aplicar agora?