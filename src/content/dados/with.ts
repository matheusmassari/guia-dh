import type { FatorWith } from "../tipos";

/**
 * WITH vem do inglês: Work environment, Individual capabilities,
 * Task demands, Human nature.
 */
export const fatoresWith: FatorWith[] = [
  {
    letra: "W",
    nome: "Ambiente de Trabalho",
    original: "Work environment",
    definicao:
      "Influências gerais sobre o desempenho da tarefa, relacionadas às condições do local de trabalho, organizacionais e culturais.",
    precursores: [
      "Distrações e interrupções",
      "Mudanças ou saída da rotina",
      "Telas ou controles confusos",
      'Instrumentação de "compensação" ou fora de serviço',
      "Resposta oculta do sistema ou equipamento",
      "Condições inesperadas do equipamento",
      "Falta de indicação alternativa",
      "Conflito de personalidade",
    ],
  },
  {
    letra: "I",
    nome: "Capacidades Individuais",
    original: "Individual capabilities",
    definicao:
      "Capacidades mentais, físicas e emocionais únicas de uma pessoa específica com relação a uma tarefa específica.",
    precursores: [
      "Falta de familiaridade com a tarefa; novato",
      "Falta de conhecimento (modelo mental falho)",
      "Novas técnicas não usadas antes",
      "Hábitos de comunicação imprecisos",
      "Falta de proficiência; inexperiência",
      "Capacidade limitada de solução de problemas",
      "Atitudes inseguras",
      "Doença, fadiga ou saúde precária",
    ],
  },
  {
    letra: "T",
    nome: "Demandas da Tarefa",
    original: "Task demands",
    definicao:
      "Requisitos mentais, físicos ou de equipe de uma tarefa ou evolução.",
    precursores: [
      "Pressão do tempo (com pressa)",
      "Grande carga de trabalho (exige muita memória)",
      "Ações simultâneas e múltiplas",
      "Ações repetitivas; monotonia",
      "Ações irreversíveis",
      "Requisitos de interpretação",
      "Objetivos, papéis e responsabilidades não claros",
      "Falta de normas ou normas não claras",
    ],
  },
  {
    letra: "H",
    nome: "Natureza Humana",
    original: "Human nature",
    definicao:
      "Características genéricas de cada ser humano que tornam as pessoas vulneráveis a erros sob determinadas condições.",
    precursores: [
      "Estresse",
      "Padrões de hábitos",
      "Suposições",
      "Complacência e excesso de confiança",
      "Atitude mental (intenções)",
      "Percepção imprecisa dos riscos",
      "Atalhos ou predisposições mentais",
      "Memória de curto prazo limitada",
    ],
  },
];

export const planejamento = {
  incluir: [
    "Descrições das tarefas (ordens de trabalho, procedimentos)",
    "Interfaces e comunicação",
    'Resultados desejados e critérios de "parada" da tarefa',
  ],
  programar: [
    "Capacidades das pessoas",
    "Qualificações e certificações",
    "Tempo",
  ],
};

export const pessoaCerta: { titulo: string; texto: string }[] = [
  {
    titulo: "Nesta tarefa e neste momento",
    texto:
      "Certifique-se da existência do conhecimento, das capacidades e das habilidades básicas. Considere habilidades especializadas, como entrada em espaço confinado, operação de equipamentos móveis, proteção respiratória ou uso de equipamentos de teste de tensão.",
  },
  {
    titulo: "Considere a experiência passada",
    texto:
      "Nesta tarefa ou equipamento, e em tarefas similares com riscos ou complexidade parecidos. Para tarefa rara ou realizada pela primeira vez: a pessoa será um recurso útil ou apenas mais um elemento que contribuirá para o excesso de confiança?",
  },
  {
    titulo: "Considere o estado físico e mental atual",
    texto:
      "Fatores de horário estendido ou de turno, primeiro dia de trabalho depois de mais de 4 dias de folga, e fatores pessoais que sinalizem aumento de estresse ou distração.",
  },
];
