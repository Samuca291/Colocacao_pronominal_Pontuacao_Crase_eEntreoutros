import { topicos } from "../dados";
import type { Capitulo as Cap } from "../dados/tipos";
import { BlocoView } from "./Blocos";
import { Margem } from "./Margem";
import { rico } from "./rico";

const PAGINA = "pagina px-5 sm:px-8 xl:grid xl:grid-cols-[minmax(0,40rem)_minmax(0,18.5rem)] xl:gap-x-14 xl:px-12";

export function Faixa({ id, titulo, texto }: { id: string; titulo: string; texto: string }) {
  return (
    <header className="bg-moldura px-5 pb-9 pt-12 text-moldura-tinta sm:px-8 sm:pb-11 sm:pt-16 xl:px-12">
      <h2 id={id} className="titulo-largo max-w-[14ch] text-[clamp(2.75rem,7vw,5rem)]">
        {titulo}
      </h2>
      <p className="mt-4 max-w-[36rem] text-[1.1875rem] leading-snug text-moldura-suave [text-wrap:pretty]">{texto}</p>
    </header>
  );
}

export function Capitulo({ c }: { c: Cap }) {
  return (
    <section aria-labelledby={c.id}>
      <Faixa id={c.id} titulo={c.t} texto={c.pergunta} />

      {c.abre && (
        <div className={`${PAGINA} pt-10`}>
          <div className="space-y-6">
            {c.abre.map((b, i) => (
              <BlocoView key={i} b={b} />
            ))}
          </div>
        </div>
      )}

      {c.grupos.map((g, gi) => (
        <div key={gi}>
          {g.t && (
            <div className={`${PAGINA} pt-20`}>
              <div className="border-t-4 border-peca pt-4">
                <h3 className="titulo-largo text-[2.5rem] text-peca-texto">{g.t}</h3>
                {g.sub && <p className="mt-2 text-[1.125rem] leading-snug text-tinta2">{g.sub}</p>}
              </div>
            </div>
          )}
          {g.topicos.map((t) => {
            const H = g.t ? "h4" : "h3";
            const n = topicos.find((x) => x.id === t.id)?.n_;
            return (
              <article key={t.id} id={t.id} data-topico className={`topico ${PAGINA} pt-14`}>
                <div className="space-y-5">
                  <H className="titulo-topico !mb-4">
                    <span className="mr-2.5 font-semibold text-gat-texto tabular-nums">§&nbsp;{n}</span>
                    {rico(t.t)}
                  </H>
                  {t.b.map((b, i) => (
                    <BlocoView key={i} b={b} nivel={g.t ? 5 : 4} />
                  ))}
                </div>
                <Margem notas={t.n} o={t.o} />
              </article>
            );
          })}
        </div>
      ))}
      <div className="h-24" />
    </section>
  );
}
