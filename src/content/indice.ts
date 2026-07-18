import { paginas } from "./navegacao";
import { armadilhas, dezArmadilhas, gatilhos } from "./dados/armadilhas";
import { ferramentasComuns, modos, ooppps, safe, star } from "./dados/modos";
import { cpt as cptTexto, dds as ddsTexto } from "./dados/reunioes";
import { definicoes } from "./dados/definicoes";
import { camadasResponsabilidade, controlesCriticos } from "./dados/controles";
import { fatoresWith, pessoaCerta } from "./dados/with";
import { avaliacaoCpt, avaliacaoDds } from "./dados/avaliacoes";
import {
  autoAvaliacao,
  camadasQueijo,
  conceitoMomento,
  conceitosChave,
  fluxoCompleto,
  investigacao,
  observador,
  piramideSeveridade,
  potencialDesvio,
  principios,
  promotor,
  supervisor,
} from "./dados/diversos";

/**
 * Texto pesquisável por página. Montado a partir dos mesmos dados que a UI
 * renderiza, então o índice nunca fica dessincronizado do conteúdo.
 */
const corpo: Record<string, string[]> = {
  introducao: [
    "O Desempenho Humano é a maneira como as pessoas, os programas, os processos, o ambiente de trabalho, a organização e os equipamentos funcionam juntos como um sistema",
    "Desempenho Humano não é senso comum, não é um programa novo, é uma ciência",
    "contrário à intuição, exige compromisso com educação",
  ],
  principios: principios,
  conceitos: [
    ...conceitosChave.map((c) => `${c.numero} ${c.texto}`),
    conceitoMomento,
    ...piramideSeveridade.map((p) => p.nivel),
    "pirâmide DH é a ciência que nos mantém fora da pirâmide",
  ],
  definicoes: definicoes.map((d) => `${d.termo} ${d.texto} ${d.nota ?? ""}`),
  promotor: promotor,
  armadilhas: [
    ...dezArmadilhas.flatMap((g) => [g.efeito, ...g.itens]),
    "10 principais armadilhas para o erro precursores",
  ],
  "queijo-suico": [
    ...camadasQueijo,
    "modelo de Reason camadas de proteção falhas alinhadas incidente perigo",
  ],
  "modos-de-desempenho": modos.flatMap((m) => [
    m.nome,
    m.descricao,
    m.taxaErro,
    ...m.palavrasChave,
  ]),
  gatilhos: gatilhos.flatMap((g) => [g.categoria, ...g.itens]),
  "potencial-de-desvio": [
    potencialDesvio.equacao,
    ...potencialDesvio.percepcao.flatMap((r) => [r.titulo, ...r.itens]),
    ...potencialDesvio.observacao.flatMap((r) => [r.titulo, ...r.itens]),
    ...potencialDesvio.errosRegra.map((e) => `${e.categoria} ${e.natureza}`),
  ],
  ferramentas: [
    ...ferramentasComuns.map((f) => `${f.nome} ${f.descricao}`),
    ...armadilhas.flatMap((a) => [a.titulo, ...a.gatilhos, ...a.defesas]),
    star.sigla,
    star.titulo,
    ooppps.sigla,
    ...ooppps.letras.map((l) => `${l.termo} ${l.traducao}`),
  ],
  "modelo-with": [
    ...fatoresWith.flatMap((f) => [
      f.nome,
      f.original,
      f.definicao,
      ...f.precursores,
    ]),
    ...pessoaCerta.map((p) => `${p.titulo} ${p.texto}`),
  ],
  "auto-avaliacao": autoAvaliacao.map(
    (a) => `${a.pergunta} ${a.detalhe ?? ""}`,
  ),
  supervisor: supervisor.map((s) => `${s.acao} ${s.texto}`),
  dds: [
    avaliacaoDds.titulo,
    avaliacaoDds.regra,
    ...avaliacaoDds.itens.map((i) => i.texto),
    ddsTexto.intro,
    ...ddsTexto.dicas,
    ...ddsTexto.exemplos.map((e) => `${e.situacao} ${e.armadilhas}`),
    ddsTexto.sobrecarga.titulo,
    ddsTexto.sobrecarga.texto,
  ],
  cpt: [
    avaliacaoCpt.titulo,
    avaliacaoCpt.regra,
    ...avaliacaoCpt.itens.map((i) => i.texto),
    cptTexto.definicao,
    ...cptTexto.foco,
    ...cptTexto.dicas,
    ...cptTexto.condicoes,
    ...cptTexto.sempreDiscuta,
    ...cptTexto.perguntasLider,
    ...cptTexto.criteriosParada,
    ...safe.letras.map((l) => `${l.termo} ${l.traducao}`),
  ],
  observador: [
    ...observador.foco,
    ...observador.guia,
    ...observador.procure,
    ...observador.elementosChave,
  ],
  "como-juntar-tudo": [
    ...fluxoCompleto.planejamento.fatores,
    ...fluxoCompleto.planejamento.dds,
    ...fluxoCompleto.execucao.flatMap((e) => [e.passo, e.detalhe, e.taxa ?? ""]),
    ...fluxoCompleto.licoes,
  ],
  "controles-criticos": [
    ...controlesCriticos.flatMap((c) => [c.risco, ...c.controles]),
    ...camadasResponsabilidade.flatMap((c) => [
      c.papel,
      c.responsabilidade,
      c.ferramenta,
    ]),
  ],
  investigacao: investigacao,
  versao: ["versão 2019-08 origem do conteúdo Google Sites"],
};

export interface EntradaIndice {
  slug: string;
  titulo: string;
  secao: string;
  resumo: string;
  /** Já normalizado — a busca compara sem acento e em minúsculas. */
  busca: string;
}

/** Remove acentos para que "principios" encontre "princípios". */
export function normalizar(s: string): string {
  return s
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();
}

export const indice: EntradaIndice[] = paginas.map((p) => ({
  slug: p.slug,
  titulo: p.titulo,
  secao: p.secao,
  resumo: p.resumo,
  busca: normalizar(
    [p.titulo, p.resumo, ...(p.termos ?? []), ...(corpo[p.slug] ?? [])].join(
      " ",
    ),
  ),
}));

export interface Resultado extends EntradaIndice {
  pontos: number;
}

/**
 * Busca por AND de termos: todos precisam aparecer. Pontua título acima de
 * resumo, e resumo acima de corpo, para o resultado mais óbvio vir primeiro.
 */
export function buscar(consulta: string, limite = 8): Resultado[] {
  const termos = normalizar(consulta.trim()).split(/\s+/).filter(Boolean);
  if (termos.length === 0) return [];

  return indice
    .map((e) => {
      const tituloNorm = normalizar(e.titulo);
      const resumoNorm = normalizar(e.resumo);

      let pontos = 0;
      for (const t of termos) {
        if (!e.busca.includes(t)) return { ...e, pontos: 0 };
        if (tituloNorm.includes(t)) pontos += 10;
        else if (resumoNorm.includes(t)) pontos += 4;
        else pontos += 1;
      }
      if (tituloNorm.startsWith(termos[0])) pontos += 5;
      return { ...e, pontos };
    })
    .filter((r) => r.pontos > 0)
    .sort((a, b) => b.pontos - a.pontos)
    .slice(0, limite);
}
