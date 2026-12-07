# Personal-Breno-Site

Landing page de apresentação do personal trainer Breno Amorim Batista ("link na bio" do Instagram).
Astro + Tailwind CSS 4, site estático, hospedado no Cloudflare Pages. Especificação completa em `instrucoes.md`.

## Rodar

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # gera dist/
npm run check     # checagem de tipos
```

## Editar conteúdo (sem mexer em código)

Todo o conteúdo fica em `src/content/`:

| Arquivo | O quê |
|---|---|
| `site.json` | nome, CREF, WhatsApp, redes, textos do hero, especialidades, cores, logo |
| `sobre.md` | texto do "Sobre mim" |
| `formacao.json` | graduação, pós, cursos |
| `locais.json` | academias (marcadores) e regiões a domicílio (círculos no mapa) |
| `horarios.json` | grade semanal: `"livre"` ou `"ocupado"`; horário ausente = sem atendimento |
| `depoimentos.json` | só aparece quem tem `"autorizado": true`; sem nenhum, a seção some |
| `evolucao.json` | linha do tempo; lista vazia esconde a seção |
| `youtube.json` | IDs de vídeo (11 caracteres); sem IDs válidos, a seção some |

Valores com `___` são placeholders ainda não preenchidos.

### Fotos

**Diferente do `instrucoes.md`:** as fotos ficam em `src/assets/` (não em `public/images/`), para o Astro
otimizar no build (AVIF/WebP, vários tamanhos). Nos JSON, use o caminho relativo a `src/assets/`,
ex.: `"breno/hero.jpg"`. Se o arquivo não existir, o build falha com uma mensagem dizendo qual.

- `src/assets/breno/`: fotos do Breno (`hero.jpg` e `treino.jpg` atuais são placeholders cinza)
- `src/assets/depoimentos/`: fotos de alunos, só com autorização
- `src/assets/evolucao/`: fotos da evolução pessoal
- Logo: salvar em `src/assets/breno/logo.png` e adicionar `"logo": "breno/logo.png"` no `site.json`
- `public/og.jpg`: imagem de prévia (1200×630) ao compartilhar o link, também placeholder

### Cor

`cores.primaria` no `site.json` muda botões, horários livres e o mapa. A cor do texto dos botões
(preto ou branco) é calculada sozinha para manter contraste AA.

## Deploy (Cloudflare Pages)

1. Abrir https://dash.cloudflare.com/?to=/:account/pages/new (o botão "Criar aplicativo" puxa pra Workers) → conectar o repositório do GitHub
2. Projeto: `personal-breno-site` → `personal-breno-site.pages.dev` (já criado)
3. Framework preset: Astro · Build command: `npm run build` · Output: `dist`
4. Node: o arquivo `.node-version` (24) já fixa a versão; Astro 7 exige Node ≥ 22
5. Cada push na `main` faz deploy automático

Domínio próprio depois: Pages → Custom domains. Se a URL mudar, atualizar `site` em `astro.config.mjs` e `public/robots.txt`.
