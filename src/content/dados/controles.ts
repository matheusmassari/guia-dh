import type { ControleCritico } from "../tipos";

/** Os sete riscos fatais e seus controles críticos. */
export const controlesCriticos: ControleCritico[] = [
  {
    risco: "Trabalho em Altura",
    icone: "altura",
    controles: [
      "100% do tempo com o cinto de segurança ancorado em ponto certificado",
      "Barreira física de prevenção de quedas (guarda-corpo, limitador de acesso)",
    ],
  },
  {
    risco: "Espaço Confinado",
    icone: "confinado",
    controles: [
      "Plano de controle de energia e EBTV",
      "Plano de ventilação / exaustão de acordo com a tarefa",
      "Teste de atmosfera e monitoramento contínuo",
      "Controle e barreiras físicas dos pontos de acesso (entrada, saída e janela de visita)",
    ],
  },
  {
    risco: "Liberação de Energia Inesperada",
    icone: "energia",
    controles: [
      "Plano de controle de energia e EBTV",
      "EPI específico para a tarefa",
      "Teste de espessura mínima antes da soldagem em equipamentos fora do estado de energia zero",
      "Instalação de dispositivos de controle de energia",
      "Isolamento de área (água de alta pressão)",
      "Integridade física das mangueiras (transferência de água com alta pressão ou materiais perigosos)",
      "Dispositivo de parada de emergência funcionando (água de alta pressão)",
    ],
  },
  {
    risco: "Içamento de Carga",
    icone: "icamento",
    controles: [
      "Pessoas fora do raio de ação da carga",
      "Isolamento na área de içamento",
      "Integridade mecânica do equipamento e dispositivos de içamento",
      "Inspeção pré-operacional do guindaste, munck, ponte rolante ou talha",
      "Guindastes e muncks operando em solo com condição estável",
    ],
  },
  {
    risco: "Equipamentos Móveis",
    icone: "movel",
    controles: [
      "Estacionamento estabilizado e uso de calços",
      "Isolamento da área de trabalho",
      "Área segura para pessoas na área de trabalho",
      "Regra de 4 metros (10 m para equipamentos pesados nas áreas dos Lagos)",
      "Segregação de pedestres e veículos",
      "Uso do cinto de segurança",
    ],
  },
  {
    risco: "Contato com Eletricidade",
    icone: "eletricidade",
    controles: [
      "Uso de dispositivos de proteção do sistema elétrico (relé de proteção, disjuntores e outros que garantam a desconexão da fonte quando a proteção atuar)",
      "Uso de EPIs para trabalhos com eletricidade",
      "Desenergizado, etiquetado, bloqueado, testado e verificado",
      "Verificar a integridade dos equipamentos elétricos portáteis",
      "Para equipamentos elétricos portáteis, sempre utilizar o DDR testado",
    ],
  },
  {
    risco: "Queimadura Química",
    icone: "quimico",
    controles: [
      "Plano de controle de energia e EBTV",
      "EPI para proteção contra exposição química",
    ],
  },
];

/** Quem responde pelo quê na verificação dos controles críticos. */
export const camadasResponsabilidade: {
  papel: string;
  responsabilidade: string;
  ferramenta: string;
}[] = [
  {
    papel: "Operador / Manutenção / Contratado",
    responsabilidade:
      "Identifica tarefas com possibilidade de fatalidade (Perigos C6 + 1) e garante que os controles críticos estejam implementados antes de iniciar o trabalho.",
    ferramenta: "DDS e Conversa Pré-Tarefa (CPT)",
  },
  {
    papel: "Supervisor / Líder de equipe",
    responsabilidade:
      "Verifica se os controles estão implementados e se são eficazes.",
    ferramenta: "Check list de verificação de campo",
  },
  {
    papel: "Gerente / Superintendente",
    responsabilidade:
      "Responsabiliza-se pelo risco e avalia os controles por meio de verificação agendada na área de trabalho e no campo.",
    ferramenta: "Check list de verificação de campo",
  },
  {
    papel: "Gerente da localidade / da unidade",
    responsabilidade:
      "Responsabiliza-se pelo risco e avalia os controles para toda a planta.",
    ferramenta: "Check list de verificação de campo",
  },
];
