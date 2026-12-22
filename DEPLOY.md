# Como publicar o PLEASE, REGISTER! online (Grátis)

O projeto já está pronto para publicar tanto na **Vercel** quanto na **Netlify**, com a chave `GROQ_API_KEY` 100% protegida no servidor (nunca exposta no navegador).

## Opção A — Publicar na Vercel (Recomendado)
1. Suba esta pasta para um repositório no GitHub (ou rode `npx vercel` nesta pasta pelo terminal).
2. No painel da [Vercel](https://vercel.com), importe o projeto (Framework Preset: **Other** / sem comando de build).
3. Em **Settings → Environment Variables**, adicione:
   - **Name**: `GROQ_API_KEY`
   - **Value**: sua chave da Groq (dica: pode criar uma chave separada em console.groq.com para não dividir cota com o HiWaifu).
4. Clique em **Deploy** — seu link público (`https://please-register.vercel.app`) ficará no ar com a IA da Groq ativa!

## Opção B — Publicar na Netlify
1. Suba esta pasta para o GitHub (ou rode `npx netlify-cli deploy --prod` nesta pasta).
2. No painel da [Netlify](https://app.netlify.com), importe o projeto — o arquivo `netlify.toml` já configura as funções automaticamente.
3. Em **Site configuration → Environment variables**, adicione `GROQ_API_KEY`.
4. Faça o deploy e compartilhe o link!
