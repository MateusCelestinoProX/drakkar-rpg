// ============================================================
// DRAKHAR — OS HERDEIROS DO PACTO
// Base de Dados Completa do Livro Básico de RPG
// ============================================================

export const DRAKHAR_DATA = {
  meta: {
    title: "DRAKHAR",
    subtitle: "Os Herdeiros do Pacto",
    edition: "Guia de Bolso Ilustrado",
    heroImage: "assets/hero-drakhar.jpg",
    epigraph:
      "Antes dos reis existirem, os dragões já caminhavam pelo mundo. Antes das guerras começarem, eles escolheram seus companheiros. E quando duas almas destinadas finalmente se encontram... o mundo muda para sempre.",
  },

  pages: [
    { id: "inicio", title: "Início", short: "Capa", icon: "🏠", desc: "Capa, epígrafe e índice visual dos capítulos", image: "assets/hero-drakhar.jpg" },
    { id: "lore", title: "O Mundo & O Pacto", short: "Lore", icon: "📜", desc: "Primeira Aurora, Draconianos, Sonhos e A Cicatriz", image: "assets/pacto-almas.jpg" },
    { id: "reinos", title: "Os Reinos", short: "Reinos", icon: "👑", desc: "Foug (Águias), Trista (Gênios), Zek (Grifos) e além", image: "assets/reino-trista.jpg" },
    { id: "criacao", title: "Criação de Herói", short: "Herói", icon: "⚔️", desc: "10 passos, 6 atributos, 8 origens, 6 classes e perícias", image: "assets/criacao-heroi.jpg" },
    { id: "sistema", title: "Sistema & Combate", short: "Regras", icon: "🎲", desc: "Testes D20, rodada, armas, condições e técnicas", image: "assets/sistema-combate.jpg" },
    { id: "dragoes", title: "Dragões & Sincronia", short: "Dragões", icon: "🐉", desc: "10 tipos, fusões elementais, estágios e Nível do Pacto", image: "assets/dragoes-elementos.jpg" },
    { id: "aventura", title: "Aventura Inicial", short: "Aventura", icon: "⛺", desc: "Acampamento dos Quatro Ventos e os 5 capítulos", image: "assets/acampamento-ventos.jpg" },
    { id: "ficha", title: "Ficha de Bolso", short: "Ficha", icon: "📋", desc: "Ficha interativa salva no celular + exportar WhatsApp", image: null },
  ],

  // PARTE I — O MUNDO
  world: {
    overview: [
      "Drakhar é um mundo de grandes reinos, cidades antigas, florestas mágicas, montanhas impossíveis e criaturas que pertencem tanto às lendas quanto à realidade.",
      "Durante milhares de anos, os dragões foram considerados criaturas superiores — tratados como deuses por alguns e temidos como monstros por outros.",
      "Porém, existe um segredo conhecido apenas pelos mais antigos: cada dragão nasce destinado a uma pessoa. Quando uma criança destinada a ser um Draconiano nasce, em algum lugar do mundo nasce também seu dragão. Eles não sabem onde o outro está, mas conseguem sentir sua existência.",
    ],
    timeline: [
      {
        era: "1. A Primeira Aurora",
        title: "Domínio dos Céus",
        desc: "Há milhares de anos, dragões dominavam os céus, manipulavam elementos, atravessavam continentes e moldavam o ambiente.",
      },
      {
        era: "2. Os Primeiros Pactos",
        title: "Nascem os Draconianos",
        desc: "Humanos capazes de ouvir a voz dos dragões surgiram. O dragão oferecia poder; o humano oferecia propósito. Juntos, tornavam-se algo maior.",
      },
      {
        era: "3. A Caçada dos Reis",
        title: "Mil Anos de Silêncio",
        desc: "Antigos reis desejaram esse poder. Guerras começaram, reinos caçaram dragões e por quase mil anos eles desapareceram dos olhos do mundo.",
      },
      {
        era: "4. A Nova Geração",
        title: "O Despertar dos Jogadores",
        desc: "Uma nova geração começou a nascer — a geração dos jogadores. Sonhos estranhos anunciam que o destino voltou a se mover.",
      },
    ],
    pactCycle: [
      { step: "1. Nascimento Simultâneo", detail: "Humano e dragão nascem praticamente ao mesmo tempo, mesmo em reinos ou dimensões distintas." },
      { step: "2. Sonhos Compartilhados", detail: "Desde pequenos, escutam palavras, sentem emoções e, no perigo, até a dor um do outro." },
      { step: "3. O Encontro Destinado", detail: "Eles não controlam quando se encontram: o destino escolhe o momento exato." },
      { step: "4. O Pacto de Almas", detail: "As essências se unem, desbloqueando comunicação mental, sentidos e técnicas combinadas." },
    ],
    draconians: {
      title: "Onde os Dragões Podem Nascer",
      birthplaces: [
        "Dentro de uma montanha",
        "Em uma floresta",
        "No fundo do oceano",
        "Em uma ruína",
        "Em uma ilha distante",
        "Em outro reino",
        "Dimensão desconhecida",
      ],
      connection: [
        "Desde pequenos, os dois começam a compartilhar sonhos.",
        "Às vezes escutam palavras. Às vezes sentem emoções.",
        "Em situações perigosas, podem até sentir a dor um do outro.",
        "Regra fundamental: eles não conseguem controlar o encontro. O destino escolhe o momento.",
      ],
    },
    thePact: {
      title: "O Pacto & A Cicatriz",
      image: "assets/pacto-almas.jpg",
      description:
        "Quando um Draconiano encontra seu dragão destinado, ocorre o Pacto. O humano continua sendo humano, o dragão continua sendo dragão, mas ambos passam a compartilhar uma essência. Quanto mais forte a relação, maior o poder.",
      benefits: [
        "Comunicação mental",
        "Compartilhamento de emoções",
        "Compartilhamento de sentidos",
        "Utilização de poderes",
        "Técnicas combinadas",
        "Crescimento conjunto",
      ],
      scarTitle: "A Morte do Dragão — A Cicatriz do Pacto",
      scarText:
        "Uma das maiores tragédias de Drakhar: se o dragão morrer, o Draconiano não morre, mas uma parte de sua alma desaparece para sempre. O sobrevivente continua vivendo, porém nunca mais será completo — e jamais poderá formar outro Pacto.",
    },
    kingdoms: [
      {
        id: "foug",
        name: "Reino de Foug",
        epithet: "O Reino dos Céus",
        icon: "🦅",
        image: "assets/reino-foug.jpg",
        pactName: "Os Pactuados de Foug",
        creature: "Águias Gigantes",
        specialty: "Combate aéreo nas alturas montanhosas",
        description:
          "Suas cidades foram construídas em regiões montanhosas acima das nuvens. As águias são rápidas, inteligentes e extremamente leais, tornando os guerreiros de Foug mestres do combate aéreo.",
        values: ["Liberdade", "Coragem", "Velocidade", "Honra"],
      },
      {
        id: "trista",
        name: "Reino de Trista",
        epithet: "O Grande Centro Comercial",
        icon: "🪔",
        image: "assets/reino-trista.jpg",
        pactName: "Os Pactuados de Trista",
        creature: "Gênios da Lâmpada",
        specialty: "Contratos, desejos e magia mercante",
        description:
          "O maior centro comercial de Drakhar, com mercados gigantescos, caravanas e portos movimentados. Se existe algo que pode ser comprado em Drakhar, provavelmente está em Trista.",
        values: ["Inteligência", "Riqueza", "Negociação", "Astúcia"],
      },
      {
        id: "zek",
        name: "Reino de Zek",
        epithet: "O Reino das Fortalezas",
        icon: "🦁",
        image: "assets/reino-zek.jpg",
        pactName: "Os Pactuados de Zek",
        creature: "Grifos (Metade águia, metade leão)",
        specialty: "Guerreiros de fortaleza e disciplina militar",
        description:
          "Um reino de grandes fortalezas cujos guerreiros são conhecidos pela disciplina inabalável. Os grifos são símbolos vivos de força e autoridade.",
        values: ["Disciplina", "Força", "Honra", "Liderança"],
      },
      {
        id: "outros",
        name: "Outros Reinos",
        epithet: "Terras Desconhecidas",
        icon: "🗺️",
        image: null,
        pactName: "Regiões Esquecidas",
        creature: "A descobrir em campanha",
        specialty: "Novas culturas e segredos antigos",
        description:
          "Existem outros reinos espalhados pelo mundo que ainda serão descobertos pelos jogadores. O Mestre pode criar novos reinos ou revelar regiões esquecidas durante a campanha.",
        values: ["Exploração", "Mistério", "Descoberta"],
      },
    ],
    startingAdventure: {
      title: "O Acampamento dos Quatro Ventos",
      image: "assets/acampamento-ventos.jpg",
      summary:
        "A aventura começa quando os personagens têm aproximadamente 10 anos de idade. Todos são jovens Draconianos cujos dragões ainda não foram encontrados, mas todos já tiveram sonhos estranhos. Eles recebem uma convocação para o Acampamento dos Quatro Ventos — um antigo centro de treinamento cercado por quatro grandes montanhas.",
      winds: [
        { name: "Vento Norte", aspect: "Conhecimento", icon: "🧭", desc: "Sabedoria antiga, história e mistérios do Pacto." },
        { name: "Vento Sul", aspect: "Coragem", icon: "🔥", desc: "Superação do medo, combate e força de vontade." },
        { name: "Vento Leste", aspect: "Mudança", icon: "🍃", desc: "Adaptação, novos caminhos e evolução." },
        { name: "Vento Oeste", aspect: "Mistério", icon: "🌑", desc: "Sonhos compartilhados, presságios e o desconhecido." },
      ],
      chapters: [
        { num: "Cap. 1", title: "O Primeiro Dia", desc: "Chegada dos jovens Draconianos ao acampamento e os primeiros testes." },
        { num: "Cap. 2", title: "O Chamado", desc: "Os sonhos compartilhados se intensificam entre as quatro montanhas." },
        { num: "Cap. 3", title: "Os Sinos da Noite", desc: "Um alerta misterioso ecoa pelo vale durante a madrugada." },
        { num: "Cap. 4", title: "Os Morcegos Flamejantes", desc: "Primeiro grande perigo real ameaçando o acampamento." },
        { num: "Clímax", title: "O Dragão Ancestral", desc: "Revelação ligada à Era dos Dragões e ao destino do grupo." },
      ],
    },
  },

  // PARTE II — CRIAÇÃO DE PERSONAGEM
  creationSteps: [
    "Escolha um nome",
    "Escolha sua origem",
    "Escolha seu reino",
    "Distribua seus atributos (10 pts, máx 4; ou 14 pts épico)",
    "Escolha uma classe",
    "Escolha suas perícias",
    "Defina sua personalidade",
    "Crie sua história",
    "Crie seu Dragão Destinado (12 pts)",
    "Defina sua Relação com o Dragão (5/10)",
  ],

  attributes: [
    { id: "FOR", name: "Força", icon: "💪", desc: "Poder físico, golpes e força bruta. Soma no ataque físico e dano." },
    { id: "AGI", name: "Agilidade", icon: "⚡", desc: "Velocidade, reflexos e equilíbrio. Define Iniciativa (D20+AGI) e Defesa (10+AGI)." },
    { id: "VIT", name: "Vitalidade", icon: "❤️", desc: "Resistência física e saúde. Define sua Vida inicial (10 + VIT × 2)." },
    { id: "INT", name: "Inteligência", icon: "📘", desc: "Conhecimento, lógica, investigação e tecnologia antiga." },
    { id: "ESP", name: "Espírito", icon: "✨", desc: "Força mental e conexão com o Pacto. Define Energia (5 + ESP) e poderes." },
    { id: "PRE", name: "Presença", icon: "👑", desc: "Carisma, liderança, persuasão e influência social." },
  ],

  skills: [
    "Acrobacia",
    "Atletismo",
    "Furtividade",
    "Investigação",
    "Percepção",
    "Sobrevivência",
    "Medicina",
    "História",
    "Magia",
    "Intuição",
    "Persuasão",
    "Intimidação",
    "Enganação",
    "Adestramento",
    "Tecnologia Antiga",
  ],

  origins: [
    { id: "nobre", name: "Nobre", icon: "🏰", bonus: "Recebe vantagem em situações envolvendo autoridade." },
    { id: "guerreiro", name: "Guerreiro", icon: "🛡️", bonus: "Recebe +1 em testes de combate." },
    { id: "explorador", name: "Explorador", icon: "🧭", bonus: "Recebe vantagem em testes de sobrevivência." },
    { id: "comerciante", name: "Comerciante", icon: "⚖️", bonus: "Recebe bônus em negociação." },
    { id: "aprendiz", name: "Aprendiz", icon: "📚", bonus: "Recebe uma perícia adicional." },
    { id: "orfao", name: "Órfão", icon: "👁️", bonus: "Recebe vantagem para perceber perigos." },
    { id: "viajante", name: "Viajante", icon: "🗺️", bonus: "Conhece diferentes culturas." },
    { id: "acolito", name: "Acólito", icon: "🕯️", bonus: "Possui conhecimento sobre antigas lendas." },
  ],

  classes: [
    {
      id: "guerreiro",
      name: "Guerreiro",
      icon: "⚔️",
      role: "Especialista em combate direto.",
      abilityName: "Golpe Poderoso",
      abilityDesc: "Uma vez por rodada, pode adicionar +2 ao dano de um ataque.",
    },
    {
      id: "sentinela",
      name: "Sentinela",
      icon: "🛡️",
      role: "Defensor do grupo.",
      abilityName: "Proteger",
      abilityDesc: "Pode receber um ataque destinado a um aliado próximo.",
    },
    {
      id: "arcanista",
      name: "Arcanista",
      icon: "🔮",
      role: "Manipulador de energia mágica.",
      abilityName: "Canalizar",
      abilityDesc: "Pode utilizar Energia para lançar poderes.",
    },
    {
      id: "cacador",
      name: "Caçador",
      icon: "🏹",
      role: "Especialista em distância e rastreamento.",
      abilityName: "Mira Perfeita",
      abilityDesc: "Recebe +2 em ataques à distância.",
    },
    {
      id: "lamina",
      name: "Lâmina",
      icon: "🗡️",
      role: "Especialista em velocidade.",
      abilityName: "Ataque Rápido",
      abilityDesc: "Uma vez por combate, pode realizar um segundo ataque.",
    },
    {
      id: "pactuario",
      name: "Pactuário",
      icon: "🐉",
      role: "Especialista na utilização do poder do dragão.",
      abilityName: "Voz do Dragão",
      abilityDesc: "Pode utilizar uma habilidade básica de seu dragão.",
    },
  ],

  // PARTE III — SISTEMA
  system: {
    difficulties: [
      { label: "Fácil", value: 8, color: "#34d399" },
      { label: "Normal", value: 12, color: "#38bdf8" },
      { label: "Difícil", value: 16, color: "#e6a84c" },
      { label: "Muito difícil", value: 20, color: "#f97316" },
      { label: "Épico", value: 25, color: "#e05245" },
    ],
    criticals: {
      nat20: "20 Natural — Sucesso crítico!",
      nat1: "1 Natural — Falha crítica!",
    },
    combatPhases: [
      { step: "1", name: "Iniciativa", detail: "D20 + AGI define a ordem" },
      { step: "2", name: "Movimento", detail: "Reposicionar-se no campo" },
      { step: "3", name: "Ação", detail: "Atacar, usar técnica ou perícia" },
      { step: "4", name: "Reação", detail: "Resposta rápida (ex: Proteger)" },
    ],
    attackRules: [
      { type: "Ataque Físico", formula: "D20 + FOR" },
      { type: "Ataque Rápido / À Distância", formula: "D20 + AGI" },
      { type: "Poderes do Pacto", formula: "D20 + ESP" },
      { type: "Defesa Padrão", formula: "10 + AGI (ataque precisa superar)" },
    ],
    weapons: [
      { name: "Adaga", damage: "1D4 + Atributo", icon: "🔪" },
      { name: "Arco", damage: "1D6 + Atributo", icon: "🏹" },
      { name: "Espada", damage: "1D8 + Atributo", icon: "⚔️" },
      { name: "Machado", damage: "1D10 + Atributo", icon: "🪓" },
      { name: "Arma pesada", damage: "1D12 + Atributo", icon: "🔨" },
    ],
    conditions: [
      { id: "caido", name: "Caído", icon: "⬇️", effect: "Não pode agir normalmente." },
      { id: "atordoado", name: "Atordoado", icon: "💫", effect: "Perde sua próxima ação." },
      { id: "queimando", name: "Queimando", icon: "🔥", effect: "Recebe 1D4 de dano por rodada." },
      { id: "congelado", name: "Congelado", icon: "❄️", effect: "Movimento reduzido." },
      { id: "envenenado", name: "Envenenado", icon: "☠️", effect: "Recebe -2 em testes físicos." },
      { id: "exausto", name: "Exausto", icon: "😮‍💨", effect: "Recebe -2 em todos os testes." },
    ],
    evolutionUses: [
      "Aumentar atributo",
      "Aprender perícia",
      "Aprender técnica",
      "Aumentar Vida",
      "Aumentar Energia",
      "Melhorar o Pacto",
    ],
    techniqueExample: {
      name: "Presa do Dragão",
      cost: "3 Energia",
      effect: "O Draconiano canaliza a energia do dragão através da arma.",
      damage: "2D8 + ESP",
      special: "Se acertar um crítico, o alvo fica Atordoado.",
    },
  },

  // PARTE IV — DRAGÕES & PACTO
  dragons: {
    creationFields: [
      "Nome",
      "Sexo",
      "Aparência",
      "Elemento",
      "Personalidade",
      "Tamanho",
      "Poder principal",
      "Fraqueza",
    ],
    dragonAttributes: ["FOR", "AGI", "VIT", "INT", "ESP"],
    dragonPoints: 12,
    types: [
      { name: "Dragão de Fogo", role: "Especialista em destruição.", color: "#ef4444", icon: "🔥" },
      { name: "Dragão de Gelo", role: "Controle e defesa.", color: "#38bdf8", icon: "❄️" },
      { name: "Dragão do Trovão", role: "Velocidade e ataques explosivos.", color: "#facc15", icon: "⚡" },
      { name: "Dragão das Sombras", role: "Furtividade e ilusões.", color: "#a855f7", icon: "🌑" },
      { name: "Dragão da Luz", role: "Cura e proteção.", color: "#fde047", icon: "☀️" },
      { name: "Dragão da Terra", role: "Força e resistência.", color: "#d97706", icon: "🪨" },
      { name: "Dragão do Vento", role: "Velocidade e mobilidade.", color: "#34d399", icon: "🌪️" },
      { name: "Dragão da Água", role: "Adaptação e controle.", color: "#3b82f6", icon: "🌊" },
      { name: "Dragão da Natureza", role: "Cura e manipulação de plantas.", color: "#22c55e", icon: "🌿" },
      { name: "Dragão Arcano", role: "Magia e energia pura.", color: "#c084fc", icon: "🔮" },
    ],
    elementCombos: [
      { a: "Trovão", b: "Vento", result: "Tempestade" },
      { a: "Fogo", b: "Terra", result: "Magma" },
      { a: "Gelo", b: "Água", result: "Nevasca" },
      { a: "Luz", b: "Arcano", result: "Energia Celestial" },
    ],
    growthStages: [
      { stage: "Filhote", desc: "Pequeno e inexperiente." },
      { stage: "Jovem", desc: "Já consegue lutar." },
      { stage: "Adulto", desc: "Possui grande poder." },
      { stage: "Ancestral", desc: "Uma criatura capaz de enfrentar exércitos." },
    ],
    relationMetrics: [
      { id: "confianca", name: "Confiança", desc: "Quanto um acredita no outro." },
      { id: "sincronia", name: "Sincronia", desc: "Quanto conseguem agir como uma única entidade." },
      { id: "afeto", name: "Afeto", desc: "A ligação emocional." },
      { id: "conflito", name: "Conflito", desc: "Discussões, diferenças e problemas entre os dois." },
    ],
    pactLevels: [
      { level: 1, state: "Desconhecidos" },
      { level: 2, state: "Primeiro contato" },
      { level: 3, state: "Conhecidos" },
      { level: 4, state: "Companheiros" },
      { level: 5, state: "Parceiros" },
      { level: 6, state: "Vínculo forte" },
      { level: 7, state: "Almas conectadas" },
      { level: 8, state: "União espiritual" },
      { level: 9, state: "Almas Gêmeas" },
      { level: 10, state: "Pacto Perfeito" },
    ],
    synchronyTiers: [
      { range: "1–2", unlock: "Comunicação mental." },
      { range: "3–4", unlock: "Compartilhamento de sentidos." },
      { range: "5–6", unlock: "Utilização de habilidades básicas do dragão." },
      { range: "7–8", unlock: "Técnicas combinadas." },
      { range: "9", unlock: "Ataques simultâneos." },
      { range: "10", unlock: "União Dracônica." },
    ],
    pactTechniques: [
      {
        name: "Golpe Compartilhado",
        desc: "Humano e dragão atacam simultaneamente.",
        effect: "Dano: 2D8",
      },
      {
        name: "Visão do Dragão",
        desc: "O humano enxerga através dos olhos do dragão.",
        effect: "Percepção / Exploração",
      },
      {
        name: "Fúria do Pacto",
        desc: "Durante 3 rodadas, o vínculo amplifica o combate.",
        effect: "+2 Ataque e +2 Dano (3 rodadas)",
      },
      {
        name: "Escudo Dracônico",
        desc: "O dragão cria uma barreira protetora.",
        effect: "Reduz o próximo dano recebido em 10",
      },
      {
        name: "União Dracônica",
        desc: "A técnica máxima do Pacto (somente Nível 10). Humano e dragão lutam como uma única criatura por 3 rodadas. Depois, o personagem fica Exausto.",
        effect: "+2 Ataque, +2 Defesa, 1 habilidade grátis do dragão e técnica combinada",
      },
    ],
  },
};
