import type { Pagina, Secao } from "./tipos";

/**
 * Slugs em ASCII, sem acento — diferente do Google Sites original
 * (que usava "introdução", "queijo-suíço"). Com output: export cada rota vira
 * uma pasta em disco, e nomes acentuados/percent-encoded quebram em IIS e
 * SharePoint. Como o domínio muda de qualquer forma, manter o acento não
 * preservaria nenhum link existente.
 */
export const paginas: Pagina[] = [
  // Fundamentos
  {
    slug: "introducao",
    titulo: "Introdução",
    secao: "fundamentos",
    resumo:
      "O que é Desempenho Humano e por que não é senso comum.",
    termos: ["sistema", "pessoas", "programas", "processos", "SSMA", "RH"],
  },
  {
    slug: "principios",
    titulo: "Princípios",
    secao: "fundamentos",
    resumo: "As cinco premissas que sustentam todo o guia.",
    termos: ["valores", "reforço", "automotivação", "erros previsíveis"],
  },
  {
    slug: "conceitos",
    titulo: "Conceitos-chave",
    secao: "fundamentos",
    resumo:
      "Os números que mudam a forma de olhar para o erro, e a pirâmide de severidade.",
    termos: ["90%", "95%", "previsíveis", "pirâmide", "fatalidade"],
  },
  {
    slug: "definicoes",
    titulo: "Definições",
    secao: "fundamentos",
    resumo: "Vocabulário comum: erro, violação, barreira, condição latente.",
    termos: ["glossário", "precursores", "armadilhas", "gatilhos"],
  },
  {
    slug: "promotor",
    titulo: "Promotor / Coach",
    secao: "fundamentos",
    resumo: "Função e responsabilidades de quem dissemina DH na operação.",
    termos: ["coach", "DDS", "DMS", "kaizen", "bloco de notas"],
  },

  // Como o erro acontece
  {
    slug: "armadilhas",
    titulo: "Armadilhas para o Erro",
    secao: "erro",
    resumo: "As 10 principais armadilhas, agrupadas pelo efeito que produzem.",
    termos: ["precursores", "estresse", "pressão de tempo", "distração"],
  },
  {
    slug: "queijo-suico",
    titulo: "Queijo Suíço",
    secao: "erro",
    resumo:
      "Por que um incidente exige que as falhas de várias camadas se alinhem.",
    termos: ["Reason", "camadas", "barreiras", "defesas em profundidade"],
  },
  {
    slug: "modos-de-desempenho",
    titulo: "Modos de Desempenho",
    secao: "erro",
    resumo:
      "Habilidade, regras e conhecimento — e a taxa de erro de cada um.",
    termos: ["1:1000", "1:100", "1:2", "hábito", "Rasmussen"],
  },
  {
    slug: "gatilhos",
    titulo: "Gatilhos",
    secao: "erro",
    resumo: "Sinais escritos, físicos e verbais de que algo não está certo.",
    termos: ["sensação", "90% de certeza", "coçar a cabeça"],
  },
  {
    slug: "potencial-de-desvio",
    titulo: "Potencial de Desvio",
    secao: "erro",
    resumo: "Percepção de risco somada à chance de ser observado.",
    termos: ["consciente", "inconsciente", "regra 90/10", "atalho"],
  },

  // Ferramentas
  {
    slug: "ferramentas",
    titulo: "Ferramentas",
    secao: "ferramentas",
    resumo:
      "As oito armadilhas mais comuns e a ferramenta que defende de cada uma.",
    termos: ["STAR", "OOPPPS", "passo-a-passo", "comunicação em 3 vias"],
  },
  {
    slug: "modelo-with",
    titulo: "Modelo WITH",
    secao: "ferramentas",
    resumo:
      "Os quatro fatores que cercam quem executa a tarefa, com seus precursores.",
    termos: [
      "work environment",
      "individual capabilities",
      "task demands",
      "human nature",
    ],
  },
  {
    slug: "auto-avaliacao",
    titulo: "Auto-Avaliação",
    secao: "ferramentas",
    resumo: "O checklist de 2 minutos, em voz alta, antes de iniciar a tarefa.",
    termos: ["checklist", "o que pode dar errado", "etapas críticas"],
  },

  // Liderança e rotinas
  {
    slug: "supervisor",
    titulo: "Supervisor",
    secao: "lideranca",
    resumo: "Reconhecer, prever, planejar e comunicar antes que o erro ocorra.",
    termos: ["liderança", "critérios de parada", "observação de campo"],
  },
  {
    slug: "dds",
    titulo: "DDS",
    secao: "lideranca",
    resumo: "Formulário de avaliação do Diálogo Diário de Segurança.",
    termos: ["diálogo diário", "pontuação", "plano de ação", "coaching"],
  },
  {
    slug: "cpt",
    titulo: "CPT",
    secao: "lideranca",
    resumo: "Formulário de avaliação da Conversa Pré-Tarefa.",
    termos: ["conversa pré-tarefa", "pontuação", "critérios de parada"],
  },
  {
    slug: "observador",
    titulo: "Observador",
    secao: "lideranca",
    resumo:
      "Observação de campo: onde focar, o que registrar e como dar feedback.",
    termos: ["observação", "feedback", "tarefas de alto risco"],
  },

  // Aplicação
  {
    slug: "como-juntar-tudo",
    titulo: "Como Juntar Tudo",
    secao: "aplicacao",
    resumo:
      "O fluxo completo: planejar, executar com STAR e realimentar com lições aprendidas.",
    termos: ["fluxo", "OOPPPS", "PARE", "lições aprendidas"],
  },
  {
    slug: "controles-criticos",
    titulo: "Controles Críticos",
    secao: "aplicacao",
    resumo: "Os sete riscos fatais e os controles que precisam estar no lugar.",
    termos: [
      "altura",
      "espaço confinado",
      "energia",
      "içamento",
      "eletricidade",
      "química",
    ],
  },
  {
    slug: "investigacao",
    titulo: "Investigação",
    secao: "aplicacao",
    resumo: "As perguntas a fazer depois de um evento — sem procurar culpado.",
    termos: ["causa raiz", "evento", "por que fez sentido"],
  },

  // Sobre
  {
    slug: "versao",
    titulo: "Versão",
    secao: "sobre",
    resumo: "Origem do conteúdo e histórico desta publicação.",
    termos: ["2019-08", "changelog"],
  },
];

export const secoes: { chave: Secao; titulo: string; descricao: string }[] = [
  {
    chave: "fundamentos",
    titulo: "Fundamentos",
    descricao: "O que é DH e o vocabulário comum",
  },
  {
    chave: "erro",
    titulo: "Como o erro acontece",
    descricao: "Armadilhas, modos de desempenho e desvios",
  },
  {
    chave: "ferramentas",
    titulo: "Ferramentas",
    descricao: "O que usar para não errar",
  },
  {
    chave: "lideranca",
    titulo: "Liderança e rotinas",
    descricao: "Supervisor, DDS, CPT e observação",
  },
  {
    chave: "aplicacao",
    titulo: "Aplicação",
    descricao: "Juntando tudo no dia a dia",
  },
  { chave: "sobre", titulo: "Sobre", descricao: "Versão e origem" },
];

export function paginasDaSecao(secao: Secao): Pagina[] {
  return paginas.filter((p) => p.secao === secao);
}

export function acharPagina(slug: string): Pagina | undefined {
  return paginas.find((p) => p.slug === slug);
}

/** Página anterior e próxima, na ordem de leitura do guia. */
export function vizinhas(slug: string): {
  anterior?: Pagina;
  proxima?: Pagina;
} {
  const i = paginas.findIndex((p) => p.slug === slug);
  if (i === -1) return {};
  return { anterior: paginas[i - 1], proxima: paginas[i + 1] };
}
