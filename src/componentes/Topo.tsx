import { comNotas, topicos, totalNotas } from "../dados";
import { edital } from "../dados/fechamento";
import { Certo, Divergem, Duas, Errado } from "../figuras/Marcas";
import { FiguraComLegenda } from "./Blocos";
import { TIPOS } from "./Margem";
import { rico } from "./rico";

const GRADE = "px-5 sm:px-8 xl:grid xl:grid-cols-[minmax(0,40rem)_minmax(0,18.5rem)] xl:gap-x-14 xl:px-12";

export function Topo() {
  return (
    <>
      <header className="bg-moldura px-5 pb-10 pt-12 text-moldura-tinta sm:px-8 sm:pt-16 xl:px-12 xl:pb-14">
        <h1 className="titulo-largo text-[clamp(4.25rem,15vw,11.5rem)] !leading-[0.86] !tracking-normal">Português</h1>
        <div className="mt-7 max-w-[62rem] gap-x-14 sm:mt-9 xl:grid xl:grid-cols-[minmax(0,40rem)_minmax(0,18.5rem)]">
          <p className="text-[1.375rem] leading-snug [text-wrap:pretty]">
            Caderno de erro para o TJ-SP, revisto linha por linha com apoio das gramáticas e de provas da VUNESP.
          </p>
          <p className="mt-4 leading-snug text-moldura-suave xl:mt-1">
            {topicos.length} tópicos. {comNotas} deles tinham algo a corrigir ou completar, num total de {totalNotas} anotações na
            margem. Caderno original de 20/05/2024.
          </p>
        </div>
      </header>

      <section aria-labelledby="como-ler" className={`pagina ${GRADE} pt-12`}>
        <div className="space-y-6">
          <h2 id="como-ler" className="titulo-topico">
            Como ler
          </h2>
          <p>
            Toda regra deste caderno tem três papéis. Eles têm sempre a mesma cor e a mesma forma, no texto e nos desenhos.
          </p>
          <FiguraComLegenda
            f={{
              tipo: "fila",
              itens: [
                { f: "g", t: "Nada", r: "gatilho" },
                { f: "p", t: "me", r: "peça" },
                { f: "a", t: "faz", r: "âncora" },
                { f: "n", t: "querer sair" },
              ],
              arcos: [{ de: 0, para: 1, t: "age sobre" }],
            }}
            leg="Primeira frase de próclise do caderno. Primeiro acho o gatilho, depois decido a peça."
          />
          <dl className="space-y-3">
            <div>
              <dt className="inline">
                <span className="fala g">gatilho</span>
              </dt>
              <dd className="inline"> é quem manda: a palavra que atrai, o verbo que pede preposição, o trecho que saiu do lugar.</dd>
            </div>
            <div>
              <dt className="inline">
                <span className="fala p">peça</span>
              </dt>
              <dd className="inline"> é o que eu preciso decidir: a posição do pronome, o acento em “a”, a vírgula.</dd>
            </div>
            <div>
              <dt className="inline">
                <span className="fala a">âncora</span>
              </dt>
              <dd className="inline"> é onde a peça se apoia: o verbo, o nome feminino, o resto da oração.</dd>
            </div>
          </dl>
          <p>
            {rico("Letra com serifa, _como esta_, é a língua que estou examinando. Letra sem serifa sou eu explicando. Entre colchetes fica o que a frase deixou [[subentendido]].")}
          </p>
        </div>

        <div className="mt-8 text-[0.9375rem] xl:mt-1.5">
          <h3 className="font-bold">Marcas do texto</h3>
          <ul className="mt-2.5 space-y-2">
            <li className="flex items-center gap-2.5">
              <Certo className="size-5 text-certo" /> Correto pela norma
            </li>
            <li className="flex items-center gap-2.5">
              <Errado className="size-5 text-errado" /> Errado pela norma
            </li>
            <li className="flex items-center gap-2.5">
              <Duas className="size-5 text-certo" /> As duas formas valem
            </li>
            <li className="flex items-center gap-2.5">
              <Divergem className="size-5 text-gat-texto" /> Os gramáticos divergem
            </li>
          </ul>
          <h3 className="mt-6 font-bold">Marcas da margem</h3>
          <ul className="mt-2.5 space-y-2">
            {Object.values(TIPOS).map((t) => (
              <li key={t.nome} className={`flex items-center gap-2.5 ${t.cor}`}>
                <t.Marca className="size-5" /> <span className="text-tinta">{t.nome}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 leading-snug text-tinta2">
            O texto antigo está guardado em cada tópico, em “Como estava no caderno”.
          </p>
        </div>
      </section>

      <section aria-labelledby="edital" className={`pagina ${GRADE} pb-20 pt-16`}>
        <div>
          <h2 id="edital" className="titulo-topico">
            Edital de Português do TJ-SP
          </h2>
          <ol className="mt-5">
            {edital.map((e, i) => (
              <li key={i} className="grid grid-cols-[2.25rem_minmax(0,1fr)] border-t border-fio py-3 first:border-t-0">
                <span className="font-bold text-anc tabular-nums">{i + 1}.</span>
                <div>
                  <p>{e.t}</p>
                  {(e.riscado || e.onde.length > 0) && (
                    <p className="mt-0.5 flex flex-wrap gap-x-4 text-[0.9375rem]">
                      {e.onde.map((o) => (
                        <a key={o.id} className="ref" href={`#${o.id}`}>
                          {o.t}
                        </a>
                      ))}
                      {e.riscado && <span className="text-tinta2">riscado no caderno</span>}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="mt-6 space-y-4 text-[0.9375rem] leading-snug xl:mt-1.5">
          <p>
            Os itens com link têm anotações neste caderno. Os outros não têm nenhuma, inclusive <strong className="font-bold">concordância</strong>, que
            aparece riscada, mas sem uma linha escrita.
          </p>
          <p className="text-tinta2">
            <span className="riscado">Edital de portugês</span>
            <br />
            Edital de <strong className="font-bold text-tinta">português</strong>
          </p>
        </div>
      </section>
    </>
  );
}
