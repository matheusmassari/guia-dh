import type { MetadataRoute } from "next";

// O manifest é gerado no build, então precisa do basePath embutido nas URLs.
const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Guia de Bolso — Desempenho Humano",
    short_name: "Guia DH",
    description:
      "Armadilhas para o erro, modos de desempenho, ferramentas e controles críticos.",
    start_url: `${base}/`,
    scope: `${base}/`,
    display: "standalone",
    orientation: "portrait",
    background_color: "#f4f6fa",
    theme_color: "#003a60",
    lang: "pt-BR",
    icons: [
      {
        src: `${base}/icone-192.png`,
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: `${base}/icone-512.png`,
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
