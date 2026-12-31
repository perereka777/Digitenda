# DIGITENDA — Curadoria prática

Site em React 19 + TypeScript + Vite 7 + Tailwind CSS v4 com **14 ofertas reais do Mercado Livre** (nome, foto, preço, parcelamento, descrição e ficha técnica conferidos no anúncio de origem), com redirecionamento preservando a atribuição de afiliado. A camada de comércio em `src/config/commerce.ts` também suporta itens com checkout Cartpanda, ativando os textos e cupons correspondentes apenas se houver algum item `cartpanda_checkout`.

Já vem configurado para publicar na **Vercel** (`vercel.json`) e também **de graça no GitHub Pages** automaticamente (GitHub Actions).

---

## 0. Publicar na Vercel (a partir deste `.zip`)

A Vercel não importa arquivo `.zip` fechado: extraia o pacote e suba o conteúdo de dentro dele.

**Opção A — pelo navegador (recomendada):**
1. Extraia `digitenda-site.zip` para uma pasta (ex.: `C:\digitenda`).
2. Crie um repositório no GitHub e envie **o conteúdo da pasta extraída** (`package.json`, `package-lock.json`, `index.html`, `vite.config.ts`, `vercel.json`, `src`, `public`, etc.).
3. Em [vercel.com](https://vercel.com) → **Add New → Project** → **Import** esse repositório. A Vercel detecta `Vite`, usa `npm run build` e `dist` (definidos em `vercel.json`) e publica sozinha.
4. Para usar `digitenda.com.br`: **Project → Settings → Domains → Add**, configure os registros DNS indicados pela Vercel e ative HTTPS.

**Opção B — pelo terminal (sem GitHub):**
```bash
# Extraia o zip em C:\digitenda e entre na pasta
cd C:\digitenda
npm ci
npx vercel --prod
```
O `vercel.json` já inclui o rewrite `/(.*) -> /index.html` para as rotas SPA (`/produto/...`, `/catalogo`, etc.).

---

## 1. Colocar no ar pelo GitHub (sem instalar nada no PC — só pelo navegador)

**Importante:** o GitHub **não** descompacta `.zip` quando você arrasta o arquivo para dentro de um repositório — ele salvaria um arquivo `.zip` fechado e o site não abriria. Por isso, **extraia o `.zip` antes** e suba o conteúdo de dentro dele.

### Passo a passo

1. **Extraia o pacote**: botão direito no `digitenda-site.zip` → **Extrair tudo...** → escolha uma pasta (ex.: `C:\digitenda`) → **Extrair**.
2. **Crie um repositório vazio no GitHub**:
   - Entre em [github.com](https://github.com) logado.
   - Canto superior direito: **`+` → New repository**.
   - Repository name: `digitenda` (pode ser outro nome; o endereço seguirá esse nome).
   - Deixe em **Public** (necessário para GitHub Pages grátis em conta Free).
   - **Não** marque "Add a README" nem `.gitignore` nem licença (já existem no projeto).
   - Clique em **Create repository**.
3. **Suba os arquivos extraídos**:
   - Na página do repositório recém-criado, clique no link **uploading an existing file** (ou vá em **Add file → Upload files**).
   - Abra a pasta onde extraiu o zip e **selecione tudo o que está DENTRO dela** (`Ctrl+A`): `package.json`, `package-lock.json`, `index.html`, `vite.config.ts`, `tsconfig...`, `README.md`, `.gitignore`, `.env.example`, e as pastas `src`, `public`, `.github`.
   - Arraste tudo para a área de upload do GitHub e aguarde terminar de carregar.
   - **Confira se `.github` está na lista de arquivos enviados.** É a pasta `.github/workflows/deploy.yml` que publica o site sozinha.
     - Se por algum motivo o Windows não enviar a pasta `.github`: depois do commit, clique em **Add file → Create new file**, digite no campo de nome `.github/workflows/deploy.yml` (ele cria a pasta `.github/workflows/` sozinho), cole o conteúdo do arquivo `deploy.yml` que está na sua pasta extraída e clique em **Commit changes...**.
4. **Salve o commit**: clique no botão verde **Commit changes...** → **Commit changes**.
5. **Ative o GitHub Pages com Actions**:
   - Vá em **Settings** (menu superior do repositório) → no menu lateral esquerdo clique em **Pages**.
   - Em **Build and deployment**, no campo **Source**, selecione **GitHub Actions** (se já estiver selecionado, não precisa mexer).
6. **Veja o site no ar**:
   - Abra a aba **Actions** do repositório e procure o workflow **Publicar site no GitHub Pages**.
   - A cada `push` em `main` ele roda sozinho (leva cerca de 1 a 3 min). Se o primeiro envio por upload ainda não tiver disparado, clique em **Publicar site no GitHub Pages** na lateral esquerda → botão **Run workflow** → **Run workflow**.
   - Quando ficar verde (✔), o endereço do seu site aparece em **Settings → Pages** e também nos detalhes da execução do workflow:
     `https://SEU-USUARIO.github.io/digitenda/` (troque `digitenda` pelo nome que você deu ao repositório).
   - O endereço fica no ar 24h **com o seu PC desligado**. Para atualizar o site, basta enviar os arquivos alterados no repositório (ou dar `git push`).

---

## 2. Alternativa: subir com Git pelo terminal (mais rápido para atualizar)

Com o [Git instalado](https://git-scm.com/download/win), no PowerShell:

```bash
# Extraia o zip em C:\digitenda e entre na pasta
cd C:\digitenda
git init
git add .
git commit -m "Site Digitenda pronto"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/SEU-REPOSITORIO.git
git push -u origin main
```

Depois repita apenas os passos **5 e 6** acima (Settings → Pages → Source: GitHub Actions). Para próximas alterações: edite os arquivos e rode `git add .`, `git commit -m "minha alteração"` e `git push`.

---

## 3. Usar domínio próprio (ex.: digitenda.com.br) — opcional

1. Crie o arquivo `public/CNAME` contendo **somente**:
   ```
   digitenda.com.br
   ```
2. Faça o push para o GitHub. O workflow detecta o `public/CNAME` automaticamente e compila com caminho base `/` (raiz).
3. No painel do seu provedor de domínio, aponte o DNS para o GitHub Pages:
   - Registros `A` para `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - Registro `CNAME` para `www`: `SEU-USUARIO.github.io`
4. Em **Settings → Pages → Custom domain**, digite `digitenda.com.br`, salve e marque **Enforce HTTPS** (o certificado SSL é emitido grátis pelo GitHub em alguns minutos).

---

## 4. Rodar na sua máquina (desenvolvimento local)

```bash
npm install
npm run dev       # desenvolvimento em http://localhost:5173
npm run build     # tsc -b && vite build -> gera a pasta dist/
npm run preview   # serve o build de produção em http://localhost:4173
```

Também funciona importando o repositório direto na **Vercel** (`vercel.json` já incluso) ou **Netlify / Cloudflare Pages** (`npm run build`, saída `dist`, `public/_redirects` já incluso) — nesses casos não precisa do GitHub Pages.

---

## 5. Onde ajustar ofertas e dados do negócio

- **Produtos, preços e imagens**: `src/data/products.ts` (fotos reais em `public/images/products/`, 3 por produto). Preços e descrições refletem os anúncios consultados; o marketplace altera condições, então releia os links antes de campanhas.
- **Links e atribuição**: `src/config/commerce.ts`, em `productCommerceMap` (chaveado pelo `product.id`). Cada um dos 14 itens usa `fulfillmentType: "partner_marketplace"` com `partnerUrl` no formato `https://meli.la/<token>` (preserva `ref`/`matt_tool`) e anexa UTMs em `buildProductActionUrl`. Para adicionar itens próprios com checkout Cartpanda, use `fulfillmentType: "cartpanda_checkout"` e preencha `checkoutUrl` — os blocos de cupom e checkout Cartpanda são ligados automaticamente.
- **Cupons**: `commerceConfig.coupons` em `src/config/commerce.ts` (`DIGITENDA10` 10% mín. R$ 99; `VIP15` 15% mín. R$ 249), aplicáveis somente quando houver itens `cartpanda_checkout`.
- **Contatos, e-mail, telefone e razão social**: `src/config/site.ts`. Hoje estão marcados como *placeholder editável* — preencha os dados reais. Todos os textos legais/institucionais levam aviso de **texto-base para revisão jurídica**.
- **Avaliações da Home**: enquanto os cards estiverem marcados como exemplo ilustrativo, o site informa isso explicitamente (sem selo falso de "Compra verificada").

## Variáveis de ambiente (`.env.local`, opcional — copie de `.env.example`)

- `VITE_CHECKOUT_BASE_URL`: base para links de checkout relativos (padrão `https://pedido.cartpanda.com`).
- `VITE_BRAND_LOGO_URL`: URL de logo personalizado (vazio usa o "D" geométrico em SVG).
- `VITE_CATALOG_API_URL`: endpoint JSON externo para o catálogo (vazio usa `src/data/products.ts`).
- `VITE_NEWSLETTER_ENDPOINT`: endpoint POST para a Lista VIP (vazio grava localmente e informa pré-lançamento com transparência).
- `VITE_BASE_PATH`: base do build (`/` por padrão; o GitHub Actions preenche automaticamente para GitHub Pages).
