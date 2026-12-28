import docx from "../../repositorio-original/PORTUGUES.docx?url";
import { graves, numeroDe } from "../dados";
import { type Fonte, decisoes, gramaticas, provas } from "../dados/fechamento";
import { Certo, CertoAntigo, Errado, ErradoAntigo } from "../figuras/Marcas";
import { Faixa } from "./Capitulo";
import { rico } from "./rico";

function ListaFontes({ itens }: { itens: Fonte[] }) {
  return (
    <ul className="mt-3 space-y-3">
      {itens.map((f) => (
        <li key={f.url} className="leading-snug">
          <a href={f.url} target="_blank" rel="noreferrer" className="ref !whitespace-normal">
            {f.nome}
          </a>
          <span className="block text-[0.9375rem] text-tinta2">{f.uso}</span>
        </li>
      ))}
    </ul>
  );
}

export function Fim() {
  return (
    <>
      <section aria-labelledby="decisoes">
        <Faixa id="decisoes" titulo="O que mais confunde" texto="As decisões mais fáceis de trocar. Leio esta lista por último, antes da prova." />
        <ol className="max-w-[70rem] gap-x-14 px-5 py-10 sm:px-8 xl:columns-2 xl:px-12">
          {decisoes.map((d, i) => (
            <li key={i} className="grid break-inside-avoid grid-cols-[2.25rem_minmax(0,1fr)] py-2.5">
              <span className="font-bold text-anc tabular-nums">{i + 1}.</span>
              <span>
                {rico(d.x)}{" "}
                <a className="ref" href={`#${d.id}`}>
                  § {numeroDe(d.id)}
                </a>
              </span>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="correcoes" className="px-5 pt-10 sm:px-8 xl:px-12">
        <h2 id="correcoes" className="titulo-topico">
          Todas as correções
        </h2>
        <p className="mt-3 max-w-[40rem]">
          São {graves.length} pontos em que o caderno afirmava algo errado ou se contradizia. O que estava só incompleto ou com erro de
          escrita fica na margem de cada tópico.
        </p>
        <table className="tab mt-6 max-w-[64rem]">
          <thead>
            <tr>
              <th scope="col" className="w-16">
                §
              </th>
              <th scope="col" className="sm:w-[42%]">
                No caderno
              </th>
              <th scope="col">Como fica</th>
            </tr>
          </thead>
          <tbody>
            {graves.map((g, i) => (
              <tr key={i}>
                <td>
                  <a className="ref" href={`#${g.id}`}>
                    § {g.n_}
                  </a>
                </td>
                <td className="text-tinta2" data-l="No caderno">
                  <span className="riscado">{rico(g.a)}</span>
                </td>
                <td data-l="Como fica">{rico(g.d)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section aria-labelledby="fontes" className="max-w-[70rem] px-5 pb-24 pt-20 sm:px-8 xl:px-12">
        <h2 id="fontes" className="titulo-topico">
          Fontes e limites
        </h2>
        <div className="mt-4 max-w-[40rem] space-y-4">
          <p>
            Não encontrei lista de gramáticos publicada pela VUNESP para esta prova, nem bibliografia de Português nas descrições do
            edital que consultei. Usei os autores que aparecem em provas e correções:{" "}
            <strong className="font-bold">Bechara</strong> (citado pelo nome num enunciado feito pela banca),{" "}
            <strong className="font-bold">Cunha & Cintra</strong>, <strong className="font-bold">Rocha Lima</strong>,{" "}
            <strong className="font-bold">Cegalla</strong> e <strong className="font-bold">Luft</strong>.
          </p>
          <p>
            Consultei as gramáticas por transcrições e artigos, não pelos livros impressos. Os links mostram de onde saíram as posições
            nos pontos em disputa. As regras pacíficas seguem o que é comum às gramáticas escolares. As frases sem indicação de prova são do caderno ou foram inventadas como exemplo.
          </p>
        </div>
        <div className="mt-8 gap-x-14 md:grid md:grid-cols-2">
          <div>
            <h3 className="font-bold">Gramáticas e manuais</h3>
            <ListaFontes itens={gramaticas} />
          </div>
          <div className="mt-8 md:mt-0">
            <h3 className="font-bold">Edital e provas da VUNESP</h3>
            <ListaFontes itens={provas} />
          </div>
        </div>

        <h3 className="titulo-topico mt-16 !text-[1.375rem]">As marcas gráficas do documento</h3>
        <p className="mt-2 max-w-[40rem]">
          O .docx tinha dois desenhos vetoriais, um certo e um errado, e vários emojis fazendo o mesmo papel. Redesenhei os dois na
          mesma família de traço e troquei os emojis por eles. Todos os outros desenhos deste caderno são novos.
        </p>
        <div className="mt-5 grid max-w-[34rem] grid-cols-2 gap-4">
          {[
            { a: <CertoAntigo className="size-12" />, b: <Certo className="size-12 text-certo" />, n: "Certo" },
            { a: <ErradoAntigo className="size-12" />, b: <Errado className="size-12 text-errado" />, n: "Errado" },
          ].map((m) => (
            <figure key={m.n} className="rounded border border-fio bg-folha px-5 py-4">
              <div className="flex items-end justify-between">
                <div>
                  {m.a}
                  <span className="mt-1.5 block text-[0.9375rem] text-tinta2">antes</span>
                </div>
                <div>
                  {m.b}
                  <span className="mt-1.5 block text-[0.9375rem] text-tinta2">agora</span>
                </div>
              </div>
              <figcaption className="sr-only">{m.n}: versão do documento e versão redesenhada</figcaption>
            </figure>
          ))}
        </div>

        <p className="so-tela mt-12">
          <a href={docx} download="PORTUGUÊS.docx" className="inline-block rounded-sm bg-peca px-5 py-3 font-semibold text-peca-tinta hover:underline hover:underline-offset-4">
            Baixar o documento original (.docx)
          </a>
        </p>
      </section>
    </>
  );
}
