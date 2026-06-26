# ImportaFácil — Marketplace multi-vendedor para Vercel

Site estilo Shopee/marketplace, com vitrine de produtos importados, painel do vendedor e painel do admin.

## O que tem

- Loja principal responsiva
- Busca e filtro por categoria
- Login demo
- Vários vendedores na plataforma
- Vendedor só adiciona, edita, pausa e exclui produtos dele
- Admin adiciona, edita, pausa e exclui produtos de qualquer vendedor
- Admin cadastra, edita, pausa e exclui vendedores
- Painel de métricas da demo
- Arquivo `vercel.json` pronto para deploy estático

## Contas demo

Admin:

```txt
admin@importafacil.com
admin123
```

Vendedor 1:

```txt
vendedor@importafacil.com
vend123
```

Vendedor 2:

```txt
style@importafacil.com
vend123
```

## Como abrir sem instalar nada

Abra o arquivo `index.html` no navegador.

## Como colocar no GitHub + Vercel

1. Extraia este ZIP.
2. Crie um repositório no GitHub.
3. Envie todos os arquivos para o repositório.
4. Na Vercel, clique em **Add New > Project**.
5. Importe seu repositório do GitHub.
6. Em **Framework Preset**, escolha **Other**.
7. Se aparecer Build Command, deixe vazio.
8. Clique em **Deploy**.

## Aviso importante

Esta versão é uma demo estática feita para abrir fácil no Vercel. Os produtos e vendedores são salvos no `localStorage`, ou seja, ficam salvos no navegador de quem está usando.

Para uma plataforma real, onde vários vendedores entram de computadores diferentes e todo mundo vê as mesmas alterações, será necessário ligar um banco de dados, autenticação real e um backend. Sugestões para uma próxima versão:

- Supabase ou Firebase para banco e login
- Upload real de imagens
- Checkout e pedidos
- Sistema de aprovação de vendedores
- Área de cliente
- Página individual do produto
- Carrinho real
- Painel financeiro

## Estrutura

```txt
index.html
vercel.json
assets/
  css/styles.css
  js/app.js
```
