// Configuração única do site (padrão UC Site Kit).
// Tudo que muda de um cliente para outro mora aqui. Componentes não têm texto fixo de cliente.
// Valores públicos apenas: segredos (token CAPI etc.) ficam só nas variáveis da Vercel.

export type Painel = "inicio" | "unidade" | "aula" | "horarios" | "chegar";

export const site = {
  slug: "lavoyer-vale-do-sereno", // igual ao slug na tabela public.sites do Supabase
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://valedosereno.lavoyer.com.br",
  nome: "Lavoyer",
  nomeCompleto: "Lavoyer Calistenia Vale do Sereno",
  instagram: "https://www.instagram.com/lavoyervaledosereno/",
  instagramHandle: "@lavoyervaledosereno",
  rede: { rotulo: "Conheça as outras unidades", url: "https://www.lavoyer.com.br" },

  seo: {
    titulo: "Lavoyer Calistenia Vale do Sereno | Nova Lima (MG)",
    descricao:
      "CT de calistenia no Vale do Sereno, em Nova Lima: aula sempre guiada, evolução em sete níveis e espaço próprio para o Kids. Rua das Acácias, 297. Agende sua aula experimental pelo WhatsApp.",
    imagem: "/og-vale-do-sereno.jpg",
  },

  // A unidade: o slug vira o parâmetro "unidade" de todos os eventos (o GTM dispara o pixel da unidade)
  unidade: {
    slug: "vale-do-sereno",
    nome: "Vale do Sereno",
    endereco: "Rua das Acácias, 297, lojas 100 e 101",
    bairro: "Vale do Sereno",
    cidade: "Nova Lima",
    uf: "MG",
    // Horários a confirmar: a bio do Instagram diz seg a sex 6h às 20h e sáb 7h às 11h
    horarios: [
      { dias: "Segunda, quarta e sexta", horas: "6h às 21h" },
      { dias: "Terça e quinta", horas: "6h às 20h" },
      { dias: "Sábado", horas: "7h às 12h" },
    ],
    abertura: [
      { dias: ["Monday", "Wednesday", "Friday"], abre: "06:00", fecha: "21:00" },
      { dias: ["Tuesday", "Thursday"], abre: "06:00", fecha: "20:00" },
      { dias: ["Saturday"], abre: "07:00", fecha: "12:00" },
    ],
    horariosResumo: "Seg a sex a partir das 6h, sáb das 7h às 12h",
    whatsapp: "5531995174423",
    whatsappExibicao: "(31) 99517-4423",
    mapa: "https://share.google/0F4jQ8IqXjxMYSBK6",
    mapaEmbed: "https://www.google.com/maps?q=Rua+das+Ac%C3%A1cias,+297,+Vale+do+Sereno,+Nova+Lima+-+MG&output=embed",
  },

  textos: {
    navRotulo: "Seções da página",
    agendar: "Agendar aula experimental",
    whatsapp: "Chamar no WhatsApp",
    abrirMapa: "Abrir no mapa",
    voltar: "Voltar ao início",
    verGraduacao: "Ver como funciona a graduação",
    galeriaTitulo: "Por dentro da unidade",
    galeriaTexto: "Barras, paralelas, argolas e a turma do Vale do Sereno.",
    localTitulo: "Onde fica",
    horariosTitulo: "Funcionamento",
    duvidasTitulo: "Dúvidas frequentes",
    rodapeNota: "Unidade Vale do Sereno da Lavoyer Calistenia, em Nova Lima (MG).",
    privacidade: "Política de privacidade",
  },

  hero: {
    titulo: "Calistenia no Vale do Sereno.",
    texto:
      "A unidade Nova Lima da Lavoyer: CT completo de calistenia, aula sempre guiada e evolução em sete níveis. Fica na Rua das Acácias, 297, e a aula experimental você agenda pelo WhatsApp.",
    cta: "Agendar aula experimental",
  },

  paineis: {
    menu: [
      { id: "unidade", rotulo: "A unidade" },
      { id: "aula", rotulo: "Como é a aula" },
      { id: "horarios", rotulo: "Horários" },
      { id: "chegar", rotulo: "Como chegar" },
    ] satisfies { id: Painel; rotulo: string }[],
    fotos: {
      inicio: { src: "/fotos/barra-fixa.jpg", alt: "Aluna na barra fixa laranja do CT" },
      unidade: { src: "/fotos/espaco-ct.jpg", alt: "Área de treino do Vale do Sereno com barras e o logo da Lavoyer" },
      aula: { src: "/fotos/aula-paralelas.jpg", alt: "Professor acompanhando alunas nas paralelas" },
      horarios: { src: "/fotos/entrada.jpg", alt: "Entrada da unidade com luz natural e equipamentos" },
      chegar: { src: "/fotos/fachada.jpg", alt: "Letreiro Lavoyer Calistenia na fachada da unidade" },
    } satisfies Record<Painel, { src: string; alt: string }>,
  },

  unidadePainel: {
    titulo: "Um CT feito para calistenia",
    texto:
      "No Vale do Sereno, a Lavoyer tem barras, paralelas e argolas para todos os níveis, os quadros dos sete níveis na parede e um espaço só para o Kids. É a metodologia da rede, com a turma e os professores da unidade.",
    // "Horário exclusivo 60+" vem de post da unidade em março de 2026: confirmar se segue valendo
    pontos: ["Barras, paralelas e argolas", "Quadros dos níveis na parede", "Espaço próprio para o Kids", "Horário exclusivo 60+"],
  },

  aula: {
    titulo: "Como é a aula",
    itens: [
      { titulo: "Aula sempre guiada", texto: "Nenhuma turma treina sozinha. O professor corrige postura, respiração e técnica na hora." },
      { titulo: "Cada um no seu nível", texto: "Na mesma turma, cada aluno trabalha os movimentos do próprio nível, no próprio ritmo." },
      { titulo: "Do zero ao avançado", texto: "Quem nunca treinou começa no nível 1, com o mesmo cuidado de quem já faz muscle-up." },
      { titulo: "Uma turma que nota você", texto: "A turma comemora cada graduação e sente falta quando você não aparece." },
    ],
  },

  experimental: {
    titulo: "Aula experimental em três passos",
    passos: [
      "Chame a unidade no WhatsApp e marque o melhor horário.",
      "Venha com roupa confortável e uma garrafa de água.",
      "Faça a aula com um professor do começo ao fim e saia sabendo o seu nível.",
    ],
  },

  horariosPainel: {
    titulo: "Horários de funcionamento",
    nota: "Os horários das turmas, inclusive do Kids e do 60+, você confirma no WhatsApp da unidade.",
  },

  chegarPainel: {
    titulo: "Como chegar",
    texto: "A unidade fica no térreo, nas lojas 100 e 101 da Rua das Acácias, no Vale do Sereno.",
  },

  galeria: [
    { src: "/fotos/galeria-01.jpg", alt: "Aluno em parada de mão em frente ao logo da Lavoyer" },
    { src: "/fotos/galeria-02.jpg", alt: "Aluna treinando com elástico nas paralelas" },
    { src: "/fotos/galeria-03.jpg", alt: "Professor orientando alunas nas paralelas baixas" },
    { src: "/fotos/galeria-04.jpg", alt: "Aluna vista através da argola, apoiada nas paralelas" },
    { src: "/fotos/galeria-05.jpg", alt: "Turma em prancha durante a aula" },
    { src: "/fotos/galeria-06.jpg", alt: "Professor acompanhando a turma em frente ao letreiro" },
    { src: "/fotos/galeria-07.jpg", alt: "Mãos com magnésio na barra laranja" },
    { src: "/fotos/galeria-08.jpg", alt: "Aluno na barra com a janela da unidade ao fundo" },
    { src: "/fotos/galeria-09.jpg", alt: "Alunas treinando nas argolas" },
    { src: "/fotos/galeria-10.jpg", alt: "Mãos com magnésio sobre o pote" },
    { src: "/fotos/galeria-11.jpg", alt: "Silhueta de aluna em parada de mão" },
    { src: "/fotos/galeria-12.jpg", alt: "Aluna em apoio de uma mão no chão" },
  ],

  metodologia: {
    niveis: [
      { nome: "Fundamentos", texto: "Consciência corporal, mobilidade e os primeiros movimentos com o peso do corpo." },
      { nome: "Base", texto: "Três apoios, L-sit, flexões, paralelas e as primeiras barras." },
      { nome: "Intermediário", texto: "Barra fixa, paralelas e o corpo começando a responder." },
      { nome: "Avançado I", texto: "L-sit nas paralelas e controle do corpo em outro patamar." },
      { nome: "Avançado II", texto: "Muscle-up, argolas e força explosiva com técnica refinada." },
      { nome: "Elite I", texto: "Front lever e os elementos estáticos mais exigentes." },
      { nome: "Elite II", texto: "Handstand e os movimentos mais técnicos da calistenia." },
    ],
  },

  graduacao: {
    titulo: "A graduação",
    texto:
      "Cada nível termina numa cerimônia. Na frente da turma, o aluno executa os movimentos do nível seguinte e só então avança. A primeira graduação do Vale do Sereno aconteceu em outubro de 2026.",
    destaques: [
      { titulo: "Na frente da comunidade", texto: "A graduação é aberta: colegas, professores e família acompanham." },
      { titulo: "O próximo passo à vista", texto: "Os movimentos de cada nível ficam nos quadros da parede do CT." },
      { titulo: "Critério igual em toda a rede", texto: "Os mesmos movimentos validam o mesmo nível em qualquer unidade." },
    ],
    fotos: [
      { src: "/fotos/quadro-nivel-02.jpg", alt: "Aluna sorrindo em frente ao quadro do Nível 02" },
      { src: "/fotos/aluna-paralelas.jpg", alt: "Aluna sorrindo apoiada nas paralelas" },
      { src: "/fotos/galeria-11.jpg", alt: "Silhueta de aluna em parada de mão" },
    ],
    frase: "Do primeiro apoio ao handstand, sempre com alguém do seu lado.",
  },

  kids: {
    titulo: "O Kids também é no Vale do Sereno",
    texto: "Calistenia para crianças de 6 a 12 anos, num espaço próprio da unidade, com professores preparados para ensinar com progressão e segurança.",
    cta: "Conheça o Lavoyer Kids",
    url: "https://kids.lavoyer.com.br",
    foto: { src: "/fotos/espaco-kids.jpg", alt: "Espaço do Lavoyer Kids na unidade, com os quadros de níveis na parede" },
  },

  mensagem: "Olá! Vim pelo site da Lavoyer Vale do Sereno e quero agendar uma aula experimental.",

  perguntas: [
    {
      p: "Nunca treinei calistenia. Consigo acompanhar?",
      r: "Consegue. Na aula experimental o professor identifica seu ponto de partida, e todo aluno começa pelo nível que corresponde ao corpo dele hoje.",
    },
    { p: "Como agendo a aula experimental?", r: "Toque em agendar: a conversa abre direto no WhatsApp da unidade, com a mensagem pronta." },
    { p: "Quais são os horários?", r: "Os horários de funcionamento estão aqui na página. Os horários de cada turma você confirma no WhatsApp." },
    { p: "Tem aula para crianças?", r: "Tem. O Lavoyer Kids atende crianças de 6 a 12 anos, num espaço próprio da unidade." },
    { p: "Tem turma para quem tem mais de 60 anos?", r: "Tem horário exclusivo para o 60+, com acompanhamento próximo. Confirme os dias no WhatsApp." },
    { p: "O que levar na primeira aula?", r: "Roupa confortável e uma garrafa de água. O resto fica por conta da equipe." },
  ],

  rastreamento: {
    gtmId: process.env.NEXT_PUBLIC_GTM_ID ?? "GTM-5X4VP3LQ", // mesmo contêiner da rede: o slug da unidade dispara o pixel dela
    supabaseUrl: "https://anxsufrmcomoxhiuyhml.supabase.co",
    supabaseChavePublica: "sb_publishable_pdqPU9VB0dRCgU-_kMPAhA_zp1uR5Az",
  },
} as const;
