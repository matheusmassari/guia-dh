"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { paginas, secoes } from "@/content/navegacao";
import { buscar, type Resultado } from "@/content/indice";
import { LogoEquatorial } from "./ui";
import { IconeFechar, IconeLua, IconeMenu, IconeSol } from "./icones";

function useFecharAoNavegar(fechar: () => void) {
  const caminho = usePathname();
  const primeiro = useRef(true);
  useEffect(() => {
    if (primeiro.current) {
      primeiro.current = false;
      return;
    }
    fechar();
    // `fechar` é recriada a cada render; só a mudança de rota deve disparar.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [caminho]);
}

function TemaToggle() {
  // `null` = ainda seguindo o sistema (nenhuma escolha salva).
  const [tema, setTema] = useState<"claro" | "escuro" | null>(null);
  const [sistemaEscuro, setSistemaEscuro] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    setSistemaEscuro(mq.matches);
    const aoMudar = (e: MediaQueryListEvent) => setSistemaEscuro(e.matches);
    mq.addEventListener("change", aoMudar);

    const salvo = localStorage.getItem("tema");
    if (salvo === "claro" || salvo === "escuro") setTema(salvo);

    return () => mq.removeEventListener("change", aoMudar);
  }, []);

  // Aparência efetiva agora: a escolha salva vence; sem escolha, segue o sistema.
  const efetivoEscuro = tema ? tema === "escuro" : sistemaEscuro;

  function alternar() {
    // Alterna sempre em relação ao que está na tela, então cada clique inverte
    // de fato — sem o passo "morto" que existia no ciclo de três estados.
    const proximo = efetivoEscuro ? "claro" : "escuro";
    setTema(proximo);
    localStorage.setItem("tema", proximo);
    document.documentElement.setAttribute("data-tema", proximo);
  }

  const rotulo = efetivoEscuro ? "escuro" : "claro";
  const IconeTema = efetivoEscuro ? IconeLua : IconeSol;

  return (
    <button
      type="button"
      onClick={alternar}
      className="grid size-11 place-items-center rounded-lg border border-borda bg-superficie text-marca hover:bg-superficie-2"
      aria-label={`Tema ${rotulo}. Clique para alternar.`}
      title={`Tema: ${rotulo}`}
    >
      <IconeTema className="size-5" />
    </button>
  );
}

function Busca({ aoNavegar }: { aoNavegar?: () => void }) {
  const [termo, setTermo] = useState("");
  const [resultados, setResultados] = useState<Resultado[]>([]);
  const [aberto, setAberto] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setResultados(termo.trim().length >= 2 ? buscar(termo) : []);
  }, [termo]);

  useEffect(() => {
    function aoClicarFora(e: MouseEvent) {
      if (!containerRef.current?.contains(e.target as Node)) setAberto(false);
    }
    document.addEventListener("mousedown", aoClicarFora);
    return () => document.removeEventListener("mousedown", aoClicarFora);
  }, []);

  function limpar() {
    setTermo("");
    setAberto(false);
    aoNavegar?.();
  }

  return (
    <div ref={containerRef} className="relative">
      <label htmlFor="busca" className="sr-only">
        Buscar no guia
      </label>
      <input
        id="busca"
        type="search"
        value={termo}
        onChange={(e) => {
          setTermo(e.target.value);
          setAberto(true);
        }}
        onFocus={() => setAberto(true)}
        onKeyDown={(e) => e.key === "Escape" && setAberto(false)}
        placeholder="Buscar no guia…"
        autoComplete="off"
        className="w-full rounded-lg border border-borda bg-superficie px-3 py-2.5 text-base placeholder:text-texto-suave"
      />

      {aberto && termo.trim().length >= 2 && (
        <div className="absolute inset-x-0 top-full z-50 mt-1 max-h-80 overflow-y-auto rounded-lg border border-borda bg-superficie shadow-[var(--sombra)]">
          {resultados.length === 0 ? (
            <p className="px-3 py-3 text-sm text-texto-suave">
              Nada encontrado para “{termo}”.
            </p>
          ) : (
            <ul>
              {resultados.map((r) => (
                <li key={r.slug} className="border-b border-borda last:border-0">
                  <Link
                    href={`/${r.slug}/`}
                    onClick={limpar}
                    className="block px-3 py-2.5 hover:bg-superficie-2"
                  >
                    <span className="font-semibold">{r.titulo}</span>
                    <span className="mt-0.5 block text-sm text-texto-suave">
                      {r.resumo}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

function ListaNav({ aoNavegar }: { aoNavegar?: () => void }) {
  const caminho = usePathname();

  return (
    <nav aria-label="Navegação do guia" className="space-y-6">
      {secoes.map((secao) => {
        const itens = paginas.filter((p) => p.secao === secao.chave);
        if (itens.length === 0) return null;

        return (
          <div key={secao.chave}>
            <h2 className="mb-1.5 px-3 text-xs font-bold tracking-wider text-texto-suave uppercase">
              {secao.titulo}
            </h2>
            <ul>
              {itens.map((p) => {
                const ativo = caminho === `/${p.slug}` || caminho === `/${p.slug}/`;
                return (
                  <li key={p.slug}>
                    <Link
                      href={`/${p.slug}/`}
                      onClick={aoNavegar}
                      aria-current={ativo ? "page" : undefined}
                      className={`block rounded-lg px-3 py-2 text-[0.95em] ${
                        ativo
                          ? "bg-marca-suave font-semibold text-marca"
                          : "hover:bg-superficie-2"
                      }`}
                    >
                      {p.titulo}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
    </nav>
  );
}

export function Shell({ children }: { children: React.ReactNode }) {
  const [menuAberto, setMenuAberto] = useState(false);
  useFecharAoNavegar(() => setMenuAberto(false));

  // Trava o scroll do body enquanto o drawer está aberto.
  useEffect(() => {
    document.body.style.overflow = menuAberto ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuAberto]);

  return (
    <div className="min-h-dvh">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-100 focus:rounded-lg focus:bg-marca focus:px-4 focus:py-2 focus:text-white"
      >
        Pular para o conteúdo
      </a>

      {/* Barra superior — só no celular. Keyline laranja: assinatura da marca. */}
      <header className="sem-impressao sticky top-0 z-40 flex items-center gap-3 border-b-2 border-acento bg-superficie/95 px-3 py-2 backdrop-blur lg:hidden">
        <button
          type="button"
          onClick={() => setMenuAberto(true)}
          className="grid size-11 shrink-0 place-items-center rounded-lg border border-borda"
          aria-label="Abrir menu"
          aria-expanded={menuAberto}
        >
          <IconeMenu className="size-6" />
        </button>
        <Link href="/" className="flex min-w-0 items-center gap-2.5">
          <LogoEquatorial className="h-5" />
          <span aria-hidden className="h-5 w-px shrink-0 bg-borda" />
          <span className="truncate text-sm font-bold">Guia DH</span>
        </Link>
        <div className="ml-auto flex items-center gap-2">
          <TemaToggle />
        </div>
      </header>

      <div className="mx-auto flex max-w-7xl">
        {/* Sidebar — desktop. */}
        <aside className="sem-impressao sticky top-0 hidden h-dvh w-72 shrink-0 overflow-y-auto border-r border-borda px-3 py-5 lg:block">
          <Link href="/" className="mb-4 block px-3">
            <LogoEquatorial className="h-7" />
            <span aria-hidden className="mt-3 block h-1 w-10 rounded-full bg-acento" />
            <span className="mt-3 block text-lg leading-tight font-bold">
              Guia de Bolso DH
            </span>
            <span className="mt-0.5 block text-sm text-texto-suave">
              Desempenho Humano
            </span>
          </Link>

          <div className="mb-5 px-1">
            <Busca />
          </div>

          <ListaNav />

          <div className="mt-6 px-3">
            <TemaToggle />
          </div>
        </aside>

        {/* Drawer — celular. */}
        {menuAberto && (
          <div className="sem-impressao fixed inset-0 z-50 lg:hidden">
            <button
              className="absolute inset-0 bg-black/50"
              onClick={() => setMenuAberto(false)}
              aria-label="Fechar menu"
              tabIndex={-1}
            />
            <div className="absolute inset-y-0 left-0 flex w-[85%] max-w-sm flex-col overflow-y-auto bg-superficie px-3 py-4 shadow-xl">
              <div className="mb-4 flex items-start justify-between gap-3 px-2">
                <div className="min-w-0">
                  <LogoEquatorial className="h-5" />
                  <span className="mt-2 block text-base leading-tight font-bold">
                    Guia de Bolso DH
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setMenuAberto(false)}
                  className="grid size-11 place-items-center rounded-lg border border-borda"
                  aria-label="Fechar menu"
                >
                  <IconeFechar className="size-6" />
                </button>
              </div>

              <div className="mb-5 px-1">
                <Busca aoNavegar={() => setMenuAberto(false)} />
              </div>

              <ListaNav aoNavegar={() => setMenuAberto(false)} />
            </div>
          </div>
        )}

        <main
          id="conteudo"
          className="w-full min-w-0 px-4 py-6 sm:px-6 lg:px-10 lg:py-10"
        >
          <div className="mx-auto max-w-[70ch]">{children}</div>
        </main>
      </div>
    </div>
  );
}
