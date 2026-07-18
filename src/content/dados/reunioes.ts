/**
 * Conteúdo textual das páginas DDS e CPT — orientações que acompanham os
 * formulários de avaliação e que não estão nas imagens.
 */

export const dds = {
  intro:
    "Use as armadilhas para o erro para ajudar o grupo a identificar a Tarefa de Alto Risco do Dia (TARD). Evite usar condições para selecionar a tarefa.",
  dicas: [
    "A TARD pode estar relacionada à produção, à segurança, à confiabilidade e/ou à qualidade.",
    "Ajude a equipe a prever onde há mais probabilidade de cometer erros e enganos — não somente de sofrer lesões.",
    "Use os cartazes, banners ou quadros de Desempenho Humano para ajudar a identificar as armadilhas para o erro associadas às tarefas prestes a serem executadas.",
    "Quanto mais armadilhas para o erro identificadas em uma tarefa, maiores as chances de acontecerem erros — deixe as armadilhas direcionarem a escolha da TARD.",
  ],
  exemplos: [
    {
      situacao: "Pessoal insuficiente",
      armadilhas: "Grande carga de trabalho",
    },
    {
      situacao: "Tarefa anual",
      armadilhas:
        "Tarefa não frequente ou realizada pela primeira vez; novo na tarefa",
    },
    {
      situacao: "Novo funcionário no departamento",
      armadilhas:
        "Tarefa não frequente ou realizada pela primeira vez; novo na tarefa; distração",
    },
    { situacao: "Fim de turno", armadilhas: "Distração; pressão do tempo" },
    {
      situacao: "Problemas com um equipamento",
      armadilhas: "Estresse; grande carga de trabalho; frustração",
    },
    {
      situacao: "Atraso na produção",
      armadilhas: "Pressão de tempo; estresse",
    },
    {
      situacao: "Equipe mostra sinais de excesso de confiança",
      armadilhas:
        '"Já fiz isso antes, só que diferente"; "não se preocupe comigo, vou cuidar disso"; "trabalho há 10 anos nesta área"',
    },
  ],
  sobrecarga: {
    titulo: "Evite a sobrecarga mental",
    texto:
      "Você está sobrecarregando seus funcionários com instruções verbais? Se uma atribuição ou tarefa tiver muitos detalhes: peça que usem a comunicação em 3 vias, e/ou escreva as informações e entregue-as a eles.",
  },
};

export const cpt = {
  definicao:
    "Reuniões realizadas antes do início de uma tarefa, que ajudam a assegurar que o trabalho seja realizado de forma segura, a melhorar a prevenção de fatalidades, lesões e incidentes, e a reduzir o retrabalho.",
  foco: [
    "Etapas esperadas do trabalho da equipe",
    'Operações "a montante" e "a jusante" (antes e depois)',
    "Perigos associados à tarefa",
    "Armadilhas para o erro e condições de trabalho",
    "Procedimentos de trabalho envolvidos",
    "Recursos e equipamentos necessários",
    "Criar foco para realizar o trabalho de forma eficiente e segura",
  ],
  dicas: [
    "Realize a conversa no local em que a tarefa será executada.",
    "Dê a cada membro da equipe uma cópia em branco da CPT, para que todos possam acompanhar e participar.",
    "Envolva a equipe: peça que digam quais perigos, contramedidas e armadilhas para o erro estão presentes.",
    'Quando derem uma resposta, SEMPRE responda perguntando "Como?" e "Onde?". Se alguém aponta risco de queda, essas perguntas fazem detalhar onde e como o risco está presente.',
    "Discuta o uso de outras ferramentas de DH: STAR, comunicação em 3 vias, Passo-a-Passo, PARE e busque ajuda.",
    "SEMPRE discuta os critérios de parada — peça exemplos de quando eles parariam a tarefa — e registre-os no formulário.",
    "SEMPRE tente concluir a CPT no campo, pouco antes do início da tarefa. Evite fazer no início do dia uma CPT para trabalho que só ocorrerá no fim do turno.",
    "Lembre-se: ESTA pessoa, NESTA tarefa, NESTE momento. Foque no nível da tarefa, não no trabalho do dia inteiro.",
    "SEMPRE tenha o procedimento em mãos, se existir.",
  ],
  condicoes: [
    "Ambiente onde as distrações são minimizadas",
    "Face a face, permitindo a comunicação em três vias",
    "Uma oportunidade para testar se existem mal-entendidos",
  ],
  sempreDiscuta: [
    "Etapas críticas: uma ação irrecuperável que, se realizada de forma incorreta, pode resultar em danos significativos às pessoas, à qualidade, ao meio ambiente ou ao equipamento",
    "Etapas e resultados esperados do trabalho",
    "Riscos associados à tarefa",
    "Contramedidas",
    "Armadilhas para o erro",
    "Procedimentos necessários para o trabalho",
    "Precauções especiais",
    "Fonte de energia que precisa de controle",
    "EPIs — Equipamento de Proteção Individual",
    "Condições da tarefa",
    "Critérios de PARADA",
  ],
  perguntasLider: [
    "Vocês já realizaram esta tarefa antes?",
    "Vocês foram treinados para realizar esta tarefa?",
    "Com que frequência vocês realizam esta tarefa?",
    "Vocês têm dúvidas ou preocupações sobre os riscos potenciais ou o método de trabalho?",
  ],
  criteriosParada: [
    "Solucionando problemas em uma situação com a qual você não está familiarizado",
    "Quando houver orientação de trabalho vaga ou precária",
    "Quando não houver qualquer procedimento ou processo estabelecido",
    "Você perdeu a noção de onde está em meio a uma série ou sequência de etapas",
    "Quando houver imprecisões técnicas",
    "Quando um sistema deveria estar com energia zero, mas ainda está pressurizado ou energizado",
    "Você tem que ir além de uma barreira ou área demarcada para executar uma tarefa necessária",
    "Uma etapa não faz sentido ou não gera o resultado esperado",
    "Quando algum item foi reprovado na inspeção ou checklist",
  ],
};
