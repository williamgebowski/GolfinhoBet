# Deploy Guide

## Opções de Deploy

### 1. GitHub Pages (Recomendado)

```bash
# 1. Descomente basePath em next.config.ts
# basePath: `/${repoName}`,

# 2. Build
pnpm build

# 3. Deploy
git subtree push --prefix out origin gh-pages

# 4. Configure GitHub Pages para usar branch gh-pages
```

### 2. Netlify

```bash
# Build command
pnpm build

# Publish directory
out
```

### 3. Vercel

```bash
# Vercel detecta automaticamente Next.js
# Apenas conecte o repositório
```

### 4. Servidor Estático

```bash
# Build
pnpm build

# Servir pasta /out com qualquer servidor HTTP
# Exemplo com Python:
cd out
python -m http.server 8000
```

## Checklist Pré-Deploy

- [ ] `pnpm install` executado
- [ ] `pnpm generate-icons` executado (gera ícones PWA)
- [ ] `pnpm build` sem erros
- [ ] Testar build local: `cd out && python -m http.server`
- [ ] Verificar que todas as rotas funcionam
- [ ] Testar jogos Crash e Slots
- [ ] Verificar Provably Fair calculator
- [ ] Confirmar que saldo demo persiste no localStorage

## Lighthouse Score Target

- Performance: 90+
- Accessibility: 90+
- Best Practices: 90+
- SEO: 90+
- PWA: Installable

## Troubleshooting

### Erro 404 em rotas

- Verificar se `404.html` existe em `/public`
- Confirmar `trailingSlash: true` em `next.config.ts`

### Imagens não carregam

- Confirmar `images: { unoptimized: true }` em `next.config.ts`

### PWA não instala

- Verificar se ícones foram gerados (`pnpm generate-icons`)
- Confirmar que `manifest.webmanifest` está acessível
- Testar em HTTPS (GitHub Pages usa HTTPS automaticamente)

### basePath incorreto

- Para GitHub Pages: `basePath: "/GolfinhoBet"`
- Para domínio raiz: comentar linha `basePath`
