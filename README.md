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

Firebase Hosting, site `igor-lucicraft` no projeto `lucicraft-site`
(https://igor-lucicraft.web.app, domínio igor.lucicraft.com.br).

```bash
npm run build
npx firebase-tools deploy --only hosting:igor-lucicraft
```

DNS na Cloudflare (somente DNS): CNAME `igor` → `igor-lucicraft.web.app`, proxy desligado.
