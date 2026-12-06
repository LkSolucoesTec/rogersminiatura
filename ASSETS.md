# Roger's Miniaturas — Guia de conteúdo e assets

## Onde editar
| O quê | Arquivo |
|---|---|
| WhatsApp, Instagram, Mercado Livre, contatos, texto institucional | `src/config/site.ts` |
| Catálogo (produtos, preços, disponibilidade, links do Mercado Livre) | `src/data/catalog.json` |
| Modelos da hero (Garage Selector) | `src/data/hero.ts` (slug de produto + nome monumental + cores da luz) |
| Logotipo oficial | coloque `logo.png` (ou .webp/.svg/.jpg) em `src/assets/brand/` — é usado automaticamente no lugar da recriação vetorial |
| Fotografias | `src/assets/photos/*.jpg` (nome do arquivo = chave `photo` do produto) |

## Assets utilizados (todos DEMONSTRATIVOS)
- Fotografias: Pexels (licença gratuita, uso comercial permitido), otimizadas para ~1100 px. Créditos: Mike Bird (97353, 102977, 102984), Pixabay (35964), Haseeb Modi (39382339), Kin Pastor (760979), konat umut budak (35827687), Diana (5446139), Büşra Ilıca (16060759), I'm Zion (30109293, 29423947), camila tapia (31779444), GURYAN (19945146), Troy Guo (15255716), I'm Zion (33407442), Fatih Güney (18070140).
- Miniaturas da hero, cards e régua de escalas: ilustração vetorial em SVG (`src/components/CarArt.tsx`), vista superior, fundo transparente. Substituir por PNG/WebP sem fundo quando houver fotos reais.
- Logotipo: recriação vetorial (`src/components/Logo.tsx`) — **o arquivo oficial não pôde ser embutido**; adicione-o em `src/assets/brand/`.
- Logotipos de montadoras: não incluídos (sem assets autorizados). A galeria usa monogramas tipográficos neutros.

## Dados reais pendentes
1. Número oficial do WhatsApp (formato `5511999999999`) e texto padrão.
2. URL da loja no Mercado Livre e link de anúncio de cada produto (`mercadoLivreUrl`).
3. Instagram (URL e @).
4. E-mail, cidade/UF e horário de atendimento.
5. Catálogo real: nomes, fabricantes, escalas, cores, preços, disponibilidade, material, embalagem e fotos.
6. História institucional real da marca (texto atual é provisório).
7. Fotos de coleções, vídeos e conteúdo de Instagram para a seção "Universo do colecionador".
8. Logotipo oficial em alta resolução (PNG/SVG).

Enquanto os dados estiverem vazios, botões exibem um aviso "em configuração" (e, no WhatsApp, permitem copiar a mensagem pronta) em vez de links quebrados.

## Atualização V2.0 (prevalece sobre as instruções anteriores)
Logo oficial já incluído em `src/assets/brand/logo.png`, favicon em `public/favicon.png`. Fotos reais podem ser associadas via `images` no JSON; imagens da hero por slug em `src/assets/hero/`. Extensões e instruções no README. Preços e disponibilidade demonstrativos foram neutralizados. Não foram produzidos novos assets fotográficos nesta etapa.

## V3 — demonstração visual
Cinco imagens de hero geradas por IA e recortadas com transparência. Oito emblemas ilustrativos e imagens de categorias/produtos recortados do mockup gerado por IA; não são arquivos oficiais nem fotos do estoque. Substituir por imagens autorizadas antes da publicação comercial. Os demais produtos usam imagens ilustrativas de categoria. Universo do colecionador reutiliza a galeria existente com três textos editoriais adicionais.
