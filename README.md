# Guia de Bolso — Desempenho Humano

Reescrita em Next.js do guia de DH que existia em Google Sites.

O ganho principal não é visual: no original, boa parte do conteúdo eram imagens
de slides — ilegíveis no celular, invisíveis para a busca e para leitores de
tela. Quatro páginas não tinham **nenhum** texto. Aqui tudo é HTML real.

## Rodar

```bash
npm run dev     # http://localhost:3000
npm run build   # gera out/ com HTML estático
```

Node 20.9+ (desenvolvido com 24.18). Sem Node instalado:
`winget install OpenJS.NodeJS.LTS --scope user`.

## Publicar

`npm run build` produz `out/` — HTML/CSS/JS puro, sem runtime Node. Copie a
pasta para IIS, SharePoint, S3, nginx ou qualquer file server.

**Se for publicar em subpasta**, informe o caminho no build, senão todos os
assets quebram:

```powershell
$env:NEXT_PUBLIC_BASE_PATH = "/guia-dh"
npm run build
```

`trailingSlash: true` já está ligado, então cada rota vira `pasta/index.html` —
IIS e SharePoint não resolvem extensões implícitas.

## Estrutura

```
src/
  app/
    layout.tsx          # tema anti-flash, metadata, registro do SW
    page.tsx            # capa com o índice
    [slug]/page.tsx     # as 22 páginas, via generateStaticParams
    manifest.ts         # PWA
  components/
    Shell.tsx           # sidebar, drawer, busca, toggle de tema (client)
    ui.tsx              # primitivos: Destaque, Cartao, Lista, DiagramaOriginal
    dh.tsx              # componentes do domínio: ArmadilhaCard, QueijoSuico…
  content/
    navegacao.ts        # as 22 páginas e as 6 seções — fonte da navegação
    paginas.tsx         # o conteúdo de cada página
    indice.ts           # índice e função de busca
    dados/              # dados tipados: armadilhas, modos, controles…
public/
  original/             # as 21 imagens do Sites, para conferência
```

O conteúdo é **dado tipado**, não MDX: as estruturas se repetem (8 armadilhas
com gatilhos e defesa, 3 modos com taxa de erro), então tipar dá type-safety e
alimenta o índice de busca sem parser. O índice é derivado dos mesmos dados que
a UI renderiza, logo não dessincroniza.

## Decisões que não são óbvias

- **Sem `next/font/google`.** O build baixaria fontes da internet, o que falha
  em rede corporativa fechada. `system-ui` não tem download nem layout shift.
- **Tema por variáveis CSS, não pelo variant `dark:`.** São três estados —
  automático, claro forçado, escuro forçado — e o toggle grava `data-tema`.
- **Busca própria, sem Fuse.js.** São 22 páginas; a lib custaria ~12 KB de JS
  sem ganho perceptível. A busca normaliza acentos ("principios" acha
  "princípios").
- **Service worker escrito à mão, e só em produção.** `next-pwa` tem atrito com
  App Router. Navegação usa rede-primeiro: em material de segurança, conteúdo
  atualizado vence conteúdo instantâneo. Em `npm run dev` o SW não é registrado
  e um registro remanescente é **removido ativamente** — ele intercepta os
  chunks do Turbopack, que têm hash volátil, e quebra o HMR e a navegação.
- **Corpo nunca abaixo de 17px.** O alvo é leitura no celular, em campo.

## Conferência do conteúdo

O conteúdo foi migrado de um Google Sites interno. O pipeline de migração
— scripts de extração, HTML original das 22 páginas, as 21 imagens e as
transcrições — **não faz parte deste repositório**, por conter material interno
não destinado a publicação. Ele fica na máquina de origem, em `_extracao/`:

| Arquivo | O quê |
|---|---|
| `extract.ps1` | baixa o HTML das 22 páginas do Sites |
| `download-images.ps1` | baixa as 21 imagens |
| `verificar.ps1` | compara o texto original com o renderizado e reporta o que falta |
| `raw/` | HTML e texto originais |
| `transcricoes.md` | o que foi lido das imagens |

`verificar.ps1` compara o vocabulário do original com o de `out/`, então exige
`npm run build` antes. Na última execução reportou ~99 termos "faltando", todos
conectivos e conjugações resultantes da reescrita de redação (`sendo`, `assim`,
`serem`) — nenhum termo técnico. Se esse número subir depois de uma edição,
algo real se perdeu.

> **Validação pendente.** O conteúdo das páginas que eram só imagem foi
> transcrito visualmente e **precisa de conferência técnica** antes de publicar.
> Cada uma traz um bloco "ver diagrama original". Ver `REDACAO.md`.
