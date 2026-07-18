/** Tipos do conteúdo do Guia de Bolso DH. */

export type Secao =
  | "fundamentos"
  | "erro"
  | "ferramentas"
  | "lideranca"
  | "aplicacao"
  | "sobre";

export interface Pagina {
  /** Slug da URL. Mantém o slug original do Google Sites, com acento. */
  slug: string;
  titulo: string;
  secao: Secao;
  /** Frase curta usada no índice, na busca e na meta description. */
  resumo: string;
  /** Texto adicional indexado pela busca e não visível na listagem. */
  termos?: string[];
}

export interface Armadilha {
  numero: number;
  titulo: string;
  /** Sinais de que a armadilha está presente. */
  gatilhos: string[];
  /** Ferramentas de defesa recomendadas. */
  defesas: string[];
}

export interface ModoDesempenho {
  nome: string;
  chave: "habilidade" | "regras" | "conhecimento";
  descricao: string;
  palavrasChave: string[];
  taxaErro: string;
  /** Erros por oportunidade — usado para dimensionar a barra comparativa. */
  errosPorMil: number;
}

export interface Acronimo {
  sigla: string;
  titulo: string;
  descricao: string;
  letras: { letra: string; termo: string; traducao?: string }[];
}

export interface Definicao {
  termo: string;
  texto: string;
  /** Observação em destaque, quando o original traz uma. */
  nota?: string;
}

export interface ControleCritico {
  risco: string;
  /** Emoji usado como marca visual do card; o original usa placas de sinalização. */
  icone: string;
  controles: string[];
}

export interface FatorWith {
  letra: string;
  nome: string;
  original: string;
  definicao: string;
  precursores: string[];
}

export interface ItemAvaliacao {
  numero: number;
  texto: string;
  max: number;
  bonus?: boolean;
}

export interface Avaliacao {
  titulo: string;
  revisao: string;
  cabecalho: string[];
  itens: ItemAvaliacao[];
  total: number;
  regra: string;
}
