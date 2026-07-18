"use client";

import { useEffect } from "react";

/**
 * Registra o service worker que deixa o guia utilizável sem rede — o caso de
 * uso real é campo, subsolo e área industrial, onde não há sinal.
 *
 * Só em produção: em desenvolvimento o SW intercepta os chunks do Turbopack,
 * que têm hash volátil a cada rebuild, e quebra o HMR e a navegação.
 */
export function RegistrarSW() {
  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;

    if (process.env.NODE_ENV !== "production") {
      // Não basta deixar de registrar: um SW instalado numa visita anterior
      // continua ativo no mesmo host e segue quebrando o dev server.
      // Então em dev nós o removemos ativamente.
      navigator.serviceWorker
        .getRegistrations()
        .then((regs) => regs.forEach((r) => r.unregister()))
        .catch(() => {});

      if ("caches" in window) {
        caches
          .keys()
          .then((chaves) =>
            chaves
              .filter((c) => c.startsWith("guia-dh"))
              .forEach((c) => caches.delete(c)),
          )
          .catch(() => {});
      }
      return;
    }

    const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
    navigator.serviceWorker
      .register(`${base}/sw.js`, { scope: `${base}/` })
      .catch(() => {
        // Falha no registro não pode derrubar a página: sem SW o site
        // continua funcionando normalmente, só perde o modo offline.
      });
  }, []);

  return null;
}
