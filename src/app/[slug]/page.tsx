import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { acharPagina, paginas, secoes, vizinhas } from "@/content/navegacao";
import { conteudos } from "@/content/paginas";
import { IconeSeta } from "@/components/icones";

// Next.js 16: params é sempre uma Promise.
type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return paginas.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const pagina = acharPagina(slug);
  if (!pagina) return {};
  return { title: pagina.titulo, description: pagina.resumo };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const pagina = acharPagina(slug);
  const conteudo = conteudos[slug];

  if (!pagina || !conteudo) notFound();

  const secao = secoes.find((s) => s.chave === pagina.secao);
  const { anterior, proxima } = vizinhas(slug);

  return (
    <article>
      <header className="mb-8">
        {secao && (
          <p className="mb-1 text-sm font-bold tracking-wider text-marca uppercase">
            {secao.titulo}
          </p>
        )}
        <h1 className="text-[1.9em] leading-tight font-bold text-balance">
          {pagina.titulo}
        </h1>
        <p className="mt-2 text-[1.05em] text-pretty text-texto-suave">
          {pagina.resumo}
        </p>
      </header>

      {conteudo}

      <nav
        aria-label="Navegação entre páginas"
        className="sem-impressao mt-12 flex flex-col gap-3 border-t border-borda pt-6 sm:flex-row"
      >
        {anterior && (
          <Link
            href={`/${anterior.slug}/`}
            className="flex-1 rounded-lg border border-borda p-3 hover:bg-superficie-2"
          >
            <span className="flex items-center gap-1.5 text-sm text-texto-suave">
              <IconeSeta className="size-4 rotate-180" />
              Anterior
            </span>
            <span className="font-semibold">{anterior.titulo}</span>
          </Link>
        )}
        {proxima && (
          <Link
            href={`/${proxima.slug}/`}
            className="flex-1 rounded-lg border border-borda p-3 text-right hover:bg-superficie-2"
          >
            <span className="flex items-center justify-end gap-1.5 text-sm text-texto-suave">
              Próxima
              <IconeSeta className="size-4" />
            </span>
            <span className="font-semibold">{proxima.titulo}</span>
          </Link>
        )}
      </nav>
    </article>
  );
}
