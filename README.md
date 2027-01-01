# Império Achados — imperioachados.shop

Vitrine de afiliado estilo marketplace (correção do usuário em 01/01/2027):
todo artigo é um produto. Linguagem 100% de loja para o cliente — nada de
projeto, guia ou bastidor. Marca: **Império Achados** (o domínio é o nome).

## Estrutura

- `/` — home marketplace: busca, banner carrossel das melhores ofertas, chips
  de categoria/loja com filtro, grade de produtos e seções por categoria.
- `/ofertas/` — todas as ofertas, com busca (`?q=`) e filtros.
- `/produto/<slug>/` — página própria de cada produto: foto grande, preço e
  desconto, descrição de venda honesta, prós, para quem serve, FAQ, produtos
  relacionados e botão direto pelo link de afiliado real (`#publi`,
  `rel="sponsored nofollow noopener"`). Schema Product/Offer + FAQPage +
  BreadcrumbList.
- `/categoria/<slug>/` — Moda, Beleza, Casa, Eletrônicos, Saúde, Fitness,
  Pet, Bebê, Esporte, Ferramentas.
- `/plataforma/<slug>/` — Shopee e Mercado Livre com produtos; Amazon,
  Hotmart, Eduzz, Cakto e Monetizze "em breve" (noindex, fora do sitemap)
  até existir link de afiliado real — nunca inventar produto/preço/foto/link.

## Produtos

Extraídos dos cards reais de `~/workspace/imperio-vitrine-vercel/index.html`
(nome, preço, desconto, foto oficial em `img/`, categoria, loja e link de
afiliado real). Em 01/01/2027: 43 produtos (37 Shopee, 6 Mercado Livre).
Produto novo garimpado entra na vitrine e, ao regerar, ganha página própria.

## SEO

BASE já é o domínio final `https://imperioachados.shop` (canonical, OG,
schema Organization "Império Achados", sitemap com todas as URLs indexáveis,
robots liberando Google/Bing e robôs de IA declarados, favicon, imagem de
compartilhamento, HTML completo no servidor, title/description por produto).

## Gerar e publicar

```bash
python3 .src/gerar_blog.py   # regenera tudo + auditoria (links, schema, termos)
```

Publicação (via navegador, caminho sem arrastar): atualizar o repositório
`tradingpattern/blog-do-imperio` com `imperio-blog.zip` (workflow descompacta,
deploy automático na Vercel), **sem remover** os arquivos de verificação do
Google (`google*.html`) e do Bing (`BingSiteAuth.xml`) que vivem no
repositório. Depois: ligar o domínio `imperioachados.shop` no projeto Vercel
(apex + www), cadastrar a propriedade do domínio no Search Console + Bing e
enviar o sitemap; manter o endereço `.vercel.app` redirecionando para o domínio.
