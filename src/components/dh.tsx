import type {
  Acronimo,
  Armadilha,
  Avaliacao,
  ControleCritico,
  ModoDesempenho,
} from "@/content/tipos";
import { Cartao } from "./ui";

/** Armadilha → gatilhos → defesa. Substitui as 3 colunas ilegíveis do original. */
export function ArmadilhaCard({ a }: { a: Armadilha }) {
  return (
    <Cartao className="quebra-evitar">
      <div className="flex items-start gap-3">
        <span
          aria-hidden
          className="grid size-9 shrink-0 place-items-center rounded-lg bg-alerta-fundo text-base font-bold text-alerta"
        >
          {a.numero}
        </span>
        <h3 className="pt-1 text-[1.1em] leading-snug font-bold text-balance">
          {a.titulo}
        </h3>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <p className="mb-2 text-xs font-bold tracking-wide text-texto-suave uppercase">
            Gatilhos
          </p>
          <ul className="space-y-1.5 text-[0.95em]">
            {a.gatilhos.map((g, i) => (
              <li key={i} className="flex gap-2">
                <span aria-hidden className="text-alerta">
                  ▸
                </span>
                <span className="text-pretty">{g}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-lg bg-seguro-fundo p-3">
          <p className="mb-2 text-xs font-bold tracking-wide text-seguro uppercase">
            Ferramenta de defesa
          </p>
          <ul className="space-y-1.5 text-[0.95em] font-medium">
            {a.defesas.map((d, i) => (
              <li key={i} className="flex gap-2">
                <span aria-hidden className="text-seguro">
                  ✓
                </span>
                <span className="text-pretty">{d}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Cartao>
  );
}

/**
 * Os 3 modos com a taxa de erro em destaque. A comparação entre as taxas
 * (1:1.000 vs 1:2) é o ponto pedagógico e se perdia no texto corrido.
 */
export function ModoCard({ m }: { m: ModoDesempenho }) {
  const tom = {
    habilidade: {
      barra: "bg-seguro",
      texto: "text-seguro",
      fundo: "bg-seguro-fundo",
    },
    regras: {
      barra: "bg-alerta",
      texto: "text-alerta",
      fundo: "bg-alerta-fundo",
    },
    conhecimento: {
      barra: "bg-perigo",
      texto: "text-perigo",
      fundo: "bg-perigo-fundo",
    },
  }[m.chave];

  // Escala logarítmica: 1 e 500 erros/mil não cabem lado a lado em escala linear.
  const largura = `${Math.max(6, (Math.log10(m.errosPorMil) + 1) * 33)}%`;

  return (
    <Cartao>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="text-[1.1em] font-bold">{m.nome}</h3>
        <span
          className={`rounded-md px-2 py-0.5 text-sm font-bold tabular-nums ${tom.fundo} ${tom.texto}`}
        >
          {m.taxaErro}
        </span>
      </div>

      <p className="mt-2 text-pretty text-texto-suave">{m.descricao}</p>

      <div
        className="mt-3 h-2 overflow-hidden rounded-full bg-superficie-2"
        role="img"
        aria-label={`Taxa de erro ${m.taxaErro}`}
      >
        <div className={`h-full rounded-full ${tom.barra}`} style={{ width: largura }} />
      </div>

      <ul className="mt-4 space-y-1.5 text-[0.95em]">
        {m.palavrasChave.map((p, i) => (
          <li key={i} className="flex gap-2">
            <span aria-hidden className={tom.texto}>
              ▸
            </span>
            <span className="text-pretty">{p}</span>
          </li>
        ))}
      </ul>
    </Cartao>
  );
}

/** STAR e OOPPPS: o original quebrava esses acrônimos letra a letra. */
export function AcronimoCard({ a }: { a: Acronimo }) {
  return (
    <Cartao>
      <h3 className="text-[1.2em] font-bold">
        <span className="tracking-wider text-marca">{a.sigla}</span>{" "}
        <span className="font-normal text-texto-suave">— {a.titulo}</span>
      </h3>
      <p className="mt-2 text-pretty text-texto-suave">{a.descricao}</p>

      <ul className="mt-4 space-y-2">
        {a.letras.map((l, i) => (
          <li key={i} className="flex items-baseline gap-3">
            <span
              aria-hidden
              className="grid size-8 shrink-0 place-items-center rounded-md bg-marca text-base font-bold text-white"
            >
              {l.letra}
            </span>
            <span>
              <span className="font-semibold">{l.termo}</span>
              {l.traducao && (
                <span className="text-texto-suave"> — {l.traducao}</span>
              )}
            </span>
          </li>
        ))}
      </ul>
    </Cartao>
  );
}

export function ControleCard({ c }: { c: ControleCritico }) {
  return (
    <Cartao className="border-t-4 border-t-alerta">
      <h3 className="flex items-center gap-2 text-[1.1em] font-bold">
        <span aria-hidden className="text-2xl">
          {c.icone}
        </span>
        {c.risco}
      </h3>
      <ul className="mt-3 space-y-2 text-[0.95em]">
        {c.controles.map((x, i) => (
          <li key={i} className="flex gap-2">
            <span aria-hidden className="text-seguro">
              ✓
            </span>
            <span className="text-pretty">{x}</span>
          </li>
        ))}
      </ul>
    </Cartao>
  );
}

/** Modelo de Reason em CSS: camadas com furos que se alinham. */
export function QueijoSuico({ camadas }: { camadas: string[] }) {
  return (
    <div className="my-6">
      <div className="rolagem-x rounded-xl border border-borda bg-superficie p-4">
        <div className="flex min-w-[34rem] items-stretch gap-2">
          <div className="flex flex-col justify-center pr-2 text-right">
            <span className="text-sm font-bold text-perigo">PERIGO</span>
            <span aria-hidden className="text-2xl text-perigo">
              →
            </span>
          </div>

          {camadas.map((camada, i) => (
            <div key={camada} className="flex flex-1 flex-col items-center gap-2">
              <div className="relative h-32 w-full rounded-lg border-2 border-borda bg-superficie-2">
                {/* O furo desce a cada camada: é o alinhamento que gera o incidente. */}
                <span
                  aria-hidden
                  className="absolute left-1/2 size-5 -translate-x-1/2 rounded-full bg-perigo"
                  style={{ top: `${12 + i * 14}%` }}
                />
                <span
                  aria-hidden
                  className="absolute left-1/2 size-4 -translate-x-1/2 rounded-full bg-borda"
                  style={{ top: `${62 - i * 6}%` }}
                />
              </div>
              <span className="text-center text-xs leading-tight text-texto-suave">
                {camada}
              </span>
            </div>
          ))}

          <div className="flex flex-col justify-center pl-2">
            <span aria-hidden className="text-2xl text-perigo">
              →
            </span>
            <span className="text-sm font-bold text-perigo">INCIDENTE</span>
          </div>
        </div>
      </div>

      <p className="mt-2 flex items-center gap-2 text-sm text-texto-suave">
        <span aria-hidden className="inline-block size-3 rounded-full bg-perigo" />
        Falhas nas camadas de proteção
      </p>
    </div>
  );
}

export function Piramide({
  niveis,
}: {
  niveis: { nivel: string; cor: string }[];
}) {
  // Renderizada do topo para a base, mas os dados vêm da base para o topo.
  const doTopo = [...niveis].reverse();
  return (
    <div className="my-6 space-y-1">
      {doTopo.map((n, i) => {
        const largura = 40 + (i / (doTopo.length - 1)) * 60;
        return (
          <div key={n.nivel} className="flex justify-center">
            <div
              className="rounded px-3 py-2 text-center text-sm font-semibold text-white"
              style={{ width: `${largura}%`, background: n.cor }}
            >
              {n.nivel}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/** Formulários de DDS e CPT: tabela no desktop, cards empilhados no celular. */
export function TabelaAvaliacao({ a }: { a: Avaliacao }) {
  return (
    <div className="my-6">
      <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-texto-suave">
        <span className="font-semibold">{a.revisao}</span>
        <span>Preencher: {a.cabecalho.join(" · ")}</span>
      </div>

      {/* Celular: cards. */}
      <div className="space-y-3 sm:hidden">
        {a.itens.map((item) => (
          <div
            key={item.numero}
            className="quebra-evitar rounded-lg border border-borda bg-superficie p-3"
          >
            <div className="flex items-start justify-between gap-3">
              <span className="text-sm font-bold text-marca">
                {item.numero}
                {item.bonus && (
                  <span className="ml-1 rounded bg-marca-suave px-1 text-[0.7rem] text-marca">
                    bônus
                  </span>
                )}
              </span>
              <span className="shrink-0 rounded bg-superficie-2 px-2 py-0.5 text-sm font-bold tabular-nums">
                máx {item.max}
              </span>
            </div>
            <p className="mt-1.5 text-[0.95em] text-pretty">{item.texto}</p>
          </div>
        ))}
      </div>

      {/* Desktop: tabela. */}
      <div className="rolagem-x hidden rounded-lg border border-borda sm:block">
        <table className="w-full border-collapse text-[0.95em]">
          <caption className="sr-only">{a.titulo}</caption>
          <thead>
            <tr className="bg-superficie-2 text-left">
              <th scope="col" className="w-12 px-3 py-2 font-bold">
                #
              </th>
              <th scope="col" className="px-3 py-2 font-bold">
                Item
              </th>
              <th scope="col" className="w-24 px-3 py-2 text-right font-bold">
                Máximo
              </th>
            </tr>
          </thead>
          <tbody>
            {a.itens.map((item) => (
              <tr key={item.numero} className="border-t border-borda">
                <td className="px-3 py-2.5 align-top font-bold text-marca tabular-nums">
                  {item.numero}
                </td>
                <td className="px-3 py-2.5 align-top text-pretty">
                  {item.bonus && (
                    <span className="mr-2 rounded bg-marca-suave px-1.5 py-0.5 text-xs font-semibold text-marca">
                      bônus
                    </span>
                  )}
                  {item.texto}
                </td>
                <td className="px-3 py-2.5 text-right align-top font-bold tabular-nums">
                  {item.max}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="border-t-2 border-borda bg-superficie-2">
              <td colSpan={2} className="px-3 py-2 text-right font-bold">
                Pontuação máxima
              </td>
              <td className="px-3 py-2 text-right font-bold tabular-nums">
                {a.total}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>

      <p className="mt-4 rounded-r-lg border-l-4 border-perigo bg-perigo-fundo px-4 py-3 text-[0.95em] font-medium">
        {a.regra}
      </p>
    </div>
  );
}
