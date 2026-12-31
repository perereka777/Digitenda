# Slot de Logo Customizado — DIGITENDA

O componente `<Logo />` usa por padrão o ícone geométrico "D" nativo em SVG, acompanhado do wordmark `DIGITENDA`.

Para substituir por um SVG ou imagem própria (upload/manual):

1. **Arquivo local (recomendado):** copie seu arquivo para `public/brand/logo.svg` e defina no `.env`:
   ```env
   VITE_BRAND_LOGO_URL=/brand/logo.svg
   ```
   Ou edite diretamente `brand.logoSvgUrl` em `src/config/site.ts`.

2. **Via código / prop (ex.: preview de upload no painel):** passe `<Logo customSvgUrl={urlDoSvg} />`.
   - Se o seu SVG tiver fundo transparente e usar `currentColor`, a cor herda `tone` (`brand` | `graphite` | `white`).
   - Para versão monocromática automática com SVG externo (`<img>`), `tone="white"` aplica filtro para branco e `tone="graphite"` aplica filtro para grafite; se preferir usar a cor original do seu arquivo, passe `preserveCustomColors={true}`.

O favicon derivado do "D" está em `public/favicon.svg` e `public/favicon-mono.svg`.
