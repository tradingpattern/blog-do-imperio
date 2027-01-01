# Blog do Império — blog de reviews multiplataforma

Reformulado em 01/01/2027 por ordem do usuário: blog de REVIEW de produtos de
Amazon, Mercado Livre, Shopee, Monetizze, Hotmart, Eduzz e Cakto.
Publicado em https://blog-do-imperio.vercel.app (repo `tradingpattern/blog-do-imperio`,
deploy automático na Vercel). Este pacote local é a fonte; publicar = atualizar o repositório.

## Estrutura (29 páginas + 404 premium)
- Home de reviews: destaque por plataforma, últimos reviews, busca, categorias,
  captura "achadinhos da semana" e link para a Vitrine do Império.
- `/plataformas/` + página por plataforma (7): amazon, mercado-livre, shopee,
  monetizze, hotmart, eduzz, cakto — texto de curadoria, critério do Império e reviews da plataforma.
- `/reviews/` + página por review no molde completo (ver abaixo).
- `/categorias/` (10 categorias de produto) e `/artigos/` (6 guias existentes, mantidos).

## Padrão premium (01/01/2027, ordem do usuário)
- Design violeta imperial + dourado com coroa, Fraunces + Inter, hero com selos de
  confiança, cards de plataforma com status (ativa/em preparação), selo de nota nos
  reviews, bloco "Como o Império avalia cada produto", caixa do autor, rodapé em
  colunas (plataformas/categorias/transparência) e animação suave no scroll com
  `prefers-reduced-motion` (sem JS o conteúdo já nasce visível).
- CSS/JS nascem do gerador (constantes `CSS`/`JS` em `.src/gerar_blog.py`): editar lá
  e rodar o gerador atualiza `assets/style.css` e `assets/busca.js`.
- Acessibilidade: skip link, foco visível dourado, labels nos formulários, toque
  mínimo ~44px, contraste conferido (todos os pares principais acima de 6:1).
- Performance: imagens otimizadas (reviews recomprimidos), `width`/`height` em toda
  imagem (sem CLS), lazy nos cards, `fetchpriority=high` na capa, fontes com
  `display=swap` e preconnect.
- SEO/AEO/GEO: title/description por página, canonical + hreflang, OG/Twitter com
  dimensões e alt, schema Organization/WebSite (com SearchAction `?q=`) em toda
  página + Blog/CollectionPage/Article/Review (com prós/contras)/Product/Offer/
  FAQPage/BreadcrumbList/ItemList, sitemap com prioridade, frequência e imagens,
  robots com robôs de IA declarados, favicon, manifest e 404 premium `noindex`.

## Molde de review (gerador `.src/gerar_blog.py`, lista `REVIEWS`)
Copie um item de `REVIEWS` e troque os campos. A página nasce com: foto oficial/ilustrativa,
veredito rápido com nota editorial do Império, CTA direto para a plataforma (topo e fim),
prós/contras, para quem serve/não serve, corpo, tabela de especificações/preço, FAQ com
resposta na primeira frase, captura de e-mail, outros reviews e schema
Review + Product/Offer + FAQPage + BreadcrumbList. CTA sempre com `#publi` visível e
`rel="sponsored nofollow noopener"`, nova aba, direto para a plataforma (sem passar pela vitrine).

## Regras por plataforma (inegociáveis)
- Só link de afiliado REAL do usuário. Nunca inventar produto, preço, foto, link ou depoimento.
- Shopee (s.shopee.com.br) e Mercado Livre (meli.la): ativas, links reais já em uso na vitrine.
- Amazon: conta de afiliado estava bloqueada — só entra review quando destravar e o link for real dele.
- Monetizze, Hotmart, Eduzz, Cakto: só entram com link real quando a conta de afiliado estiver ativa.
  Produto digital sem promessa de renda/ganho/resultado; descrever conteúdo, garantia e para quem serve.
- Preço sempre com data de conferência e aviso de que pode mudar. Nota é editorial nossa, não avaliação inventada de cliente.
- Plataforma sem review ainda mostra "em preparação" — nunca preencher com produto/link fictício.

## SEO/AEO/GEO
Title/description por página, schema Organization (+ Blog/CollectionPage/Article/Review/FAQPage/
BreadcrumbList), robots liberando Google/Bing e robôs de IA declarados, sitemap com todas as URLs,
favicon, OG/Twitter, HTML completo no servidor, links internos conferidos.
Arquivos de verificação do Google/Bing vivem no repositório — não remover ao atualizar.

## Publicar atualização (sem arrastar)
1. Rodar `python3 .src/gerar_blog.py` e conferir prints/links.
2. Refazer `imperio-blog.zip` (index na raiz, sem prints nem `.src`).
3. Atualizar o repo `tradingpattern/blog-do-imperio` com o zip (workflow descompacta) —
   deploy automático na Vercel; conferir ao vivo home, plataforma e review.
4. Reenviar `sitemap.xml` no Search Console + Bing.

## Pendências
- Captura de e-mail hoje abre e-mail para tradingparttern@gmail.com (sem backend):
  trocar pelo formulário/lista oficial (ex.: E-goi) quando conectar.
- Página do guia ainda sem URL pública: adicionar link nos CTAs quando publicar.
