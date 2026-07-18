import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Export estático: gera HTML puro em out/, servível por IIS, SharePoint,
  // S3 ou qualquer file server da intranet — sem runtime Node em produção.
  output: "export",

  // Obrigatório com output: export — não há servidor para otimizar imagens.
  images: { unoptimized: true },

  // Publicar em subpasta (ex.: intranet.empresa/guia-dh) quebra todos os assets
  // sem isto. Definir NEXT_PUBLIC_BASE_PATH no build quando for o caso.
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",

  // Emite pasta/index.html em vez de pasta.html: evita 404 em IIS e SharePoint,
  // que não resolvem extensões implícitas.
  trailingSlash: true,

  // Sem isto o Next bloqueia as requisições a assets de desenvolvimento vindas
  // de qualquer host que não seja localhost — o que impede testar no celular
  // pelo IP da máquina. Vale só em `next dev`; não afeta o build.
  allowedDevOrigins: [
    "192.168.15.6",
    "10.1.21.53",
    "192.168.*.*",
    "10.*.*.*",
  ],
};

export default nextConfig;
