# Instalação e Deploy - GolfinhoBet

## Pré-requisitos

- Node.js 20+
- pnpm 9.0.0

## Instalação

```bash
# Instalar dependências
pnpm install

# Gerar ícones PWA (requer sharp)
pnpm generate-icons
```

## Desenvolvimento

```bash
# Iniciar servidor de desenvolvimento
pnpm dev

# Abrir http://localhost:3000
```

## Build Estático

```bash
# Gerar build estático para deploy
pnpm build

# Arquivos gerados em /out
```

## Deploy no GitHub Pages

1. Descomente a linha `basePath` em `next.config.ts`:
   ```ts
   basePath: `/${repoName}`,
   ```

2. Execute o build:
   ```bash
   pnpm build
   ```

3. Faça push da pasta `out` para a branch `gh-pages`:
   ```bash
   git subtree push --prefix out origin gh-pages
   ```

4. Configure GitHub Pages para usar a branch `gh-pages`

## Estrutura

```
/public          # Arquivos estáticos
  /manifest.webmanifest
  /icon-*.png
  /404.html
  /.nojekyll
/src
  /components    # Componentes React
  /games         # Lógica dos jogos
  /lib           # Utilitários
  /pages         # Páginas Next.js
  /styles        # CSS global
  /utils         # Helpers
```

## Tecnologias

- Next.js 14 (Pages Router)
- TypeScript
- TailwindCSS
- PWA (manifest + service worker)
- Client-side only (SSG)

## Notas

- Todos os erros de lint relacionados a módulos não encontrados são normais antes de `pnpm install`
- Os ícones PWA devem ser gerados com `pnpm generate-icons` após a instalação
- O projeto é 100% client-side, sem backend necessário
