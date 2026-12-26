# Barbearia do Becco

Landing page da Barbearia do Becco (Juiz de Fora - MG), publicada em https://igor.lucicraft.com.br.

## Rodar localmente

```bash
npm install
npm run dev
```

## Editar conteúdo

Preços, serviços, horários, avaliações e contato ficam em `src/data.js`.

## Publicação

Cada push na branch `main` gera o build com Vite e publica no GitHub Pages
(`.github/workflows/deploy.yml`). O domínio vem de `public/CNAME`.
