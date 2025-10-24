# 🚀 Quick Start - GolfinhoBet

## Instalação Rápida

```bash
# 1. Instalar dependências
pnpm install

# 2. Gerar ícones PWA
pnpm generate-icons

# 3. Iniciar desenvolvimento
pnpm dev
```

Abra http://localhost:3000

## Build para Produção

```bash
# Build estático
pnpm build

# Testar build local
cd out
python -m http.server 8000
```

## Estrutura de Arquivos Criados

✅ **Configuração** (8 arquivos)
- `package.json` - Dependências e scripts
- `next.config.ts` - Config Next.js (SSG)
- `tailwind.config.ts` - Config Tailwind
- `tsconfig.json` - Config TypeScript
- `postcss.config.js` - PostCSS
- `.eslintrc.json` - ESLint
- `.prettierrc` - Prettier
- `.gitignore` - Git ignore

✅ **PWA & Public** (6 arquivos)
- `public/manifest.webmanifest` - PWA manifest
- `public/sw.js` - Service Worker
- `public/404.html` - SPA redirect
- `public/.nojekyll` - GitHub Pages
- `public/robots.txt` - SEO
- `public/icon-placeholder.svg` - Template ícone

✅ **Componentes** (8 arquivos)
- `src/components/Button.tsx`
- `src/components/Card.tsx`
- `src/components/Badge.tsx`
- `src/components/Container.tsx`
- `src/components/Navbar.tsx`
- `src/components/Footer.tsx`
- `src/components/CrashGame.tsx`
- `src/components/SlotsGame.tsx`

✅ **Páginas** (6 arquivos)
- `src/pages/_app.tsx` - App wrapper
- `src/pages/_document.tsx` - HTML document
- `src/pages/index.tsx` - Home
- `src/pages/demo.tsx` - Jogos demo
- `src/pages/provably-fair.tsx` - Verificação
- `src/pages/responsible-gambling.tsx` - Jogo responsável

✅ **Lógica de Jogos** (2 arquivos)
- `src/games/crash.ts`
- `src/games/slots3x3.ts`

✅ **Utilitários** (5 arquivos)
- `src/lib/prng.ts` - PRNG
- `src/lib/wallet.ts` - Wallet localStorage
- `src/lib/provably.ts` - SHA-256
- `src/lib/register-sw.ts` - SW registration
- `src/utils/format.ts` - Formatação

✅ **Hooks** (1 arquivo)
- `src/hooks/useWallet.ts`

✅ **Estilos** (1 arquivo)
- `src/styles/globals.css`

✅ **Scripts** (2 arquivos)
- `scripts/generate-icons-simple.js` - Gera PNG
- `scripts/create-placeholder-icons.js` - Placeholder

✅ **Documentação** (5 arquivos)
- `README.md` - Visão geral
- `INSTALL.md` - Instalação detalhada
- `DEPLOY.md` - Guia de deploy
- `PROJECT_SUMMARY.md` - Resumo completo
- `QUICKSTART.md` - Este arquivo

**TOTAL: 49 arquivos criados** ✅

## Comandos Disponíveis

```bash
# Desenvolvimento
pnpm dev              # Inicia dev server (porta 3000)

# Build
pnpm build            # Build para produção
pnpm build:static     # Build + export (mesmo que build)

# Qualidade
pnpm lint             # ESLint
pnpm format           # Prettier

# Ícones
pnpm generate-icons   # Gera PNG com sharp
```

## Testar Funcionalidades

### 1. Wallet Demo
- Saldo inicial: R$ 1.000,00
- Botão "+R$ 100" adiciona fundos
- Botão "Resetar" volta ao inicial
- Persiste no localStorage

### 2. Jogo Crash
- Escolha aposta (R$ 1, 5, 10, 20 ou custom)
- Configure auto-cashout (1.5x, 2x, 3x ou manual)
- Clique "Apostar"
- Veja multiplicador crescer até crash
- Histórico mostra últimos 10 resultados

### 3. Jogo Slots 3x3
- Escolha aposta (R$ 1, 5, 10 ou custom)
- Clique "Girar"
- 3 símbolos iguais = prêmio
- Tabela de prêmios abaixo do jogo

### 4. Provably Fair
- Digite server seed, client seed, nonce
- Clique "Calcular Resultado"
- Veja hash SHA-256 e resultado [0,1)

### 5. PWA
- Após `pnpm generate-icons`
- Abra em HTTPS (ou localhost)
- Menu navegador → "Instalar app"

## Erros Conhecidos (Normais)

Antes de `pnpm install`, você verá erros de lint:
- ❌ `Cannot find module 'react'`
- ❌ `Cannot find module 'next'`
- ❌ `JSX element implicitly has type 'any'`

**Estes erros são NORMAIS e desaparecem após instalação!**

## Deploy GitHub Pages

```bash
# 1. Descomente em next.config.ts:
# basePath: `/${repoName}`,

# 2. Build
pnpm build

# 3. Deploy
git subtree push --prefix out origin gh-pages

# 4. Configure repo settings → Pages → branch gh-pages
```

## Lighthouse Score Esperado

Após build e deploy:
- ⚡ Performance: 90+
- ♿ Accessibility: 90+
- 🎯 Best Practices: 90+
- 🔍 SEO: 90+
- 📱 PWA: Installable

## Suporte

Problemas? Veja:
1. `INSTALL.md` - Instalação detalhada
2. `DEPLOY.md` - Deploy troubleshooting
3. `PROJECT_SUMMARY.md` - Visão completa

## Stack Tecnológica

- Next.js 14.2.5 (Pages Router)
- React 18.3.1
- TypeScript 5.4.5
- TailwindCSS 3.4.10
- clsx 2.1.0
- sharp 0.33.0 (ícones)

**100% client-side, sem backend necessário!**
