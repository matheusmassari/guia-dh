/*
  Service worker do Guia de Bolso DH.
  Escrito à mão em vez de next-pwa: o build é estático e o next-pwa tem
  atrito conhecido com App Router — não compensa a dependência.

  Estratégia:
   - navegação (HTML): rede primeiro, cache como reserva. O guia é material
     de segurança; conteúdo atualizado vence conteúdo instantâneo.
   - demais assets: cache primeiro, revalidando em segundo plano.

  Regra inviolável: todo caminho de respondWith devolve um Response. Retornar
  undefined lança "Failed to convert value to 'Response'" e derruba a página.
*/

const CACHE = "guia-dh-v2";

/** Última linha de defesa: nunca deixar respondWith receber undefined. */
function respostaOffline() {
  return new Response("Recurso indisponível offline.", {
    status: 504,
    statusText: "Offline",
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}

self.addEventListener("install", (evento) => {
  self.skipWaiting();
  evento.waitUntil(caches.open(CACHE));
});

self.addEventListener("activate", (evento) => {
  evento.waitUntil(
    caches
      .keys()
      .then((chaves) =>
        Promise.all(
          chaves.filter((c) => c !== CACHE).map((c) => caches.delete(c)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (evento) => {
  const req = evento.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Nunca interceptar o tooling de desenvolvimento do Next: os chunks do
  // Turbopack têm hash volátil e o HMR usa streams de longa duração.
  // O SW só é registrado em produção, mas um registro remanescente numa aba
  // antiga não pode quebrar o dev server.
  if (
    url.pathname.includes("/_next/static/chunks/") ||
    url.pathname.includes("/__nextjs") ||
    url.pathname.includes("hmr")
  ) {
    return;
  }

  if (req.mode === "navigate") {
    evento.respondWith(
      (async () => {
        try {
          const resp = await fetch(req);
          if (resp && resp.ok) {
            const copia = resp.clone();
            evento.waitUntil(caches.open(CACHE).then((c) => c.put(req, copia)));
          }
          return resp;
        } catch {
          const emCache = await caches.match(req);
          if (emCache) return emCache;
          // Offline e sem esta página: cai para a capa, se estiver em cache.
          const capa = await caches.match(
            new URL("./", self.registration.scope).pathname,
          );
          return capa || respostaOffline();
        }
      })(),
    );
    return;
  }

  evento.respondWith(
    (async () => {
      const emCache = await caches.match(req);

      if (emCache) {
        // Revalida em segundo plano sem bloquear a resposta.
        evento.waitUntil(
          fetch(req)
            .then((resp) => {
              if (resp && resp.ok) {
                return caches.open(CACHE).then((c) => c.put(req, resp.clone()));
              }
            })
            .catch(() => {}),
        );
        return emCache;
      }

      try {
        const resp = await fetch(req);
        if (resp && resp.ok) {
          const copia = resp.clone();
          evento.waitUntil(caches.open(CACHE).then((c) => c.put(req, copia)));
        }
        return resp;
      } catch {
        return respostaOffline();
      }
    })(),
  );
});
