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
    titulo: "Lavoyer Calistenia Vale do Sereno | O maior CT de calistenia da América Latina",
    descricao:
      "O maior CT de calistenia da América Latina fica no Vale do Sereno, em Nova Lima: aula sempre guiada, evolução em sete níveis e espaço próprio para o Kids. Rua das Acácias, 297. Agende sua semana experimental pelo WhatsApp.",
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
    // Horários conforme a bio do Instagram da unidade (decisão do Ney em 04/12)
    horarios: [
      { dias: "Segunda a sexta", horas: "6h às 20h" },
      { dias: "Sábado", horas: "7h às 11h" },
    ],
    abertura: [
      { dias: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], abre: "06:00", fecha: "20:00" },
      { dias: ["Saturday"], abre: "07:00", fecha: "11:00" },
    ],
    horariosResumo: "Seg a sex das 6h às 20h, sáb das 7h às 11h",
    whatsapp: "5531995174423",
    whatsappExibicao: "(31) 99517-4423",
    mapa: "https://share.google/0F4jQ8IqXjxMYSBK6",
    mapaEmbed: "https://www.google.com/maps?q=Rua+das+Ac%C3%A1cias,+297,+Vale+do+Sereno,+Nova+Lima+-+MG&output=embed",
  },

  textos: {
    navRotulo: "Seções da página",
    agendar: "Agendar semana experimental",
    whatsapp: "Chamar no WhatsApp",
    abrirMapa: "Abrir no mapa",
    voltar: "Voltar ao início",
    verGraduacao: "Ver como funciona a graduação",
    mapaTitulo: "Mapa da unidade",
    duvidasTitulo: "Dúvidas frequentes",
    rodapeNota: "Unidade Vale do Sereno da Lavoyer Calistenia, em Nova Lima (MG).",
    privacidade: "Política de privacidade",
  },

  hero: {
    titulo: "O maior CT de calistenia da América Latina.",
    texto:
      "Fica no Vale do Sereno, em Nova Lima: estrutura completa de calistenia, aula sempre guiada e evolução em sete níveis. A semana experimental você agenda pelo WhatsApp.",
    cta: "Agendar semana experimental",
  },

  paineis: {
    menu: [
      { id: "unidade", rotulo: "A unidade" },
      { id: "aula", rotulo: "Como é a aula" },
      { id: "horarios", rotulo: "Horários" },
      { id: "chegar", rotulo: "Como chegar" },
    ] satisfies { id: Painel; rotulo: string }[],
    fotos: {
      inicio: { src: "/fotos/turma-logo.jpg", alt: "Professor conduzindo a turma em frente ao logo da Lavoyer no Vale do Sereno", posicao: "50% 22%" },
      unidade: { src: "/fotos/espaco-ct.jpg", alt: "Área de treino do Vale do Sereno com barras e o logo da Lavoyer" },
      aula: { src: "/fotos/aula-paralelas.jpg", alt: "Professor acompanhando alunas nas paralelas" },
      horarios: { src: "/fotos/entrada.jpg", alt: "Entrada da unidade com luz natural e equipamentos" },
      chegar: { src: "/fotos/fachada.jpg", alt: "Letreiro Lavoyer Calistenia na fachada da unidade" },
    } satisfies Record<Painel, { src: string; alt: string; posicao?: string }>,
  },

  unidadePainel: {
    titulo: "Um CT feito para calistenia",
    texto:
      "No Vale do Sereno, a Lavoyer tem barras, paralelas e argolas para todos os níveis, os quadros dos sete níveis na parede e um espaço só para o Kids. É a metodologia da rede, com a turma e os professores da unidade.",
    pontos: ["Barras, paralelas e argolas", "Quadros dos níveis na parede", "Espaço próprio para o Kids", "Aula sempre com professor"],
    kids: { rotulo: "Conheça o Lavoyer Kids", url: "https://kids.lavoyer.com.br" },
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
    titulo: "Semana experimental em três passos",
    passos: [
      "Chame a unidade no WhatsApp e marque os melhores horários.",
      "Venha com roupa confortável e uma garrafa de água.",
      "Treine com um professor do começo ao fim e saia sabendo o seu nível.",
    ],
  },

  horariosPainel: {
    titulo: "Horários de funcionamento",
    nota: "Os horários das turmas, inclusive do Kids, você confirma no WhatsApp da unidade.",
  },

  chegarPainel: {
    titulo: "Como chegar",
    texto: "Fica nas lojas 100 e 101 da Rua das Acácias, no Vale do Sereno. Em abrir no mapa você já traça a rota.",
  },

  metodologia: {
    niveis: [
      // Conforme as placas da unidade (fotos de 04/12)
      { nome: "Nível 1", texto: "Remada australiana, flexão, agachamento, espaldar e sustentação na barra." },
      { nome: "Nível 2", texto: "Três apoios, vela na argola, frog, L-sit, flexões, paralelas e as primeiras barras." },
      { nome: "Nível 3", texto: "Russian dip, muscle-up na barra e na argola, L-sit, back lever e parada de mão." },
      { nome: "Nível 4", texto: "Front lever, muscle-up na argola, straddle planche, parada de mão e HSPU." },
      { nome: "Nível 5", texto: "Muscle-up estrito, front lever, full back lever, frog planche e L-sit de 1 minuto." },
      { nome: "Nível 6", texto: "One arm pull up, muscle-up com carga, bandeira humana e full planche." },
      { nome: "Nível 7", texto: "Front lever pull up, full planche, victorian, impossible dip e handstand em um braço." },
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
      { src: "/fotos/turma-prancha.jpg", alt: "Turma em prancha durante a aula" },
      { src: "/fotos/galeria-09.jpg", alt: "Alunas treinando nas argolas" },
      { src: "/fotos/galeria-01.jpg", alt: "Aluno em parada de mão em frente ao logo da Lavoyer" },
    ],
    frase: "A jornada faz o destino valer a pena.",
  },

  mensagem: "Olá! Vim pelo site da Lavoyer Vale do Sereno e quero agendar a semana experimental.",

  perguntas: [
    {
      p: "Nunca treinei calistenia. Consigo acompanhar?",
      r: "Consegue. Na semana experimental o professor identifica seu ponto de partida, e todo aluno começa pelo nível que corresponde ao corpo dele hoje.",
    },
    { p: "Como agendo a semana experimental?", r: "Toque em agendar: a conversa abre direto no WhatsApp da unidade, com a mensagem pronta." },
    { p: "Quais são os horários?", r: "A unidade abre de segunda a sexta, das 6h às 20h, e aos sábados, das 7h às 11h. Os horários de cada turma você confirma no WhatsApp." },
    { p: "Tem aula para crianças?", r: "Tem. O Lavoyer Kids atende crianças de 6 a 12 anos, num espaço próprio da unidade, com seis níveis adaptados para a idade." },
    { p: "O que levar na semana experimental?", r: "Roupa confortável e uma garrafa de água. O resto fica por conta da equipe." },
  ],

  rastreamento: {
    gtmId: process.env.NEXT_PUBLIC_GTM_ID ?? "GTM-5X4VP3LQ", // mesmo contêiner da rede: o slug da unidade dispara o pixel dela
    supabaseUrl: "https://anxsufrmcomoxhiuyhml.supabase.co",
    supabaseChavePublica: "sb_publishable_pdqPU9VB0dRCgU-_kMPAhA_zp1uR5Az",
  },
} as const;
