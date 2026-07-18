# Alterações de redação

O conteúdo técnico do guia foi migrado integralmente do Google Sites original.
A redação foi ajustada para clareza, **sem alterar sentido técnico**.

Este documento existe para que a revisão dessas mudanças não dependa de ler o
diff inteiro. Material de segurança costuma ter aprovação formal — se alguma
alteração abaixo for indesejada, é fácil reverter no arquivo indicado.

## O que NÃO foi alterado

- Nenhum número, taxa de erro, pontuação, regra de plano de ação ou controle crítico.
- Nenhuma definição do glossário teve seu sentido modificado.
- Os textos dos formulários de DDS e CPT mantêm o conteúdo de cada item.

## Correções de erro no original

| Original | Agora | Onde |
|---|---|---|
| "Idéias pré concebidas" | "Ideias pré-concebidas" | `dados/armadilhas.ts` |
| "Desernergizado" | "Desenergizado" | `dados/controles.ts` |
| "realações interpessoais" | "relações interpessoais" | `dados/with.ts` |
| "cortes" (por "cortês") | "cortês" | `dados/diversos.ts` |
| "Reuna" | "Reúna" | `dados/diversos.ts` |
| Acrônimo grafado ora "OPPPS", ora "OOPPPS" | **OOPPPS** em todo o guia, conforme a imagem de "Como Juntar Tudo" que soletra as seis letras | `dados/modos.ts` |
| Espaçamento irregular ("tarefa  realizada", "Atitude  mental") | Normalizado | vários |

## Reescritas de estilo

1. **Voz das listas uniformizada.** A página do Promotor misturava imperativo
   ("Ajude", "Forneça") e infinitivo ("Participar"). Tudo passou a infinitivo,
   por ser uma lista de atribuições. — `dados/diversos.ts`

2. **Frases longas quebradas.** Períodos com mais de ~40 palavras nas páginas
   Observador, Modelo WITH e Investigação foram divididos. Nenhum item de lista
   foi fundido ou removido.

3. **Redundâncias do layout removidas.** O Google Sites repetia rótulos como
   "Gatilho" e "Armadilha N" dentro de cada célula da tabela. Isso agora é
   estrutura visual (`ArmadilhaCard`), não texto repetido.

4. **Acrônimos remontados.** STAR, OOPPPS e S.A.F.E. apareciam soletrados letra
   a letra e quebrados pelo layout de colunas. Foram remontados como dados
   estruturados. — `dados/modos.ts`

5. **Títulos de página ajustados** para descreverem o conteúdo:
   - "Conceitos" → "Conceitos-chave"
   - "Promotor" → "Promotor / Coach"
   - "Como Juntar Tudo?" → "Como Juntar Tudo"
   - "Armadilhas" → "Armadilhas para o Erro"

6. **Resumos novos.** Cada página ganhou uma frase de resumo que não existia no
   original, usada no índice, na busca e na meta description. É texto novo, não
   derivado — vale conferir se descreve bem cada página. — `content/navegacao.ts`

## Conteúdo que estava só em imagem

Estas páginas não tinham nenhum texto no original — tudo vinha de imagem.
O conteúdo abaixo foi transcrito visualmente e **precisa de validação técnica**:

- **Queijo Suíço** — as 6 camadas de proteção
- **Potencial de Desvio** — o diagrama espinha de peixe inteiro
- **Como Juntar Tudo** — o fluxo completo, incluindo as taxas 1:100 → 1:10.000 → 1:1.000
- **Controles Críticos** — os 7 riscos, seus controles e as 4 camadas de responsabilidade
- **Modos de Desempenho** — a tabela de palavras-chave e taxas
- **Armadilhas** — o agrupamento das 10 armadilhas por efeito
- **Gatilhos** — as 4 categorias
- **Modelo WITH** — as 4 definições
- **DDS e CPT** — os formulários de avaliação, item a item, com pontuações

Cada uma dessas páginas traz um bloco "ver diagrama original" com a imagem de
origem, para conferência lado a lado.

## Nota sobre slugs

As URLs perderam os acentos (`introdução` → `introducao`, `queijo-suíço` →
`queijo-suico`). Com export estático cada rota vira uma pasta em disco, e nomes
acentuados quebram em IIS e SharePoint. Como o domínio muda de qualquer forma,
nenhum link existente é preservado pela grafia antiga.
