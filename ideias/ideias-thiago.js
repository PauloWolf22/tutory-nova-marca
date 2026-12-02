/* =====================================================================
   IDEIAS DE VÍDEO · THIAGO (videomaker)
   Este arquivo alimenta a área "Ideias de vídeo" da apresentação.
   Para preencher, basta escrever entre as aspas. O que ficar vazio ('')
   aparece na página como espaço "a preencher".

   midia: caminho de um arquivo dentro da pasta NOVO BRAND, por exemplo
          'ideias/ref01.mp4' (vídeo, toca sozinho na página) ou
          'ideias/ref01.jpg' (imagem/print da referência).
   link:  endereço da referência na internet (Instagram, YouTube, Behance...).
          Aparece como um botão "Abrir referência ↗".

   Rodada 1 (02/12/2026): pedido do Thiago para analisar o canal da Base44
   (youtube.com/@Base44App) e adaptar para a pegada "Ensinar é humano".
   ===================================================================== */
window.IDEIAS_THIAGO = {

  // ---------- Análise do canal (página "O que aprendemos com a Base44") ----------
  analise: {
    canal: 'Base44 · youtube.com/@Base44App',
    resumo: '55 vídeos, a maioria entre 45 e 60 s, mais histórias de cliente de 3 a 4 min. O produto é tecnologia, mas quem conduz é sempre uma pessoa.',
    padroes: [
      { t: 'Gente real no comando', d: 'Quem fala é quem usa: um chef, um dono de agência. Narração em primeira pessoa e luz natural.', tutory: 'O mentor conta, com a voz dele, como ensina usando a Hub.' },
      { t: 'Desafio de tempo como gancho', d: '"Cronometrei o macarrão: 10 minutos. O site também." Um número simples segura o começo.', tutory: 'Comparar uma tarefa do dia a dia do mentor com o tempo real de montar algo na Hub (medir na gravação).' },
      { t: 'Tela real como prova', d: 'Cortes curtos da interface de verdade entre as cenas da pessoa. Nunca tela inventada.', tutory: 'Gravações da Tutory Hub de verdade, recortadas e limpas, entrando entre as falas.' },
      { t: 'Texto digitado em letra gigante', d: 'O pedido aparece sendo digitado na tela inteira, com cursor piscando: "daily|".', tutory: 'Abrir com o que o mentor pede: "flashcards de direito constitucional|" em Manrope gigante.' },
      { t: 'Manifesto em montagem rápida', d: '"O Não morreu": frases curtas sobre gente fazendo, uma pessoa por corte.', tutory: '"Ensinar é humano" em montagem com mentores e o time, palavra por palavra.' },
      { t: 'Humor com o time inteiro', d: 'No comercial do Super Bowl, o escritório todo cria apps para tudo, até para o rodízio do lixo.', tutory: 'Esquete com o time da Tutory criando flashcards para tudo (com pessoas liberadas).' }
    ]
  },

  // ---------- Painel de referências (até 6) ----------
  referencias: [
    { titulo: 'Cozinhe um site em 10 minutos', fonte: 'Base44 · YouTube · 55 s', link: 'https://www.youtube.com/watch?v=WBUlEhb4g5Y', midia: 'ideias/ref/WBUlEhb4g5Y.jpg',
      levar: 'o desafio de tempo e o profissional narrando o próprio ofício, com luz natural.' },
    { titulo: 'História de parceiro: Nate Robertson', fonte: 'Base44 · YouTube · 3 min 35 s', link: 'https://www.youtube.com/watch?v=9J4wuIQJFXs', midia: 'ideias/ref/9J4wuIQJFXs.jpg',
      levar: 'o depoimento sentado, com cortes para a tela real e legenda grande.' },
    { titulo: 'O "Não" morreu', fonte: 'Base44 · YouTube · 45 s', link: 'https://www.youtube.com/watch?v=kkKpOvcQJEE', midia: 'ideias/ref/kkKpOvcQJEE.jpg',
      levar: 'o manifesto em montagem, com frases curtas e uma pessoa diferente a cada corte.' },
    { titulo: 'É um aplicativo para você (Super Bowl)', fonte: 'Base44 · YouTube · 56 s', link: 'https://www.youtube.com/watch?v=kLdaIxDM-_Y', midia: 'ideias/ref/kLdaIxDM-_Y.jpg',
      levar: 'o humor de escritório com elenco grande e o ritmo de piada rápida.' },
    { titulo: 'Produza mais rápido com um Superagente', fonte: 'Base44 · YouTube · 1 min 2 s', link: 'https://www.youtube.com/watch?v=nzx7rbeZqMQ', midia: 'ideias/ref/nzx7rbeZqMQ.jpg',
      levar: 'a narração em primeira pessoa com cartões de interface (mensagens, arquivos) entrando na tela.' },
    { titulo: 'Lindo desde o primeiro prompt', fonte: 'Base44 · YouTube · 46 s', link: 'https://www.youtube.com/watch?v=SvvUu8bAgas', midia: 'ideias/ref/SvvUu8bAgas.jpg',
      levar: 'a tipografia grande e a colagem de telas, para um filme de produto com a cara da nova marca.' }
  ],

  // ---------- Fichas de ideia (uma página cada) ----------
  // formato: '16:9', '9:16' ou '4:5' · status: 'ideia', 'roteiro' ou 'aprovada'
  ideias: [
    { titulo: 'A aula e a Hub no mesmo tempo',
      objetivo: 'Mostrar que montar o conteúdo na Hub é rápido, contado por um mentor real e não pela marca.',
      formato: '16:9', duracao: '45 a 60 s', canal: 'YouTube, Reels (corte 9:16) e anúncio',
      topicos: [
        'Abre com o mentor cronometrando algo do ofício dele (corrigir uma redação, montar um simulado).',
        'Ele conta que achou que ia demorar para montar a área dos alunos.',
        'Cortes curtos da tela real da Hub sendo montada (tempo real, medido na gravação).',
        '"Esperei a parte difícil. Ela não veio." O mentor volta a ensinar.',
        'Fecho limpo: "Ensinar é humano." e a logo.'
      ],
      quem: 'Um mentor real da base (liberado por escrito) e o time em segundo plano.',
      trilha: 'Batida leve e quente; som ambiente da aula.',
      precisa: '1 diária no espaço do mentor, luz natural, gravação de tela da Hub.',
      referencia: { midia: 'ideias/ref/WBUlEhb4g5Y.jpg', link: 'https://www.youtube.com/watch?v=WBUlEhb4g5Y' }, status: 'ideia' },
    { titulo: 'História de mentor: o básico que aprova',
      objetivo: 'Prova social em formato de depoimento, com o caso real do Otávio Souza (Método OBA).',
      formato: '16:9', duracao: '2 a 3 min + cortes de 30 s', canal: 'YouTube, site e cortes para Reels',
      topicos: [
        'Otávio conta como criou o Método OBA: "O Básico Aprova".',
        'Disciplina e intenção todo dia; cada mentorado aprovado virou propaganda, sem tráfego pago.',
        'Quando o crescimento chegou, a Tutory entrou como a infraestrutura que faltava.',
        'Cortes para a tela real da área de membros dele.',
        'Fecho: "O método sempre foi dele. A Tutory só fez ele chegar mais longe."'
      ],
      quem: 'Otávio Souza (confirmar autorização de imagem) e mentorados aprovados, se liberados.',
      trilha: 'Piano e cordas discretos, subindo no fecho.',
      precisa: 'Entrevista sentada com 2 câmeras, b-roll do dia a dia do mentor, gravação de tela.',
      referencia: { midia: 'ideias/ref/9J4wuIQJFXs.jpg', link: 'https://www.youtube.com/watch?v=9J4wuIQJFXs' }, status: 'ideia' },
    { titulo: 'Manifesto: Ensinar é humano',
      objetivo: 'Filme de marca para abrir 2027: a tecnologia some e quem aparece é quem ensina.',
      formato: '9:16', duracao: '30 a 45 s', canal: 'Reels, Stories e abertura de eventos',
      topicos: [
        'Uma pessoa diferente a cada corte: mentores, alunos e o time, fazendo.',
        'Frases curtas em Manrope, com uma palavra em Instrument Serif azul.',
        '"Tecnologia feita por gente, para gente que ensina."',
        'Pausa: uma tela real da Hub, rápida, como prova.',
        'Fecho em blocos: "Em 2027, quem humaniza vai aparecer."'
      ],
      quem: 'Mentores e time liberados (lista do doc "Tutory Humana").',
      trilha: 'Hip hop/trap com batida forte (na linha da SNIPERBUNKER).',
      precisa: 'Banco de cenas reais do Tutory Experience e captação curta com o time.',
      referencia: { midia: 'ideias/ref/kkKpOvcQJEE.jpg', link: 'https://www.youtube.com/watch?v=kkKpOvcQJEE' }, status: 'ideia' }
  ],

  // ---------- Banco de tópicos (lista rápida de ideias soltas) ----------
  // prioridade: 'alta', 'média' ou 'baixa'
  topicos: [
    { texto: 'Esquete: o time da Tutory criando flashcards para tudo (ref. Super Bowl da Base44)', formato: '16:9 + 9:16', prioridade: 'média' },
    { texto: 'Sua plataforma com o seu nome: a marca do mentor dentro da Hub (ref. "app com o seu nome")', formato: '16:9', prioridade: 'alta' },
    { texto: 'Um dia de mentor com a Hub, narrado em primeira pessoa (ref. Superagente)', formato: '9:16', prioridade: 'alta' },
    { texto: 'Filme de produto com telas reais e tipografia grande (ref. "Lindo desde o primeiro prompt")', formato: '16:9', prioridade: 'média' },
    { texto: 'Abertura com o pedido digitado em letra gigante: "flashcards de direito constitucional|"', formato: '9:16', prioridade: 'média' },
    { texto: 'Cortes de 30 s das histórias de mentor para Reels', formato: '9:16', prioridade: 'alta' },
    { texto: 'Bastidores: quem atende o chamado do mentor (Time Tutory)', formato: '4:5', prioridade: 'média' },
    { texto: 'Série "Mentores reais": um mentor por semana, sempre com a mesma abertura', formato: '9:16', prioridade: 'baixa' },
    { texto: '', formato: '', prioridade: '' },
    { texto: '', formato: '', prioridade: '' }
  ]
};
