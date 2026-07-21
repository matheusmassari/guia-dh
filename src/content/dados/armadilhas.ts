import type { Armadilha } from "../tipos";

/**
 * As 8 armadilhas da página "Ferramentas" do original, cada uma com seus
 * gatilhos e a ferramenta de defesa. No Google Sites isto era um layout de
 * três colunas que fica ilegível no celular.
 */
export const armadilhas: Armadilha[] = [
  {
    numero: 1,
    titulo: "Perceber que entrou no modo baseado em conhecimento",
    gatilhos: [
      "Estar fora de procedimentos, parâmetros, processos e situações que envolvem a tarefa (OOPPPS)",
      "Encontrar-se em uma situação com a qual você não está familiarizado",
      "Não existe procedimento ou processo definido",
    ],
    defesas: [
      "PARE quando não tiver certeza",
      "BUSQUE ajuda",
      "Use o Passo-a-Passo",
    ],
  },
  {
    numero: 2,
    titulo: "Pressão de tempo",
    gatilhos: [
      "Ansiedade, perda de apetite, aceleração dos batimentos cardíacos",
      "Múltiplos erros pequenos",
      "Impaciência com colegas de trabalho",
      "Explosão emocional",
      "Cronograma apertado",
      "Preocupação com a tarefa; realizar mais de uma tarefa ao mesmo tempo",
    ],
    defesas: ["Autoverificação usando STAR (Parar, Pensar, Agir, Revisar)"],
  },
  {
    numero: 3,
    titulo: "Distração",
    gatilhos: [
      "Sentir-se puxado em muitas direções",
      "Não estar no controle da situação",
      "Baixo nível de concentração em cada tarefa",
      "Distrações frequentes",
      "Deixar o trabalho original pela metade",
      "Esquecer a condição ao retornar ao trabalho",
      "Cometer erros pequenos",
    ],
    defesas: ["STAR", 'Registrar a condição "como foi deixada"'],
  },
  {
    numero: 4,
    titulo: "Orientação vaga ou precária para o trabalho",
    gatilhos: [
      "A orientação é inconsistente com a experiência passada, as práticas de trabalho, as normas ou outros documentos estabelecidos",
      "Os documentos estão desatualizados",
      "A orientação é vaga demais para o trabalho",
      "Os documentos contêm erros óbvios, ainda que pequenos",
      "Não usar os procedimentos no campo como exigido",
      "Rir dos erros nos procedimentos",
    ],
    defesas: ["Passo-a-Passo", "PARE quando não tiver certeza", "BUSQUE ajuda"],
  },
  {
    numero: 5,
    titulo: "Dificuldade mental",
    gatilhos: [
      "Disseram-lhe algo uma vez (no treinamento, um encarregado) e agora você tem que descobrir quando e como aplicar isso",
      "Disseram-lhe algo mais cedo (no procedimento ou no DDS) e agora você tem que descobrir quando se aplica",
      'Você parece estar "esquecendo" alguma coisa',
    ],
    defesas: ["Passo-a-Passo", "PARE quando não tiver certeza", "BUSQUE ajuda"],
  },
  {
    numero: 6,
    titulo: "Excesso de confiança",
    gatilhos: [
      "Visão de túnel — não avaliar o entorno da situação",
      "Ideias pré-concebidas (preferência pessoal)",
      "Atitude mental: não ver necessidade de melhorar nem de seguir os procedimentos",
      "Tarefa realizada pela primeira vez ou com pouca frequência",
      "Experiência implícita",
      "Tarefa de curta duração",
      "Pressão do tempo",
    ],
    defesas: ["Passo-a-Passo", "PARE quando não tiver certeza", "BUSQUE ajuda"],
  },
  {
    numero: 7,
    titulo: "Tarefa nova, rara ou novo na função",
    gatilhos: [
      "Não familiarizado com os detalhes",
      "Desconhecimento das regras",
      "Desconhecimento de onde encontrar informações",
      "Tarefa nunca feita antes ou pouca experiência relacionada",
      "Não executa esta tarefa há mais de 6 meses",
    ],
    defesas: ["Passo-a-Passo", "PARE quando não tiver certeza", "BUSQUE ajuda"],
  },
  {
    numero: 8,
    titulo: "Comunicação falha (verbal ou gestual)",
    gatilhos: [
      "Não confirmar o entendimento",
      "Não prestar atenção",
      "Coçar a cabeça, revirar os olhos, demonstrar falta de entendimento",
      "Omitir informações importantes (nuances) das instruções ou da tarefa",
    ],
    defesas: [
      "Use comunicação em 3 vias",
      "Evite siglas",
      "Verifique e faça perguntas",
      "Use o alfabeto fonético",
    ],
  },
];

/**
 * As 10 principais armadilhas (imagens da página "Armadilhas"), agrupadas
 * pelo efeito que produzem. É um recorte diferente das 8 acima: aqui o valor
 * está no agrupamento, não na defesa.
 */
export const dezArmadilhas: {
  efeito: string;
  tom: "alerta" | "atencao" | "neutro";
  itens: string[];
}[] = [
  {
    efeito: "Causam a mesma sensação: frustração",
    tom: "alerta",
    itens: ["Estresse", "Grande carga de trabalho", "Pressão de tempo"],
  },
  {
    efeito:
      "Podem nos colocar ou nos manter no modo de desempenho baseado em conhecimento",
    tom: "atencao",
    itens: [
      "Comunicação falha",
      "Orientação vaga ou precária para o trabalho",
      "Excesso de confiança",
      "Realiza uma tarefa raramente ou pela 1ª vez; novo no trabalho",
    ],
  },
  {
    efeito: "Combinam-se a outras armadilhas para o erro",
    tom: "neutro",
    itens: [
      "Distrações",
      "1º dia de trabalho após descanso superior a 4 dias",
      "Fim de turno ou ciclo de trabalho",
    ],
  },
];

/** Sinais de que se está entrando no modo baseado em conhecimento. */
export const gatilhos: { categoria: string; icone: string; itens: string[] }[] =
  [
    {
      categoria: "Escritos",
      icone: "escritos",
      itens: ["Texto vago em documentos", 'Placa "pare"'],
    },
    {
      categoria: "Sensações",
      icone: "sensacoes",
      itens: ['Pensamentos do tipo "algo não está certo aqui"'],
    },
    {
      categoria: "Físicos",
      icone: "fisicos",
      itens: ["Olhar para cima", "Coçar a cabeça", "Mãos na cintura"],
    },
    {
      categoria: "Verbais",
      icone: "verbais",
      itens: [
        "Tenho 90% de certeza",
        "Já fiz este serviço 1.000 vezes",
        "Acho…",
        "Estou bastante seguro",
      ],
    },
  ];
