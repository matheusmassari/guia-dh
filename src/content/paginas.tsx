import type { ReactNode } from "react";
import Link from "next/link";
import {
  Cartao,
  Destaque,
  DiagramaOriginal,
  Lista,
  ListaNumerada,
  Paragrafo,
  Titulo2,
  Titulo3,
} from "@/components/ui";
import {
  AcronimoCard,
  ArmadilhaCard,
  ControleCard,
  ModoCard,
  Piramide,
  QueijoSuico,
  TabelaAvaliacao,
} from "@/components/dh";
import { armadilhas, dezArmadilhas, gatilhos } from "./dados/armadilhas";
import { ferramentasComuns, modos, ooppps, safe, star } from "./dados/modos";
import { cpt as cptTexto, dds as ddsTexto } from "./dados/reunioes";
import { definicoes } from "./dados/definicoes";
import { camadasResponsabilidade, controlesCriticos } from "./dados/controles";
import { fatoresWith, planejamento, pessoaCerta } from "./dados/with";
import { avaliacaoCpt, avaliacaoDds } from "./dados/avaliacoes";
import {
  autoAvaliacao,
  camadasQueijo,
  conceitoMomento,
  conceitosChave,
  fluxoCompleto,
  investigacao,
  observador,
  piramideSeveridade,
  potencialDesvio,
  principios,
  promotor,
  supervisor,
} from "./dados/diversos";

/** Conteúdo de cada página, indexado pelo slug. */
export const conteudos: Record<string, ReactNode> = {
  introducao: (
    <>
      <Destaque tom="marca">
        <p>
          <strong>Desempenho Humano</strong> é a maneira como as pessoas, os
          programas, os processos, o ambiente de trabalho, a organização e os
          equipamentos funcionam juntos como um sistema. A pessoa está no meio
          desse sistema: qualquer falha no sistema terá impacto sobre o
          desempenho da pessoa, e qualquer falha na pessoa terá impacto sobre o
          sistema.
        </p>
      </Destaque>

      <Titulo2>Não é senso comum</Titulo2>
      <Paragrafo>
        O Desempenho Humano não é um programa novo. É uma ciência que integra
        novas crenças, pensamentos, ações e ferramentas aos sistemas de negócio
        já existentes e aos programas de produção, qualidade, meio ambiente,
        saúde e segurança (SSMA) e recursos humanos (RH).
      </Paragrafo>
      <Paragrafo>
        As estratégias de DH melhoram a capacidade e o desempenho das pessoas
        como alicerce do modelo de negócio. Como resultado, situações com
        probabilidade de erro são reconhecidas e resolvidas antes de virarem
        problemas: a qualidade do trabalho melhora e a segurança melhora.
      </Paragrafo>

      <Destaque tom="alerta" titulo="Contrário à intuição">
        <p>
          O Desempenho Humano não é óbvio. Ele exige pensamentos e ações
          diferentes dos que vínhamos usando, em todos os níveis da organização.
          Entender e implementar seus conceitos exige compromisso com a educação
          e com a melhoria da nossa capacidade de reconhecer erros antes que se
          tornem um incidente.
        </p>
      </Destaque>

      <Titulo2>O sistema</Titulo2>
      <Paragrafo>
        Seis elementos se influenciam mutuamente. Nenhum deles funciona isolado:
      </Paragrafo>
      <div className="my-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {[
          "Pessoas",
          "Programas",
          "Processos",
          "Ambiente de Trabalho",
          "Organização",
          "Equipamentos",
        ].map((e) => (
          <div
            key={e}
            className="rounded-lg border border-borda bg-superficie px-3 py-4 text-center font-semibold"
          >
            {e}
          </div>
        ))}
      </div>

      <DiagramaOriginal
        src="/original/introducao-1.png"
        alt="Diagrama do sistema de Desempenho Humano com seis elementos interligados"
      />
    </>
  ),

  principios: (
    <>
      <Paragrafo>Os princípios que sustentam todo o guia:</Paragrafo>
      <ListaNumerada itens={principios} />
      <Destaque tom="alerta">
        <p>
          Situações com probabilidade de erro são previsíveis e evitáveis —{" "}
          <strong>mas somente se as reconhecermos</strong>. É por isso que o
          resto deste guia existe.
        </p>
      </Destaque>
    </>
  ),

  conceitos: (
    <>
      <Titulo2>Os números</Titulo2>
      <div className="my-6 grid gap-4 sm:grid-cols-2">
        {conceitosChave.map((c) => (
          <Cartao key={c.numero}>
            <p className="text-4xl font-bold text-marca tabular-nums">
              {c.numero}
            </p>
            <p className="mt-1 text-pretty">{c.texto}</p>
          </Cartao>
        ))}
      </div>

      <Destaque tom="marca" titulo="O princípio mais importante">
        <p>{conceitoMomento}</p>
      </Destaque>

      <Titulo2>A pirâmide</Titulo2>
      <Paragrafo>
        Uma vez dentro da pirâmide, você não sabe onde pode parar. Desempenho
        Humano é a ciência que nos mantém fora dela.
      </Paragrafo>
      <Piramide niveis={piramideSeveridade} />
      <DiagramaOriginal
        src="/original/conceitos-2.png"
        alt="Pirâmide de severidade, de atos inseguros até fatalidade"
      />
    </>
  ),

  definicoes: (
    <>
      <Paragrafo>
        O vocabulário comum do guia. Sem ele, cada área usa uma palavra
        diferente para a mesma coisa.
      </Paragrafo>
      <dl className="my-6 space-y-5">
        {definicoes.map((d) => (
          <div
            key={d.termo}
            className="quebra-evitar border-l-4 border-borda pl-4"
          >
            <dt className="font-bold text-marca">{d.termo}</dt>
            <dd className="mt-1 text-pretty">
              {d.texto}
              {d.nota && (
                <span className="mt-2 block font-semibold text-alerta">
                  {d.nota}
                </span>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </>
  ),

  promotor: (
    <>
      <Paragrafo>
        Função e responsabilidades de quem dissemina Desempenho Humano na
        operação.
      </Paragrafo>
      <Lista itens={promotor} marcador="▸" />
    </>
  ),

  armadilhas: (
    <>
      <Destaque tom="alerta" titulo="Armadilhas para o erro (precursores)">
        <p>
          Uma situação desagradável relacionada a uma tarefa, característica
          específica de uma tarefa ou pessoa, que aumenta a probabilidade de
          erro durante uma ação específica.
        </p>
      </Destaque>

      <Titulo2>As 10 principais</Titulo2>
      <Paragrafo>
        Agrupadas pelo efeito que produzem — o agrupamento importa tanto quanto
        a lista.
      </Paragrafo>

      <div className="my-6 space-y-4">
        {dezArmadilhas.map((grupo) => {
          const cor = {
            alerta: "border-l-perigo bg-perigo-fundo",
            atencao: "border-l-alerta bg-alerta-fundo",
            neutro: "border-l-marca bg-marca-suave",
          }[grupo.tom];
          return (
            <div
              key={grupo.efeito}
              className={`quebra-evitar rounded-r-lg border-l-4 p-4 ${cor}`}
            >
              <p className="mb-3 font-bold text-pretty">{grupo.efeito}</p>
              <ul className="flex flex-wrap gap-2">
                {grupo.itens.map((item) => (
                  <li
                    key={item}
                    className="rounded-full bg-superficie px-3 py-1.5 text-[0.9em] font-medium"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      <Paragrafo>
        Outras armadilhas comuns: a meia hora depois de acordar ou da refeição,
        fadiga, tentativas de ser multitarefas e condições fora do normal.
      </Paragrafo>

      <Destaque tom="marca">
        <p>
          Para cada armadilha existe uma ferramenta de defesa. Veja{" "}
          <Link href="/ferramentas/" className="font-semibold underline">
            Ferramentas
          </Link>
          .
        </p>
      </Destaque>

      <DiagramaOriginal
        src="/original/armadilhas-2.png"
        alt="As 10 principais armadilhas para o erro agrupadas por efeito"
      />
    </>
  ),

  "queijo-suico": (
    <>
      <Paragrafo>
        Nenhuma camada de proteção é perfeita: todas têm falhas. Um incidente só
        acontece quando as falhas de todas as camadas se alinham e deixam o
        perigo passar.
      </Paragrafo>

      <QueijoSuico camadas={camadasQueijo} />

      <Titulo2>As camadas</Titulo2>
      <ListaNumerada itens={camadasQueijo} />

      <Destaque tom="seguro">
        <p>
          A consequência prática: reforçar <strong>qualquer</strong> camada
          reduz o risco. Não existe uma única barreira responsável por evitar o
          incidente.
        </p>
      </Destaque>

      <DiagramaOriginal
        src="/original/queijo-suico-1.png"
        alt="Modelo do queijo suíço de Reason com camadas de proteção e falhas alinhadas"
      />
    </>
  ),

  "modos-de-desempenho": (
    <>
      <Paragrafo>
        Em que modo mental você está determina a probabilidade de errar. A
        diferença entre o melhor e o pior caso é de mais de 500 vezes.
      </Paragrafo>

      <div className="my-6 space-y-4">
        {modos.map((m) => (
          <ModoCard key={m.chave} m={m} />
        ))}
      </div>

      <Destaque tom="perigo" titulo="Baseado em conhecimento é o modo crítico">
        <p>
          Um erro a cada 2 a 10 tentativas. Ao perceber que entrou nele:{" "}
          <strong>pare e busque ajuda</strong>. Não tente pensar em uma saída
          sozinho.
        </p>
      </Destaque>

      <DiagramaOriginal
        src="/original/modos-de-desempenho-1.png"
        alt="Tabela dos três modos de desempenho com palavras-chave e taxas de erro"
      />
    </>
  ),

  gatilhos: (
    <>
      <Paragrafo>
        Gatilhos são ações ou reações observáveis, um pensamento ou percepção
        individual reconhecidos, ou uma sensação de que algo não está certo. São
        o aviso de que você pode ter entrado no modo baseado em conhecimento.
      </Paragrafo>

      <div className="my-6 grid gap-4 sm:grid-cols-2">
        {gatilhos.map((g) => (
          <Cartao key={g.categoria}>
            <h3 className="flex items-center gap-2 font-bold">
              <span aria-hidden className="text-xl">
                {g.icone}
              </span>
              {g.categoria}
            </h3>
            <ul className="mt-3 space-y-1.5 text-[0.95em]">
              {g.itens.map((i) => (
                <li key={i} className="flex gap-2">
                  <span aria-hidden className="text-alerta">
                    ▸
                  </span>
                  <span className="text-pretty">{i}</span>
                </li>
              ))}
            </ul>
          </Cartao>
        ))}
      </div>

      <Destaque tom="alerta">
        <p>
          Frases como “tenho 90% de certeza” e “já fiz isso mil vezes” são
          gatilhos verbais clássicos. Quem as diz normalmente não percebe.
        </p>
      </Destaque>

      <DiagramaOriginal
        src="/original/gatilhos-1.png"
        alt="Gatilhos escritos, sensações, físicos e verbais"
      />
    </>
  ),

  "potencial-de-desvio": (
    <>
      <Destaque tom="marca">
        <p className="text-center text-[1.15em] font-bold">
          {potencialDesvio.equacao}
        </p>
      </Destaque>

      <Titulo2>Percepção de risco</Titulo2>
      <div className="my-4 grid gap-4 sm:grid-cols-2">
        {potencialDesvio.percepcao.map((ramo) => (
          <Cartao key={ramo.titulo}>
            <h3 className="font-bold text-marca">{ramo.titulo}</h3>
            <ul className="mt-2 space-y-1.5 text-[0.95em]">
              {ramo.itens.map((i) => (
                <li key={i} className="flex gap-2">
                  <span aria-hidden className="text-texto-suave">
                    ▸
                  </span>
                  <span className="text-pretty">{i}</span>
                </li>
              ))}
            </ul>
          </Cartao>
        ))}
      </div>

      <Titulo2>Observação</Titulo2>
      <Paragrafo>
        Quanto menor a chance de ser observado, maior o potencial de desvio.
      </Paragrafo>
      <div className="my-4 grid gap-4 sm:grid-cols-2">
        {potencialDesvio.observacao.map((ramo) => (
          <Cartao key={ramo.titulo}>
            <h3 className="font-bold text-marca">{ramo.titulo}</h3>
            <ul className="mt-2 space-y-1.5 text-[0.95em]">
              {ramo.itens.map((i) => (
                <li key={i} className="flex gap-2">
                  <span aria-hidden className="text-texto-suave">
                    ▸
                  </span>
                  <span className="text-pretty">{i}</span>
                </li>
              ))}
            </ul>
          </Cartao>
        ))}
      </div>

      <Titulo2>Erros baseados em regra</Titulo2>
      <div className="rolagem-x my-4 rounded-lg border border-borda">
        <table className="w-full border-collapse text-[0.95em]">
          <thead>
            <tr className="bg-superficie-2 text-left">
              <th scope="col" className="px-3 py-2 font-bold">
                Categoria
              </th>
              <th scope="col" className="px-3 py-2 font-bold">
                Natureza do problema
              </th>
            </tr>
          </thead>
          <tbody>
            {potencialDesvio.errosRegra.map((e) => (
              <tr key={e.categoria} className="border-t border-borda">
                <td className="px-3 py-2.5 font-semibold">{e.categoria}</td>
                <td className="px-3 py-2.5">{e.natureza}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <DiagramaOriginal
        src="/original/potencial-de-desvio-1.png"
        alt="Diagrama espinha de peixe do potencial para desvios"
      />
    </>
  ),

  ferramentas: (
    <>
      <Destaque tom="marca">
        <p>
          Ferramentas são métodos usados para reconhecer e evitar armadilhas e
          prevenir erros, eventos e incidentes.
        </p>
      </Destaque>

      <Titulo2>Ferramentas comuns</Titulo2>
      <div className="my-6 grid gap-3 sm:grid-cols-2">
        {ferramentasComuns.map((f) => (
          <Cartao key={f.nome}>
            <h3 className="font-bold text-marca">{f.nome}</h3>
            <p className="mt-1 text-[0.95em] text-pretty text-texto-suave">
              {f.descricao}
            </p>
          </Cartao>
        ))}
      </div>

      <Titulo2>Os dois acrônimos</Titulo2>
      <div className="my-6 grid gap-4 sm:grid-cols-2">
        <AcronimoCard a={star} />
        <AcronimoCard a={ooppps} />
      </div>

      <Titulo2>Armadilha por armadilha</Titulo2>
      <Paragrafo>
        Para cada armadilha, os gatilhos que a denunciam e a ferramenta que
        defende dela.
      </Paragrafo>
      <div className="my-6 space-y-4">
        {armadilhas.map((a) => (
          <ArmadilhaCard key={a.numero} a={a} />
        ))}
      </div>
    </>
  ),

  "modelo-with": (
    <>
      <Paragrafo>
        Quatro fatores cercam quem executa a tarefa. O acrônimo vem do inglês:{" "}
        <strong>W</strong>ork environment, <strong>I</strong>ndividual
        capabilities, <strong>T</strong>ask demands, <strong>H</strong>uman
        nature.
      </Paragrafo>

      <div className="my-6 space-y-4">
        {fatoresWith.map((f) => (
          <Cartao key={f.letra}>
            <div className="flex items-start gap-3">
              <span
                aria-hidden
                className="grid size-10 shrink-0 place-items-center rounded-lg bg-marca text-xl font-bold text-white"
              >
                {f.letra}
              </span>
              <div>
                <h3 className="text-[1.1em] font-bold">{f.nome}</h3>
                <p className="text-sm text-texto-suave italic">{f.original}</p>
              </div>
            </div>

            <p className="mt-3 text-pretty">{f.definicao}</p>

            <p className="mt-4 mb-2 text-xs font-bold tracking-wide text-texto-suave uppercase">
              Precursores de erro
            </p>
            <ul className="grid gap-1.5 text-[0.95em] sm:grid-cols-2">
              {f.precursores.map((p) => (
                <li key={p} className="flex gap-2">
                  <span aria-hidden className="text-alerta">
                    ▸
                  </span>
                  <span className="text-pretty">{p}</span>
                </li>
              ))}
            </ul>
          </Cartao>
        ))}
      </div>

      <Titulo2>Planejamento e programação</Titulo2>
      <Titulo3>O planejamento deve incluir</Titulo3>
      <Lista itens={planejamento.incluir} />
      <Titulo3>A programação precisa considerar</Titulo3>
      <Lista itens={planejamento.programar} />

      <Titulo2>Seleção da pessoa certa para a tarefa</Titulo2>
      <div className="my-4 space-y-4">
        {pessoaCerta.map((p) => (
          <div key={p.titulo} className="border-l-4 border-marca pl-4">
            <h3 className="font-bold">{p.titulo}</h3>
            <p className="mt-1 text-pretty">{p.texto}</p>
          </div>
        ))}
      </div>

      <DiagramaOriginal
        src="/original/modelo-with-1.png"
        alt="Modelo WITH com os quatro fatores convergindo sobre a tarefa"
      />
    </>
  ),

  "auto-avaliacao": (
    <>
      <Destaque tom="marca" titulo="Dois minutos, em voz alta">
        <p>
          O checklist ajuda cada pessoa, nos 2 minutos antes de iniciar a
          tarefa, a focar no que será feito e a corrigir problemas pouco antes
          do trabalho começar. Deve ser feito <strong>em voz alta</strong>, pelo
          trabalhador que executa a tarefa, no local de trabalho.
        </p>
      </Destaque>

      <ol className="my-6 space-y-3">
        {autoAvaliacao.map((a, i) => (
          <li
            key={a.pergunta}
            className="quebra-evitar flex gap-3 rounded-lg border border-borda bg-superficie p-3"
          >
            <span
              aria-hidden
              className="grid size-8 shrink-0 place-items-center rounded-full bg-marca text-sm font-bold text-white"
            >
              {i + 1}
            </span>
            <div>
              <p className="font-semibold text-pretty">{a.pergunta}</p>
              {a.detalhe && (
                <p className="mt-1 text-[0.95em] text-pretty text-texto-suave">
                  {a.detalhe}
                </p>
              )}
            </div>
          </li>
        ))}
      </ol>
    </>
  ),

  supervisor: (
    <>
      <Paragrafo>
        O trabalho do supervisor em Desempenho Humano é antecipar, não reagir.
      </Paragrafo>
      <div className="my-6 space-y-3">
        {supervisor.map((s) => (
          <div
            key={s.acao}
            className="quebra-evitar flex gap-3 border-l-4 border-marca pl-4"
          >
            <p className="text-pretty">
              <strong className="text-marca">{s.acao}</strong> {s.texto}
            </p>
          </div>
        ))}
      </div>
      <Destaque tom="seguro">
        <p>
          <strong>Elimine as fontes de erros — não culpe.</strong> Culpar
          encerra a investigação antes de encontrar a condição latente.
        </p>
      </Destaque>
    </>
  ),

  dds: (
    <>
      <Titulo2>Discussão no DDS</Titulo2>
      <Destaque tom="marca" titulo="Seleção da Tarefa de Alto Risco do Dia">
        <p>{ddsTexto.intro}</p>
      </Destaque>
      <Lista itens={ddsTexto.dicas} marcador="▸" />

      <Titulo2>Exemplos de armadilhas para o erro</Titulo2>
      <Paragrafo>
        Situações comuns do turno e as armadilhas que elas trazem junto:
      </Paragrafo>
      <div className="rolagem-x my-4 rounded-lg border border-borda">
        <table className="w-full border-collapse text-[0.95em]">
          <thead>
            <tr className="bg-superficie-2 text-left">
              <th scope="col" className="px-3 py-2 font-bold">
                Situação
              </th>
              <th scope="col" className="px-3 py-2 font-bold">
                Armadilhas associadas
              </th>
            </tr>
          </thead>
          <tbody>
            {ddsTexto.exemplos.map((e) => (
              <tr key={e.situacao} className="border-t border-borda">
                <td className="px-3 py-2.5 align-top font-semibold text-pretty">
                  {e.situacao}
                </td>
                <td className="px-3 py-2.5 align-top text-pretty">
                  {e.armadilhas}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Destaque tom="alerta" titulo={ddsTexto.sobrecarga.titulo}>
        <p>{ddsTexto.sobrecarga.texto}</p>
      </Destaque>

      <Titulo2>Formulário de avaliação</Titulo2>
      <TabelaAvaliacao a={avaliacaoDds} />
      <DiagramaOriginal
        src="/original/dds-1.png"
        alt="Formulário original de avaliação de DDS DH"
      />
    </>
  ),

  cpt: (
    <>
      <Destaque tom="marca">
        <p>{cptTexto.definicao}</p>
      </Destaque>

      <Titulo2>A conversa deve ser focada em</Titulo2>
      <Lista itens={cptTexto.foco} />

      <Titulo2>Use o modelo S.A.F.E.</Titulo2>
      <div className="my-6">
        <AcronimoCard a={safe} />
      </div>

      <Titulo2>Como conduzir</Titulo2>
      <Lista itens={cptTexto.dicas} marcador="▸" />

      <Titulo3>Condições para uma conversa eficaz</Titulo3>
      <Lista itens={cptTexto.condicoes} />

      <Titulo2>Sempre discuta</Titulo2>
      <Lista itens={cptTexto.sempreDiscuta} />

      <Titulo2>Perguntas do líder para prevenir erros</Titulo2>
      <Lista itens={cptTexto.perguntasLider} marcador="?" />

      <Titulo2>Exemplos de critérios de PARADA</Titulo2>
      <Destaque tom="perigo">
        <ul className="space-y-2">
          {cptTexto.criteriosParada.map((c) => (
            <li key={c} className="flex gap-2">
              <span aria-hidden>✋</span>
              <span className="text-pretty">{c}</span>
            </li>
          ))}
        </ul>
      </Destaque>

      <Titulo2>Formulário de avaliação</Titulo2>
      <TabelaAvaliacao a={avaliacaoCpt} />
      <DiagramaOriginal
        src="/original/cpt-1.png"
        alt="Formulário original de avaliação de Conversa Pré-Tarefa"
      />
    </>
  ),

  observador: (
    <>
      <Destaque tom="marca" titulo="A forma mais pura de autoavaliação">
        <p>
          Observe e avalie em relação às expectativas, registre os dados da
          observação e relacione com coaching e responsabilidade.
        </p>
      </Destaque>

      <Titulo2>Onde focar a observação</Titulo2>
      <Lista itens={observador.foco} marcador="▸" />

      <Titulo2>Trabalho do observador</Titulo2>
      <Paragrafo>
        Reúna dados — de observação e de discussão — e forneça feedback
        positivo, construtivo e sobre preocupações.
      </Paragrafo>

      <Titulo2>Guia dos observadores</Titulo2>
      <Lista itens={observador.guia} marcador="▸" />

      <Titulo2>Procure por</Titulo2>
      <Lista itens={observador.procure} marcador="▸" />

      <Titulo2>Elementos-chave</Titulo2>
      <Destaque tom="alerta">
        <ul className="space-y-2">
          {observador.elementosChave.map((e) => (
            <li key={e} className="flex gap-2">
              <span aria-hidden>▸</span>
              <span className="text-pretty">{e}</span>
            </li>
          ))}
        </ul>
      </Destaque>
    </>
  ),

  "como-juntar-tudo": (
    <>
      <Paragrafo>
        O fluxo completo, do planejamento à lição aprendida. É a página que
        conecta todas as outras.
      </Paragrafo>

      <Titulo2>1. Planejamento pré-tarefa</Titulo2>
      <Paragrafo>
        A tarefa a realizar resulta do cruzamento de quatro fatores:
      </Paragrafo>
      <div className="my-4 grid grid-cols-2 gap-3">
        {fluxoCompleto.planejamento.fatores.map((f) => (
          <div
            key={f}
            className="rounded-lg border border-borda bg-superficie px-3 py-3 text-center font-semibold"
          >
            {f}
          </div>
        ))}
      </div>

      <Titulo3>A reunião de DDS cobre</Titulo3>
      <Lista itens={fluxoCompleto.planejamento.dds} />
      <Paragrafo>
        Em seguida vem a{" "}
        <Link href="/cpt/" className="font-semibold underline">
          Conversa Pré-Tarefa
        </Link>
        .
      </Paragrafo>

      <Titulo2>2. Execução</Titulo2>
      <Paragrafo>
        “Esta pessoa realiza esta tarefa neste momento.” As taxas mostram o
        efeito de cada ferramenta:
      </Paragrafo>

      <ol className="my-6 space-y-3">
        {fluxoCompleto.execucao.map((e, i) => (
          <li
            key={e.passo}
            className="quebra-evitar flex gap-3 rounded-lg border border-borda bg-superficie p-3"
          >
            <span
              aria-hidden
              className="grid size-8 shrink-0 place-items-center rounded-full bg-marca text-sm font-bold text-white"
            >
              {i + 1}
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-semibold">{e.passo}</p>
                {e.taxa && (
                  <span className="rounded bg-superficie-2 px-2 py-0.5 text-sm font-bold tabular-nums">
                    {e.taxa}
                  </span>
                )}
              </div>
              <p className="mt-0.5 text-[0.95em] text-pretty text-texto-suave">
                {e.detalhe}
              </p>
            </div>
          </li>
        ))}
      </ol>

      <Destaque tom="perigo" titulo="OOPPPS é o ponto de parada">
        <p>
          Fora de procedimentos, parâmetros, processos ou da situação prevista?
          Então <strong>PARE e busque ajuda</strong>. Ache a regra e volte ao
          passo a passo.
        </p>
      </Destaque>

      <Titulo2>3. Análise de lições aprendidas</Titulo2>
      <Lista itens={fluxoCompleto.licoes} />
      <Paragrafo>
        As lições realimentam o planejamento pré-tarefa — o ciclo se fecha.
      </Paragrafo>

      <DiagramaOriginal
        src="/original/como-juntar-tudo-1.png"
        alt="Fluxograma completo de planejamento, execução e lições aprendidas"
      />
    </>
  ),

  "controles-criticos": (
    <>
      <Paragrafo>
        Os riscos com potencial de fatalidade e os controles que precisam estar
        implementados <strong>antes</strong> de iniciar o trabalho.
      </Paragrafo>

      <div className="my-6 grid gap-4 sm:grid-cols-2">
        {controlesCriticos.map((c) => (
          <ControleCard key={c.risco} c={c} />
        ))}
      </div>

      <Titulo2>Camadas de responsabilidade</Titulo2>
      <div className="my-6 space-y-3">
        {camadasResponsabilidade.map((c) => (
          <Cartao key={c.papel}>
            <h3 className="font-bold text-marca">{c.papel}</h3>
            <p className="mt-1 text-pretty">{c.responsabilidade}</p>
            <p className="mt-2 text-[0.9em] font-semibold text-texto-suave">
              Ferramenta: {c.ferramenta}
            </p>
          </Cartao>
        ))}
      </div>

      <Destaque tom="perigo" titulo="Pare e busque ajuda">
        <p>
          Cada camada reforça e apoia a linha de frente para{" "}
          <strong>iniciar</strong> um trabalho apenas se os controles críticos
          estiverem implementados e funcionando, e para{" "}
          <strong>interromper</strong> um trabalho se os controles críticos
          estiverem comprometidos.
        </p>
      </Destaque>

      <DiagramaOriginal
        src="/original/controles-criticos-8.png"
        alt="Diagrama das camadas de responsabilidade na verificação dos controles críticos"
      />
    </>
  ),

  investigacao: (
    <>
      <Destaque tom="marca">
        <p>
          O objetivo não é encontrar culpado. É descobrir{" "}
          <strong>por que fez sentido para a pessoa</strong> agir daquela forma
          naquele momento.
        </p>
      </Destaque>

      <Titulo2>Perguntas durante uma investigação</Titulo2>
      <Lista itens={investigacao} marcador="?" />
    </>
  ),

  versao: (
    <>
      <Titulo2>Versão do conteúdo</Titulo2>
      <Paragrafo>
        O conteúdo técnico deste guia corresponde à versão{" "}
        <strong>2019-08</strong> do Guia de Bolso de Desempenho Humano, com os
        formulários de DDS e CPT na Revisão nº 2/2019.
      </Paragrafo>

      <Titulo2>Sobre esta publicação</Titulo2>
      <Paragrafo>
        Esta é uma reescrita do guia originalmente publicado em Google Sites. O
        conteúdo foi migrado integralmente, incluindo os diagramas que antes
        existiam apenas como imagem — agora em HTML, legíveis no celular,
        pesquisáveis e acessíveis a leitores de tela.
      </Paragrafo>

      <Destaque tom="alerta" titulo="Conferência">
        <p>
          Onde havia um diagrama no original, a página traz um bloco “ver
          diagrama original” com a imagem de origem, para conferir a fidelidade
          da transcrição.
        </p>
      </Destaque>
    </>
  ),
};
