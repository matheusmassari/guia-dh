import type { Avaliacao } from "../tipos";

export const avaliacaoDds: Avaliacao = {
  titulo: "Avaliação de DDS DH",
  revisao: "Revisão nº 2/2019",
  cabecalho: ["Área", "Data", "Líder do DDS", "Avaliado por"],
  itens: [
    {
      numero: 1,
      texto:
        "As salas de DDS possuem pôsteres relacionados às 10 armadilhas para o erro, Modos de Desempenho, Modelo WITH, Controles Críticos e afins.",
      max: 1,
    },
    {
      numero: 2,
      texto:
        "A turma discute as lições aprendidas do dia ou turno anterior, os PARE's, a necessidade de revisão de procedimento, near miss e afins.",
      max: 2,
    },
    {
      numero: 3,
      texto:
        "Há discussão sobre as tarefas do turno: condições de trabalho, itens críticos, restrições do número de pessoas, equipamentos e capacidades individuais. A equipe avalia armadilhas para o erro, modos de desempenho esperados e uso de ferramentas. O supervisor usa um quadro de DH para destacar armadilhas, critérios de parada e ferramentas.",
      max: 5,
    },
    {
      numero: 4,
      texto:
        "A tarefa de alto risco do turno é selecionada conjuntamente pela equipe, considerando não só os riscos mas também as armadilhas (pressão de tempo, novatos, distrações). Os empregados compreendem que ela exige participação da liderança na conversa pré-tarefa e na observação.",
      max: 4,
    },
    {
      numero: 5,
      texto:
        "O grupo discute e seleciona ferramentas além da conversa pré-tarefa (STAR, Passo-a-Passo, Comunicação em 3 vias, Parar e buscar ajuda) e identifica para quais outras tarefas elas deverão ser usadas.",
      max: 2,
    },
    {
      numero: 6,
      texto:
        "A liderança do grupo conversa sobre critérios de parada e o grupo é engajado ativamente na discussão.",
      max: 3,
    },
    {
      numero: 7,
      texto:
        "Mais de 75% do grupo participa ativamente das discussões e usa a linguagem de DH (armadilhas para o erro, modos de desempenho, ferramentas).",
      max: 3,
    },
    {
      numero: 8,
      texto:
        "Os riscos críticos são discutidos durante o DDS, bem como os respectivos controles críticos que serão utilizados na atividade.",
      max: 1,
    },
    {
      numero: 9,
      texto:
        "A quantidade máxima de participantes no DDS é de 12 pessoas. (Liderança que não faz parte da atividade e EHS não entram nessa conta.)",
      max: 1,
      bonus: true,
    },
    {
      numero: 10,
      texto: "Promotor de DH participou do DDS e contribuiu com o mesmo.",
      max: 1,
      bonus: true,
    },
  ],
  total: 23,
  regra:
    "Para notas iguais ou inferiores a 15 deve ser elaborado plano de ação, visando a expectativa mínima de 18 pontos para a equipe.",
};

export const avaliacaoCpt: Avaliacao = {
  titulo: "Avaliação de Conversa Pré-Tarefa",
  revisao: "Revisão nº 2/2019",
  cabecalho: ["Área", "Data", "Líder da Conversa", "Avaliado por"],
  itens: [
    {
      numero: 1,
      texto:
        "O líder consegue explicar o raciocínio para realizar uma conversa pré-tarefa, usando a linguagem de Desempenho Humano (modelo WITH).",
      max: 1,
    },
    {
      numero: 2,
      texto:
        "O líder conduz a conversa pré-tarefa usando o formulário próprio.",
      max: 1,
    },
    {
      numero: 3,
      texto:
        "Existe procedimento escrito para a tarefa de alto risco do dia, disponível para a equipe na frente de trabalho. Se existe, as etapas críticas foram identificadas e são usadas como pontos de discussão da CPT.",
      max: 2,
    },
    {
      numero: 4,
      texto:
        "Há discussão ampla das etapas críticas; as etapas específicas são acordadas e discutidas em detalhe pelo grupo; discute-se o que pode dar errado dentro de cada etapa crítica, bem como as medidas de controle e os critérios de parada.",
      max: 4,
    },
    {
      numero: 5,
      texto:
        'O líder e o grupo discutiram "O que pode dar errado?" e "O que de pior pode acontecer?".',
      max: 1,
    },
    {
      numero: 6,
      texto:
        "O líder identificou os critérios de parada — condições que parariam o trabalho. Foram acordados a partir das duas perguntas acima, discutidos em detalhe, e correlacionados com os critérios descritos no procedimento ou APR.",
      max: 4,
    },
    {
      numero: 7,
      texto:
        "Os perigos da tarefa foram assinalados e discutidos separadamente, com boa participação dos empregados (acima de 75%).",
      max: 3,
    },
    {
      numero: 8,
      texto:
        "Os participantes avaliam e discutem as potenciais armadilhas para o erro e os modos de desempenho de cada participante da tarefa.",
      max: 1,
    },
    {
      numero: 9,
      texto:
        "As medidas para controlar perigos, riscos e armadilhas foram apresentadas. As ferramentas de DH que podem ser usadas foram identificadas, discutidas e documentadas no formulário.",
      max: 2,
    },
    {
      numero: 10,
      texto:
        "É realizada análise do ambiente quanto aos riscos do entorno, com as respectivas medidas de controle. Os critérios de parada para esses riscos são discutidos durante a CPT.",
      max: 2,
    },
    {
      numero: 11,
      texto:
        "Os riscos críticos são discutidos durante a CPT, bem como os controles críticos adotados para cada risco. O que de pior pode acontecer é discutido durante a CPT.",
      max: 2,
    },
  ],
  total: 23,
  regra:
    "Para notas iguais ou inferiores a 18 deve ser elaborado plano de ação.",
};
