import Link from "next/link";
import { paginas, secoes } from "@/content/navegacao";
import { LogoEquatorial } from "@/components/ui";
import { IconeAviso, IconeEscudo, IconeFerramenta } from "@/components/icones";

export default function Home() {
  return (
    <div>
      <header className="mb-10">
        {/* <LogoEquatorial className="h-8" /> */}
        <span aria-hidden className="mt-5 block h-1 w-12 rounded-full bg-acento" />
        <p className="mt-4 text-sm font-bold tracking-wider text-marca uppercase">
          Desempenho Humano
        </p>
        <h1 className="mt-1 text-[2.2em] leading-tight font-bold text-balance">
          Guia de Bolso
        </h1>
        <p className="mt-3 text-[1.1em] text-pretty text-texto-suave">
          Reconhecer armadilhas, escolher a ferramenta certa e parar quando não
          se tem certeza. Feito para consulta rápida, no celular, em campo.
        </p>
      </header>

      <div className="mb-10 grid gap-3 sm:grid-cols-3">
        <Link
          href="/armadilhas/"
          className="rounded-xl border border-borda bg-superficie p-4 transition-colors hover:border-marca"
        >
          <span
            aria-hidden
            className="grid size-10 place-items-center rounded-lg bg-alerta-fundo"
          >
            <IconeAviso className="size-6 text-alerta" />
          </span>
          <span className="mt-3 block font-bold">10 Armadilhas</span>
          <span className="text-sm text-texto-suave">O que aumenta o erro</span>
        </Link>
        <Link
          href="/ferramentas/"
          className="rounded-xl border border-borda bg-superficie p-4 transition-colors hover:border-marca"
        >
          <span
            aria-hidden
            className="grid size-10 place-items-center rounded-lg bg-marca-suave"
          >
            <IconeFerramenta className="size-6 text-marca" />
          </span>
          <span className="mt-3 block font-bold">Ferramentas</span>
          <span className="text-sm text-texto-suave">STAR, OOPPPS, PARE</span>
        </Link>
        <Link
          href="/controles-criticos/"
          className="rounded-xl border border-borda bg-superficie p-4 transition-colors hover:border-marca"
        >
          <span
            aria-hidden
            className="grid size-10 place-items-center rounded-lg bg-marca-suave"
          >
            <IconeEscudo className="size-6 text-marca" />
          </span>
          <span className="mt-3 block font-bold">Controles Críticos</span>
          <span className="text-sm text-texto-suave">Os 7 riscos fatais</span>
        </Link>
      </div>

      <nav aria-label="Índice do guia" className="space-y-8">
        {secoes.map((secao) => {
          const itens = paginas.filter((p) => p.secao === secao.chave);
          if (itens.length === 0) return null;

          return (
            <section key={secao.chave}>
              <h2 className="text-[1.3em] font-bold">{secao.titulo}</h2>
              <p className="mb-3 text-sm text-texto-suave">
                {secao.descricao}
              </p>
              <ul className="divide-y divide-borda rounded-xl border border-borda bg-superficie">
                {itens.map((p) => (
                  <li key={p.slug}>
                    <Link
                      href={`/${p.slug}/`}
                      className="block px-4 py-3 hover:bg-superficie-2"
                    >
                      <span className="font-semibold">{p.titulo}</span>
                      <span className="mt-0.5 block text-[0.95em] text-pretty text-texto-suave">
                        {p.resumo}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </nav>
    </div>
  );
}
