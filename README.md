# Golfinho Bet (Demo)

Plataforma de jogos demo client-side com Next.js 14, TypeScript e TailwindCSS.

## Stack

- Next.js 14 (Pages Router, TypeScript)
- TailwindCSS + PostCSS + Autoprefixer
- PWA (manifest + ícones)
- SSG com `next export`

## Instalação

```bash
pnpm install
```

## Desenvolvimento

```bash
pnpm dev
```

## Build Estático

```bash
pnpm build:static
```

Gera pasta `/out` pronta para deploy.

## Publicar no GitHub Pages

1. Descomente `basePath` em `next.config.ts`
2. Rode `pnpm build:static`
3. Faça push da pasta `out` para branch `gh-pages`

## Jogos

- **Crash**: Aposta com multiplicador crescente
- **Slots 3x3**: Símbolos com prêmios

## Provably Fair

Sistema demo de verificação com SHA-256.

## Aviso

**DEMO — Sem valor monetário. Apenas para fins educacionais.**
# GolfinhoBet
