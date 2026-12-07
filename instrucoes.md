Site Breno Personal: especificação
Site institucional de uma página para o Breno, personal trainer. Ele é o "link na bio" do Instagram: quem chega já conhece o Breno pelo Insta e precisa confiar nele e chamar no WhatsApp com o menor atrito possível.
Projeto gratuito, feito também como portfólio do desenvolvedor.

1. Objetivo e público
Objetivo principal: passar credibilidade e converter em conversa no WhatsApp.
Público: pessoas que vieram do Instagram, quase todas pelo celular.
Conversão: clique no botão do WhatsApp, com mensagem pré-preenchida.
Não é loja, nem funil de vendas longo, nem sistema de agendamento.
Respostas do Breno (formulário Tally)
Pergunta
Resposta
Pra que vai ser o site
Passar credibilidade pra quem me acha no Insta
Quer editar sozinho?
Só de vez em quando, prefere mandar as mudanças
Agenda
Só mostrar horários livres
Não pode faltar
Sobre mim / formação / CREF, locais onde atende, botão do WhatsApp
Contato
WhatsApp e direct do Instagram
Onde atende
Academia e na casa do aluno
Estilo
Clean e branco, mais premium
Material pronto
Fotos boas, logo, cores
Autorização dos alunos
Ainda não perguntou
Referências
icarolermen.com.br, aplicacao.dudufit.com.br


2. Stack e hospedagem
Framework: Astro (site estático, zero JS por padrão, ilhas só onde precisa)
Estilo: Tailwind CSS
Mapa: Leaflet com tiles do OpenStreetMap, carregado só quando a seção aparece na tela
Hospedagem: Cloudflare Pages (plano gratuito, permite uso comercial)
URL inicial: breno-personal.pages.dev
Se ele comprar domínio depois (brenopersonal.com.br, R$ 40/ano no Registro.br), basta adicionar em Custom domains no mesmo projeto.
Imagens: otimizadas no build com astro:assets (WebP/AVIF, srcset, lazy loading)
Deploy: push no GitHub gera deploy automático no Pages
Por que não Vercel: o plano Hobby da Vercel é restrito a uso não comercial, e um site que divulga serviço pago é uso comercial.

3. Conteúdo editável sem mexer no código
Todo o conteúdo fica em arquivos de dados, para que atualizar o site seja editar JSON/Markdown e dar push.
src/content/
  site.json          # nome, CREF, WhatsApp, Instagram, YouTube, textos do hero
  sobre.md           # texto do "Sobre mim"
  formacao.json      # formação acadêmica e certificações
  locais.json        # academias (marcadores) e regiões atendidas (áreas no mapa)
  horarios.json      # grade semanal de horários livres
  depoimentos.json   # depoimentos (cada um com flag de autorização)
  evolucao.json      # linha do tempo da evolução pessoal do Breno
  youtube.json       # vídeos em destaque (IDs)
public/images/
  breno/             # fotos dele
  depoimentos/       # fotos de alunos (só com autorização)
  evolucao/          # fotos da evolução pessoal
Exemplos de schema
site.json
{
  "nome": "Breno ___",
  "titulo": "Personal Trainer",
  "cref": "000000-G/UF",
  "whatsapp": "55DDDNUMERO",
  "mensagemWhatsapp": "Oi Breno! Vim pelo site. Meu objetivo é ___ e prefiro treinar ___ (na academia / em casa).",
  "instagram": "https://instagram.com/___",
  "youtube": "https://youtube.com/@___",
  "youtubeChannelId": "UC___",
  "hero": {
    "frase": "Treino individual, do teu jeito, onde for melhor pra ti.",
    "sub": "Personal trainer em ___ · Academia ou na tua casa"
  },
  "cores": { "primaria": "#______", "secundaria": "#______" }
}
locais.json
{
  "academias": [
    { "nome": "Academia X", "endereco": "Rua ___, Bairro", "lat": -00.0000, "lng": -00.0000 }
  ],
  "regioes": [
    { "nome": "Bairro Y e arredores", "lat": -00.0000, "lng": -00.0000, "raioMetros": 2500 }
  ],
  "centroMapa": { "lat": -00.0000, "lng": -00.0000, "zoom": 13 }
}
horarios.json: uma grade simples, fácil de atualizar toda semana.
{
  "atualizadoEm": "2026-12-07",
  "dias": {
    "seg": { "06:00": "livre", "07:00": "ocupado", "18:00": "livre" },
    "ter": { "06:00": "ocupado" }
  }
}
depoimentos.json
[
  {
    "nome": "Ana",
    "texto": "___",
    "foto": "/images/depoimentos/ana.webp",
    "antesDepois": { "antes": "...", "depois": "..." },
    "autorizado": true
  }
]
Regra: só renderiza itens com "autorizado": true. Se nenhum estiver autorizado, a seção inteira some.
evolucao.json
[
  { "ano": "2018", "titulo": "Comecei a treinar", "texto": "___", "foto": "/images/evolucao/2018.webp" }
]
youtube.json
{ "destaques": ["VIDEO_ID_1", "VIDEO_ID_2", "VIDEO_ID_3"] }

4. Estrutura da página (ordem das seções)
Uma página só, com navegação por âncoras. Menu fixo no topo, enxuto: Sobre · Como funciona · Onde atendo · Horários · Contato.
4.1 Hero
Foto grande do Breno (a melhor que ele tiver), com o texto ao lado no desktop e por cima ou abaixo no celular.
Nome e "Personal Trainer", com o CREF visível logo abaixo.
Frase curta: hero.frase.
Botão principal: "Agendar avaliação no WhatsApp".
Botão secundário: "Ver no Instagram".
4.2 Sobre mim
Foto dele treinando ou dando aula.
Texto em primeira pessoa (sobre.md): quem é, como trabalha, para quem é o treino dele.
Destaques em 3 ou 4 chips: especialidades (ex.: hipertrofia, emagrecimento, funcional, idosos).
4.3 Formação acadêmica
Lista ou cards com: graduação (instituição, ano), pós ou especializações, cursos e certificações.
CREF repetido aqui, com link de verificação se fizer sentido.
4.4 Como funciona
4 passos horizontais (no celular, verticais):
Me chama no WhatsApp
Avaliação inicial: objetivo, histórico, limitações
Treino montado pra ti
Acompanhamento e ajustes
4.5 Onde atendo (mapa Leaflet)
Dois cards acima do mapa: Na academia e Na tua casa.
Mapa Leaflet:
Marcadores em cada academia (popup com nome, endereço e link "Abrir no Google Maps").
Círculos semitransparentes (L.circle) nas regiões atendidas a domicílio, na cor primária e com baixa opacidade.
scrollWheelZoom: false (não sequestrar a rolagem da página) e zoom só por botões ou gesto de pinça.
Ajustar o enquadramento automaticamente para mostrar todas as academias e regiões (fitBounds).
Tiles OSM com atribuição obrigatória "© OpenStreetMap contributors". Para um visual mais clean, considerar tiles claros (ex.: CARTO Positron), conferindo os termos de uso.
Carregar Leaflet e o CSS só quando a seção entrar na tela (client:visible no Astro) para não pesar o primeiro carregamento.
Abaixo do mapa, lista em texto dos bairros e academias (acessibilidade e SEO).
4.6 Horários livres
Grade semanal (seg a sáb × faixas de horário) com indicação de livre (cor primária) e ocupado (cinza claro).
No celular: abas por dia, ou lista por dia, em vez de uma tabela larga.
Texto "Atualizado em dd/mm" vindo de atualizadoEm.
Ao clicar num horário livre, abrir o WhatsApp com a mensagem "Oi Breno! Vi que tu tem horário livre na segunda às 18h, ainda tá disponível?".
4.7 Depoimentos de alunos (condicional)
Carrossel ou grade de cards: foto, nome (só o primeiro nome) e texto.
Antes e depois opcional, com slider de comparação ou lado a lado.
Só aparece se houver itens com autorizado: true.
4.8 Evolução pessoal
Linha do tempo vertical com ano, título, texto curto e foto.
Mostra a jornada do próprio Breno: dá identificação e credibilidade.
4.9 YouTube
Título "Conteúdo no YouTube" e link para o canal.
3 vídeos em destaque (youtube.json) usando embed leve (ex.: lite-youtube-embed): mostra a thumbnail e só carrega o player quando a pessoa clica.
Opcional (fase 2): buscar os vídeos mais recentes no build pelo RSS do canal (https://www.youtube.com/feeds/videos.xml?channel_id=...), com fallback para youtube.json.
4.10 Contato / rodapé
Chamada final: "Bora começar?" com o botão grande do WhatsApp.
Ícones: WhatsApp, Instagram, YouTube.
Rodapé: nome, CREF, ano e "Site por [desenvolvedor]" (crédito de portfólio, discreto).
4.11 Botão flutuante do WhatsApp
Fixo no canto inferior direito em todas as telas, com o ícone oficial.
Link: https://wa.me/whatsapp?text={encodeURIComponent(mensagemWhatsapp)}.
Não pode cobrir conteúdo importante no celular (respeitar safe-area-inset-bottom).

5. Direção visual
Clean, branco, premium. Referência de sobriedade, não de "página de vendas".
Fundo: branco e off-white (#FAFAF8) alternando entre as seções.
Texto: quase preto (#111) para títulos, cinza escuro para corpo.
Cor de destaque: a cor do Breno (site.json > cores.primaria), usada com moderação: botões, marcadores do mapa, horários livres e detalhes.
Tipografia: uma sans com personalidade para títulos (ex.: Inter Tight, Manrope ou Sora) e outra limpa para corpo. Títulos grandes e muito espaço em branco.
Fotos: grandes, de boa qualidade, com cantos levemente arredondados ou sangrando até a borda no hero.
Animações: sutis (fade/slide ao rolar, prefers-reduced-motion respeitado). Nada piscando.
Logo do Breno no menu e no rodapé.
Das referências: o que usar e o que evitar
Ícaro Lermen
Usar: WhatsApp sempre à mão (botão flutuante), "como funciona" em passos, CREF no rodapé.
Evitar: página longa demais, o mesmo botão e preço repetidos várias vezes, seções duplicadas.
Dudu Fit
Usar: uma foto forte, pouco texto, botões simples, a ideia do "quero te conhecer", traduzida aqui na mensagem pré-preenchida do WhatsApp.
Evitar: o tema escuro (o Breno pediu claro).

6. Requisitos técnicos
Mobile first: a maioria vem do Instagram.
Performance: Lighthouse ≥ 95 em mobile. Imagens otimizadas e JS só em mapa, carrossel e embed do YouTube.
SEO local:
<title>: "Breno ___ | Personal Trainer em [cidade]"
Meta description, Open Graph (imagem de prévia bonita para compartilhar no Zap/Insta)
JSON-LD LocalBusiness / HealthAndBeautyBusiness com áreas atendidas
sitemap.xml e robots.txt
Acessibilidade: contraste AA, alt nas imagens, foco visível, mapa com alternativa em texto.
Analytics (opcional): Cloudflare Web Analytics (grátis, sem cookies). Medir cliques no WhatsApp.
Privacidade: fotos e depoimentos de alunos só com autorização por escrito (até um "pode usar" no WhatsApp, guardado em print).

7. Fases
Fase 1: MVP (lançar rápido)
[ ] Setup Astro + Tailwind + deploy no Cloudflare Pages (breno-personal.pages.dev)
[ ] site.json com dados reais
[ ] Hero, Sobre, Formação, Como funciona
[ ] Onde atendo com mapa Leaflet
[ ] Horários livres
[ ] YouTube (destaques fixos)
[ ] Contato, rodapé e botão flutuante do WhatsApp
[ ] SEO básico + OG image
Fase 2: conteúdo que depende do Breno
[ ] Depoimentos (após autorização)
[ ] Antes e depois
[ ] Linha do tempo da evolução pessoal (se ainda não tiver entrado na fase 1)
[ ] Vídeos recentes do YouTube via RSS no build
Fase 3 (opcional, portfólio): painel de horários
O Breno prefere mandar as mudanças, então isso é opcional. Se for fazer, manter enxuto, só para os horários (a única coisa que muda toda semana):
Cloudflare D1 para guardar a grade de horários
Pages Functions como API (GET /api/horarios, PUT /api/horarios)
Cloudflare Access protegendo /admin (login por código no e-mail, sem programar autenticação)
Tela /admin com a grade clicável (livre ↔ ocupado) e botão "Salvar"
O site público lê de /api/horarios, com fallback para horarios.json

8. Pendências: pedir ao Breno
[ ] Nome completo como quer aparecer
[ ] Número do CREF
[ ] WhatsApp (com DDD) e @ do Instagram
[ ] Link do canal do YouTube + 3 vídeos favoritos
[ ] Logo (PNG transparente ou SVG)
[ ] Cores (código hex ou print de onde usa)
[ ] Fotos: 1 de hero (vertical e horizontal, se tiver), 3 a 6 treinando ou dando aula
[ ] Texto "sobre mim" (pode mandar em áudio que a gente transcreve)
[ ] Formação: faculdade, ano, pós, cursos
[ ] Especialidades
[ ] Academias onde atende (nome + endereço)
[ ] Bairros/regiões que atende a domicílio
[ ] Grade de horários atual
[ ] Fotos e marcos da evolução pessoal
[ ] Depoimentos + autorização dos alunos

