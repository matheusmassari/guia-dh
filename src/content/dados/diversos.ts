/** Conteúdos em lista das demais páginas do guia. */

export const principios: string[] = [
  "Os valores organizacionais influenciam os comportamentos individuais.",
  "O desempenho é baseado em reforço e automotivação.",
  "As pessoas cometem erros — reconhecer isso é o ponto de partida.",
  "Situações com probabilidade de erro são previsíveis e evitáveis, mas somente se as reconhecermos.",
  "É possível evitar ocorrências entendendo as causas e colocando em prática as lições aprendidas.",
];

export const conceitosChave: { numero: string; texto: string }[] = [
  {
    numero: "90%",
    texto:
      "dos eventos são causados por algo que não é somente o indivíduo.",
  },
  {
    numero: "95%",
    texto:
      "das pessoas respondem de forma muito similar a um mesmo estímulo — somos previsíveis.",
  },
];

export const conceitoMomento =
  "As pessoas fazem o que fazem, no momento em que fazem, por motivos que fazem sentido para elas naquele momento. Se quisermos encontrar os direcionadores sistêmicos, precisamos descobrir por que fez sentido para elas naquele momento.";

/** Camadas do modelo de Reason, do perigo até a pessoa. */
export const camadasQueijo: string[] = [
  "Barreiras, Proteções e Controles de Engenharia",
  "Equipamentos e Dispositivos de Proteção",
  "Alarmes e Alertas",
  "Regras",
  "Treinamento",
  "Supervisor",
];

/** Pirâmide de severidade, da base ao topo. */
export const piramideSeveridade: { nivel: string; cor: string }[] = [
  { nivel: "Atos / Comportamento Inseguro", cor: "#0f9d58" },
  { nivel: "Evento Sem Lesão", cor: "#7cb342" },
  { nivel: "Primeiros Socorros", cor: "#fbc02d" },
  { nivel: "Tratamento Médico", cor: "#f57c00" },
  { nivel: "Afastamento / Restrição", cor: "#e64a19" },
  { nivel: "Fatalidade", cor: "#8e1a1a" },
];

export const promotor: string[] = [
  "Participar da reunião de DDS/DMS e orientar os supervisores sobre os aspectos de DH da reunião. O objetivo é que os supervisores listem as tarefas do dia e peçam aos funcionários que identifiquem armadilhas para o erro associadas a elas; a partir disso seleciona-se a tarefa de alto risco do dia e recomendam-se as ferramentas.",
  'Ser um professor na reunião: pergunte "o que é comunicação em 3 vias?" e, se não souberem, demonstre.',
  "Ser voluntário para coobservar a tarefa de alto risco do dia.",
  "Ajudar o supervisor e os funcionários com as Conversas Pré-Tarefa.",
  "Fornecer feedback, lembrando de incluir os aspectos positivos além das oportunidades.",
  "Participar de investigações de incidentes.",
  "Carregar e consultar rotineiramente o Guia de Bolso de Desempenho Humano.",
  "Ser voluntário para observar funcionários novos na função — não apenas os recém-contratados.",
  "Participar dos eventos Kaizen.",
  "Participar das revisões de procedimentos dos departamentos.",
  "Participar das reuniões programadas de Promotores e Coaches de DH, tanto da planta toda quanto das específicas dos departamentos.",
  "Melhorar o desempenho no nível da tarefa e das etapas da tarefa.",
  'Servir como "pessoa de contato" para perguntas, preocupações, orientação e instruções relacionadas a Desempenho Humano.',
  "Manter um bloco de notas com registros das reuniões de DH e compartilhar as histórias durante as reuniões mensais.",
];

export const supervisor: { acao: string; texto: string }[] = [
  {
    acao: "Reconheça e proteja",
    texto:
      "as pessoas contra as próprias armadilhas e os gatilhos para erros.",
  },
  {
    acao: "Preveja",
    texto: "onde a equipe tem maior probabilidade de ser mais vulnerável.",
  },
  {
    acao: "Planeje",
    texto:
      "para atingir os resultados desejados: as pessoas certas na tarefa certa, com o conhecimento e as habilidades necessárias, criando circunstâncias positivas em vez de esperar para reagir.",
  },
  {
    acao: "Comunique",
    texto:
      'vulnerabilidades e critérios de "parada" na conversa pré-tarefa.',
  },
  { acao: "Ensine o STAR", texto: "Parar, Pensar, Agir, Revisar." },
  { acao: "Promova adesão", texto: "aos procedimentos, passo a passo." },
  {
    acao: "Forneça orientação",
    texto:
      "em pontos de decisão críticos e incentive as pessoas a buscarem ajuda.",
  },
  {
    acao: "Use o Modelo WITH",
    texto:
      "para ajustar a tarefa às condições, garantindo que se adequem ao funcionário ou à equipe.",
  },
  { acao: "Foque", texto: "em observações de campo." },
  { acao: "Mantenha-se cauteloso", texto: "ao usar novas tecnologias." },
  {
    acao: "Remova",
    texto: "os componentes que aumentem o potencial de desvio.",
  },
  {
    acao: "Reforce as expectativas",
    texto: "de forma oportuna e com tato.",
  },
  { acao: "Elimine as fontes de erros", texto: "— não culpe." },
];

export const observador = {
  foco: [
    "Tarefas de alto risco conhecidas, relacionadas a protocolos críticos como EBTV, espaço confinado ou proteção de máquinas",
    "Condições que requerem permissão ou liberação para o trabalho (espaço confinado, acesso a telhado)",
    "Planos de segurança necessários (terceirizados, trabalho em linha viva)",
    "Riscos específicos do processo (contato com metal líquido, contato com produtos químicos)",
    "Riscos específicos de equipamentos (zona de queda vertical, abaixo de dispositivos de içamento)",
    "Situações com probabilidade de erro",
    "Novo no trabalho, tarefa realizada pela primeira vez ou não rotineira (menos de uma vez a cada 6 meses)",
    "Solução de problemas",
    "Horas extras",
  ],
  guia: [
    "Mencione o motivo para a observação",
    "Pergunte se as pessoas estão abertas a feedback",
    "Seja cortês e demonstre respeito",
    "Enderece as preocupações",
    "Escute atentamente e responda a perguntas",
    "Sugira contramedidas",
    "Registre de forma precisa e completa",
    "Esteja presente na Conversa Pré-Tarefa, se possível",
    "Permaneça tempo suficiente para observar os diversos aspectos da tarefa",
    "Verifique se o trabalho está sendo executado de forma adequada",
    "Verifique se a orientação correta está sendo usada corretamente",
    "Verifique se há condições inesperadas presentes e se estão sendo observadas",
    "Verifique se é necessário suporte ou recursos adicionais (remoção de barreiras)",
  ],
  procure: [
    "Situações com probabilidade de erro e barreiras falhas",
    "Precursores de erros",
    "Condições latentes",
  ],
  elementosChave: [
    "Certifique-se de estar em local seguro: fora da linha de fogo e sem representar distração para os trabalhadores",
    "Concentre-se nas ações das pessoas que você observa",
    "Concentre-se nas situações com probabilidade de erro, precursores e armadilhas",
    "Registre apenas o que você vê — não faça suposições",
  ],
};

export const autoAvaliacao: { pergunta: string; detalhe?: string }[] = [
  {
    pergunta: "Eu entendo a tarefa?",
    detalhe:
      "Se não tivermos certeza do que devemos fazer, não devemos iniciar a tarefa.",
  },
  {
    pergunta: "O que pode dar errado?",
    detalhe:
      "Como posso entrar em uma situação indesejada e o que vou fazer a respeito?",
  },
  {
    pergunta: "Qual é a pior coisa que pode acontecer?",
    detalhe:
      "Consequência significativa para as pessoas, para os equipamentos ou para o meio ambiente.",
  },
  {
    pergunta: "Há etapas críticas?",
    detalhe:
      "Ações irrecuperáveis que, se realizadas de forma incorreta, podem causar danos significativos às pessoas, ao equipamento, à qualidade ou ao ambiente.",
  },
  { pergunta: "Que situações de erros prováveis tenho?" },
  { pergunta: "Que ferramentas de redução de erros vou usar?" },
  { pergunta: "Que condições param esta tarefa?" },
  {
    pergunta: "Posso fazê-lo de forma segura?",
    detalhe: "Riscos, EPI — inclusive: posso me ferir ou ferir alguém?",
  },
  { pergunta: "Estou qualificado e pronto para iniciar o trabalho?" },
];

export const investigacao: string[] = [
  "Em suas próprias palavras, o que aconteceu?",
  "Você foi treinado para esta tarefa? Quando?",
  "Quais eram as condições ANTES do evento?",
  "Quais eram as condições DURANTE o evento?",
  "Quais eram as condições APÓS o evento?",
  "Quem esteve envolvido e quais foram suas ações durante o evento?",
  "Por que as pessoas acreditaram que as ações que estavam tomando eram a coisa certa a fazer naquele momento?",
  "Que fatores ou circunstâncias ambientais contribuíram para o evento?",
  "Se houve desvio de uma regra, norma ou expectativa, analise o evento usando o modelo de Potencial de Desvio (regra 90/10%).",
  "Havia elementos na tarefa que são mental ou fisicamente difíceis? Explique.",
  "Na sua percepção, qual era o risco nesta tarefa? A percepção da pessoa corresponde ao risco real?",
  "O potencial de ser observado foi um fator? A pessoa agiu sem se importar com quem via, ou tentou ocultar as ações?",
  "Outros empregados com qualificação similar teriam tomado ações similares sob condições similares? (Tendência ao desvio.)",
  "Determine em que modo de desempenho a pessoa estava para esta tarefa, neste momento.",
  "Identifique as armadilhas para o erro presentes e descreva o impacto no evento.",
  "Avalie, com o modelo WITH, se algum dos precursores de erros ou situações prováveis era aplicável ao evento.",
  "Quais ferramentas de redução de erros não foram usadas, ou foram usadas de forma ineficaz?",
  "Quais ferramentas poderiam ter sido usadas para reduzir a probabilidade deste evento, e como?",
  "Há evidência física, informação registrada ou documentação adicional da fábrica que possa ajudar na investigação ou avaliação do evento?",
];

/** Ramos do diagrama de Potencial de Desvio. */
export const potencialDesvio = {
  equacao: "Potencial para Desvios = Percepção de Risco + Observação",
  percepcao: [
    {
      titulo: "Consciente",
      itens: [
        "Simplesmente não cumpre a responsabilidade",
        "Questão pessoal de conformidade",
      ],
    },
    {
      titulo: "Inconsciente",
      itens: [
        "Regra errada",
        "Aplicar a regra com equívoco",
        "Tentar cumprir e tomar um atalho",
      ],
    },
    {
      titulo: "Dificuldade — Física",
      itens: [
        "Tarefas difíceis",
        "Tarefas desnecessárias",
        "Tarefas irracionais",
        "Fácil de desviar",
        "Contato com outra organização",
        "Ter de parar e fazer outra coisa",
      ],
    },
    {
      titulo: "Dificuldade — Mental",
      itens: [
        "Ensinada uma vez — deve lembrar agora",
        "Declarada antes — deve lembrar agora",
      ],
    },
    {
      titulo: "Consequência pessoal",
      itens: [
        "Incidente",
        "Perda financeira pessoal se descoberto",
        "Dano a equipamentos",
      ],
    },
    {
      titulo: "Consequência corporativa",
      itens: [
        "Perda financeira corporativa se descoberto",
        "Dano a equipamentos",
        "Causa-raiz e ações corretivas",
      ],
    },
  ],
  observacao: [
    {
      titulo: "Par (colega)",
      itens: [
        "Lembretes verbais",
        "Não-punitivo",
        "Nenhum envolvimento da supervisão",
      ],
    },
    {
      titulo: "Supervisor (ou subordinado)",
      itens: ["Não-punitivo", "Nenhum envolvimento gerencial"],
    },
  ],
  errosRegra: [
    { categoria: "Regra errada", natureza: "Problema da regra" },
    { categoria: "Aplicação incorreta", natureza: "Problema de informação" },
    {
      categoria: "Não atende",
      natureza: "Questão pessoal de conformidade",
    },
  ],
};

/** Etapas do fluxo "Como Juntar Tudo". */
export const fluxoCompleto = {
  planejamento: {
    fatores: [
      "Ambiente de Trabalho",
      "Demandas da Tarefa",
      "Capacidades Individuais",
      "Natureza Humana",
    ],
    dds: [
      "Perfil das tarefas",
      "Tarefas críticas",
      "Erros potenciais",
      "Modos de desempenho e armadilhas",
      "Riscos e consequências",
      "Camadas de proteção",
    ],
  },
  execucao: [
    {
      passo: "Tarefa dividida em passos",
      detalhe: "Passo 1 → Passo 2 → Passo 3, em modo baseado em regras.",
      taxa: "1:100",
    },
    {
      passo: "Aplicar STAR em cada passo",
      detalhe: "Parar, Pensar, Agir, Revisar.",
      taxa: "1:10.000",
    },
    {
      passo: "Checar OOPPPS",
      detalhe:
        "Está fora de procedimentos, parâmetros, processos ou da situação prevista?",
    },
    {
      passo: "PARE e busque ajuda",
      detalhe: "Você está em modo baseado em conhecimento.",
      taxa: "1:2 a 1:10",
    },
    { passo: "Achar a regra", detalhe: "Localize o procedimento aplicável." },
    {
      passo: "Seguir a regra passo a passo",
      detalhe: "De volta ao terreno seguro.",
      taxa: "1:1.000",
    },
  ],
  licoes: [
    "Observações de campo",
    "Revisar e atualizar",
  ],
};
