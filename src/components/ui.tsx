import type { ReactNode } from "react";
import { IconeChevron, IconeImagem } from "./icones";

/**
 * Logotipo corporativo Equatorial Energia. A arte é azul-marinho sólido; no
 * tema escuro a classe `.logo-equatorial` (em globals.css) a inverte para
 * branco. Usa <img> nativo — como o restante do app, o export é estático e
 * sem loader, então next/image não se aplica; o basePath entra à mão.
 */
export function LogoEquatorial({ className = "" }: { className?: string }) {
  const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`${base}/equatorial-energia.png`}
      alt="Equatorial Energia"
      width={1200}
      height={324}
      className={`logo-equatorial w-auto ${className}`}
    />
  );
}

/** Bloco de destaque. `tom` mapeia para as cores semânticas do tema. */
export function Destaque({
  tom = "marca",
  titulo,
  children,
}: {
  tom?: "marca" | "alerta" | "perigo" | "seguro";
  titulo?: string;
  children: ReactNode;
}) {
  const cores = {
    marca: "border-marca bg-marca-suave",
    alerta: "border-alerta bg-alerta-fundo",
    perigo: "border-perigo bg-perigo-fundo",
    seguro: "border-seguro bg-seguro-fundo",
  }[tom];

  return (
    <div
      className={`quebra-evitar my-6 rounded-r-lg border-l-4 px-4 py-3 ${cores}`}
    >
      {titulo && <p className="mb-1 font-bold">{titulo}</p>}
      <div className="[&>p:last-child]:mb-0">{children}</div>
    </div>
  );
}

export function Cartao({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`quebra-evitar rounded-xl border border-borda bg-superficie p-4 shadow-[var(--sombra)] sm:p-5 ${className}`}
    >
      {children}
    </div>
  );
}

export function Titulo2({ children }: { children: ReactNode }) {
  return (
    <h2 className="mt-10 mb-3 text-[1.45em] leading-tight font-bold text-balance">
      {children}
    </h2>
  );
}

export function Titulo3({ children }: { children: ReactNode }) {
  return (
    <h3 className="mt-6 mb-2 text-[1.15em] leading-snug font-bold text-balance">
      {children}
    </h3>
  );
}

export function Paragrafo({ children }: { children: ReactNode }) {
  return <p className="mb-4 text-pretty">{children}</p>;
}

/** Lista com marcador desenhado — o bullet padrão some em telas pequenas. */
export function Lista({
  itens,
  marcador = "•",
}: {
  itens: ReactNode[];
  marcador?: string;
}) {
  return (
    <ul className="my-4 space-y-2">
      {itens.map((item, i) => (
        <li key={i} className="flex gap-3">
          {marcador === "▸" ? (
            <IconeChevron className="mt-1 size-3.5 shrink-0 text-marca" />
          ) : (
            <span aria-hidden className="mt-px shrink-0 font-bold text-marca">
              {marcador}
            </span>
          )}
          <span className="text-pretty">{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** Lista numerada, para sequências em que a ordem importa. */
export function ListaNumerada({ itens }: { itens: ReactNode[] }) {
  return (
    <ol className="my-4 space-y-3">
      {itens.map((item, i) => (
        <li key={i} className="flex gap-3">
          <span
            aria-hidden
            className="grid size-7 shrink-0 place-items-center rounded-full bg-marca text-sm font-bold text-white"
          >
            {i + 1}
          </span>
          <span className="pt-0.5 text-pretty">{item}</span>
        </li>
      ))}
    </ol>
  );
}

/**
 * Guarda a imagem original do Google Sites junto do conteúdo transcrito.
 * Serve para conferência: material de segurança precisa ser auditável contra
 * a fonte, e a transcrição pode ter perdido alguma nuance visual.
 */
export function DiagramaOriginal({
  src,
  alt,
  legenda,
}: {
  src: string;
  alt: string;
  legenda?: string;
}) {
  // <img> nativo não recebe basePath automaticamente do Next — ao contrário
  // de next/image, que aqui não serve porque o export é estático e sem loader.
  const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

  return (
    <details className="sem-impressao my-6 rounded-lg border border-borda bg-superficie-2">
      <summary className="flex cursor-pointer list-none items-center gap-2 px-4 py-3 text-sm font-semibold text-texto-suave select-none hover:text-marca">
        <IconeImagem className="size-4 shrink-0" />
        Ver diagrama original
      </summary>
      <div className="border-t border-borda p-4">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`${base}${src}`}
          alt={alt}
          className="mx-auto h-auto max-w-full rounded"
          loading="lazy"
        />
        {legenda && (
          <p className="mt-3 text-center text-sm text-texto-suave">{legenda}</p>
        )}
      </div>
    </details>
  );
}
