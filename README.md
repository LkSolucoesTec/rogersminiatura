# Roger's Miniaturas — Creative Refinement V2.0

Projeto React + TypeScript + Vite + Tailwind + GSAP. A composição e animações originais foram preservadas. Não há backend, login ou checkout.

## Executar no VS Code
Use Node.js 22.12+ (preferencialmente Node 22 LTS). Abra a pasta extraída no VS Code e execute no terminal:

```bash
npm ci
npm run dev
```
Abra o endereço indicado no terminal. Para verificar tipos e gerar a versão de publicação:

```bash
npm run typecheck
npm run build
npm run preview
```
Publique a pasta `dist` gerada pelo build. O roteamento hash e a base relativa permitem hospedagem estática em subpastas. Não abra o index.html fonte diretamente.

## Configuração e assets
- `src/config/site.ts`: contatos e URLs oficiais. Ainda vazios.
- `src/data/catalog.json`: catálogo demonstrativo. Preços removidos e disponibilidade não confirmada. Para cada produto real, preencha os dados e marque `demo: false`.
- `src/assets/photos/`: fotos JPG, JPEG, PNG, WebP ou AVIF. No campo `images` do produto, liste os nomes sem extensão, por exemplo `["mustang-frente", "mustang-lateral"]`. A primeira imagem será a capa.
- `src/assets/hero/`: adicione imagens horizontais transparentes com nome igual ao slug do produto (ex.: `ford-mustang-shelby-gt500.webp`). O SVG original é usado enquanto não existir arquivo correspondente. Mantenha os cinco slugs da hero associados a produtos existentes.
- `src/assets/brand/logo.png`: logo oficial fornecido, sem alteração de composição; mantém o fundo original.
- `public/favicon.png`: favicon derivado do logo.

## Validação e pendências
O código foi revisado estaticamente. A instalação de dependências não pôde ser concluída neste ambiente (pacotes ausentes no cache e acesso ao registro não disponível durante a tentativa). Build, typecheck completo e testes no navegador precisam ser executados localmente. Nenhuma alegação de funcionamento integral ou performance medida é feita. Antes de publicar, testar navegação, filtros, hero, mobile, galeria e links comerciais com dados reais. As fotos originais e os SVGs são provisórios; verificar direitos de uso antes de publicar. A ordenação por preço e o filtro de disponíveis só terão resultados úteis após cadastro real.

## V4.0 — Client Preview

Banner fornecido em `src/assets/photos/banner-final.jpg`; blog estático em `src/data/articles.ts`, com quatro artigos e navegação por hash. Nenhum backend necessário.

### GitHub Pages
Crie um repositório, envie os arquivos incluindo `.github/workflows/pages.yml` e configure Settings > Pages > Source > GitHub Actions. O workflow instala dependências e publica `dist` após build bem-sucedido. A base relativa e o roteador hash permitem uso em subpastas.

Antes de enviar ao cliente: `npm ci`, `npm run typecheck`, `npm run build`, `npm run preview`. Teste hero, escalas, filtros, páginas, blog e mobile. O ambiente de preparação não possuía dependências em cache; build e testes de navegador não foram realizados aqui.

A prévia contém meta robots noindex,nofollow (não é controle de acesso). Remova na publicação oficial após confirmar dados, direitos de imagens e produtos. Preencha `src/config/site.ts` e `src/data/catalog.json`. Fotos editoriais e produtos são ilustrativos; não representam estoque confirmado. Revise os emblemas e textos institucionais com o proprietário.
