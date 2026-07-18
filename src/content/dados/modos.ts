import type { Acronimo, ModoDesempenho } from "../tipos";

export const modos: ModoDesempenho[] = [
  {
    nome: "Baseado em Habilidade",
    chave: "habilidade",
    descricao:
      "Hábito e repetição, com pouco ou nenhum pensamento consciente. A tarefa já foi feita com sucesso dezenas de vezes.",
    palavrasChave: [
      "Hábito — sem pensar",
      "Pouco ou nenhum pensamento consciente",
      "Menos de 7 passos complexos",
      "50 a 100 vezes com sucesso em menos de 6 meses",
    ],
    taxaErro: "1:1.000",
    errosPorMil: 1,
  },
  {
    nome: "Baseado em Regras",
    chave: "regras",
    descricao:
      "Existe uma regra aplicável e você sabe que ela existe. O risco está em aplicá-la de memória.",
    palavrasChave: [
      "Existe uma regra e sei que ela existe",
      "Regras escritas e não escritas (procedimento, APR e outros)",
      "Aplicação de experiência e conhecimento acumulados",
      "A taxa de 1:100 vale quando a tarefa é feita de memória",
    ],
    taxaErro: "1:100",
    errosPorMil: 10,
  },
  {
    nome: "Baseado em Conhecimento",
    chave: "conhecimento",
    descricao:
      "Você não sabe o que não sabe, e não consegue pensar em uma saída sozinho. É o modo mais perigoso.",
    palavrasChave: [
      "Você não sabe o que você não sabe",
      "Você não consegue pensar em uma saída",
    ],
    taxaErro: "1:2 a 1:10",
    errosPorMil: 500,
  },
];

export const star: Acronimo = {
  sigla: "STAR",
  titulo: "Parar, Pensar, Agir, Revisar",
  descricao:
    "Autoverificação aplicada a cada passo da tarefa. Reduz a taxa de erro de 1:100 para 1:10.000.",
  letras: [
    { letra: "S", termo: "Stop", traducao: "Parar" },
    { letra: "T", termo: "Think", traducao: "Pensar" },
    { letra: "A", termo: "Act", traducao: "Agir" },
    { letra: "R", termo: "Review", traducao: "Revisar" },
  ],
};

export const ooppps: Acronimo = {
  sigla: "OOPPPS",
  titulo: "O gatilho de parada",
  descricao:
    "Se você está fora de qualquer um destes, pare e busque ajuda: você entrou no modo baseado em conhecimento.",
  letras: [
    { letra: "O", termo: "Outside", traducao: "Fora" },
    { letra: "O", termo: "Of", traducao: "dos" },
    { letra: "P", termo: "Procedures", traducao: "Procedimentos" },
    { letra: "P", termo: "Parameters", traducao: "Parâmetros" },
    { letra: "P", termo: "Processes", traducao: "Processos" },
    { letra: "S", termo: "Situation", traducao: "Situação" },
  ],
};

/** Roteiro mental da Conversa Pré-Tarefa. */
export const safe: Acronimo = {
  sigla: "S.A.F.E.",
  titulo: "O roteiro da Conversa Pré-Tarefa",
  descricao:
    "Use este modelo durante a conversa, na ordem, para não pular nenhuma das quatro perguntas.",
  letras: [
    {
      letra: "S",
      termo: "Summarize — Resuma",
      traducao: "quais são as etapas críticas?",
    },
    {
      letra: "A",
      termo: "Anticipate — Antecipe",
      traducao:
        "quais são as situações com probabilidade de erro ou as armadilhas?",
    },
    {
      letra: "F",
      termo: "Foresee — Preveja",
      traducao: "as consequências: qual é a pior coisa que poderia acontecer?",
    },
    {
      letra: "E",
      termo: "Evaluate — Avalie",
      traducao: "que defesas de prevenção de erros posso aplicar?",
    },
  ],
};

/** Ferramentas comuns citadas na página "Ferramentas". */
export const ferramentasComuns: { nome: string; descricao: string }[] = [
  {
    nome: "STAR",
    descricao: "Parar, Pensar, Agir, Revisar — autoverificação a cada passo.",
  },
  {
    nome: "Passo-a-Passo",
    descricao:
      "Executar e conferir o procedimento um passo por vez, sem avançar de memória.",
  },
  {
    nome: "PARE e busque ajuda",
    descricao: "Quando não tiver certeza, interrompa. Não improvise.",
  },
  {
    nome: "Comunicação em 3 vias",
    descricao:
      "Emissor fala, receptor repete, emissor confirma. Evite siglas.",
  },
  {
    nome: "Comunicação fonética",
    descricao: "Verbalizar letra a letra o que pode ser confundido.",
  },
  {
    nome: "Conversa Pré-Tarefa",
    descricao: "Alinhamento da equipe imediatamente antes de iniciar.",
  },
  {
    nome: "Checklist de auto-verificação",
    descricao: "Os 2 minutos de perguntas em voz alta antes de começar.",
  },
];
