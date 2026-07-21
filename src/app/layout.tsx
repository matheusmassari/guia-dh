import type { Metadata, Viewport } from "next";
import { RegistrarSW } from "@/components/RegistrarSW";
import { Shell } from "@/components/Shell";
import "./globals.css";

/*
  Sem next/font/google de propósito: o build baixaria as fontes da internet,
  o que quebra em rede corporativa fechada. system-ui já entrega a fonte
  nativa de cada plataforma, sem download e sem layout shift.
*/

export const metadata: Metadata = {
  title: {
    default: "Guia de Bolso — Desempenho Humano",
    template: "%s · Guia de Bolso DH",
  },
  description:
    "Guia de bolso de Desempenho Humano: armadilhas para o erro, modos de desempenho, ferramentas e controles críticos.",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f6fa" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1119" },
  ],
};

/*
  Aplica o tema salvo antes da primeira pintura. Sem isto, quem escolheu
  tema escuro vê um flash branco a cada carregamento.
*/
const scriptTema = `
try {
  var t = localStorage.getItem('tema');
  if (t === 'claro' || t === 'escuro') {
    document.documentElement.setAttribute('data-tema', t);
  }
} catch (e) {}
`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    // suppressHydrationWarning porque o script abaixo grava data-tema no <html>
    // antes da hidratação: o servidor não tem como saber o tema escolhido, então
    // a divergência nesse atributo é esperada e intencional.
    <html lang="pt-BR" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: scriptTema }} />
      </head>
      <body>
        <Shell>{children}</Shell>
        <RegistrarSW />
      </body>
    </html>
  );
}
