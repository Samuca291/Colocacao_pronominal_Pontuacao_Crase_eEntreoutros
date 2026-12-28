import type { ReactNode } from "react";
import type { Bloco, Figura, Juizo } from "../dados/tipos";
import { Fila } from "../figuras/Fila";
import { Cartao, Certo, Divergem, Duas, Errado, Vira } from "../figuras/Marcas";
import { Conjuntos, Decisao, Encaixe, Ponte, Quadro, Soma } from "../figuras/Outras";
import { rico } from "./rico";

const JUIZO: Record<Juizo, { nome: string; Marca: typeof Certo; cor: string }> = {
  certo: { nome: "Correto", Marca: Certo, cor: "text-certo" },
  errado: { nome: "Errado", Marca: Errado, cor: "text-errado" },
  duas: { nome: "As duas formas valem", Marca: Duas, cor: "text-certo" },
};

function desenhar(f: Figura, rotulo: string): ReactNode {
  switch (f.tipo) {
    case "fila":
      return <Fila linhas={[{ itens: f.itens, arcos: f.arcos }]} rotulo={rotulo} />;
    case "filas":
      return <Fila linhas={f.linhas} rotulo={rotulo} />;
    case "soma":
      return <Soma f={f} rotulo={rotulo} />;
    case "quadro":
      return <Quadro rotulo={rotulo} />;
    case "ponte":
      return <Ponte f={f} rotulo={rotulo} />;
    case "encaixe":
      return <Encaixe f={f} rotulo={rotulo} />;
    case "conjuntos":
      return <Conjuntos rotulo={rotulo} />;
    case "decisao":
      return <Decisao f={f} rotulo={rotulo} />;
  }
}

export function FiguraComLegenda({ f, leg }: { f: Figura; leg: string }) {
  return (
    <figure>
      <div className="rounded border border-fio bg-folha px-1.5 py-5 sm:px-6">{desenhar(f, leg)}</div>
      <figcaption className="mt-2.5 text-[0.9375rem] leading-snug text-tinta2">{leg}</figcaption>
    </figure>
  );
}

export function BlocoView({ b, nivel = 4 }: { b: Bloco; nivel?: 4 | 5 }) {
  switch (b.k) {
    case "p":
      return <p>{rico(b.x)}</p>;

    case "caso": {
      const H = `h${nivel}` as const;
      return (
        <H className="w-fit rounded-sm bg-anc-suave px-2.5 py-1 text-[1.0625rem] font-bold leading-snug [:not(:first-child)]:mt-3">
          {b.x}
        </H>
      );
    }

    case "regra":
      return (
        <div>
          <p className="text-[1.1875rem] font-semibold leading-snug [text-wrap:pretty]">{rico(b.x)}</p>
          {b.passos && (
            <ol className="mt-3 space-y-1.5">
              {b.passos.map((p, i) => (
                <li key={i} className="grid grid-cols-[1.75rem_minmax(0,1fr)]">
                  <span className="font-bold text-anc tabular-nums">{i + 1}.</span>
                  <span>{rico(p)}</span>
                </li>
              ))}
            </ol>
          )}
        </div>
      );

    case "ex": {
      const j = b.j && JUIZO[b.j];
      return (
        <div className="folha-ex rounded border border-fio bg-folha px-5 py-4 sm:px-6 sm:py-5">
          <p className="flex flex-wrap items-center gap-x-3 text-[0.9375rem] font-bold leading-none">
            <span>EX.</span>
            {j && (
              <span className={`flex items-center gap-1.5 ${j.cor}`}>
                <j.Marca className="size-[1.125rem]" />
                {j.nome}
              </span>
            )}
          </p>
          <p className="frase mt-2.5">{rico(b.x)}</p>
          {b.partes && (
            <dl className="partes mt-4">
              {b.partes.map(([t, x], i) => (
                <div key={i} className="contents">
                  <dt className="fala leading-[1.5]">({rico(t)})</dt>
                  <dd>{rico(x)}</dd>
                </div>
              ))}
            </dl>
          )}
          {b.fecho && <p className={b.partes ? "mt-4 border-t border-fio pt-3.5" : "mt-3"}>{rico(b.fecho)}</p>}
        </div>
      );
    }

    case "troca":
      return (
        <div className="folha-ex rounded bg-gat-suave px-5 py-4 sm:px-6 sm:py-5">
          <p className="font-bold leading-snug">{b.t}:</p>
          <p className="frase mt-2 !text-[1.1875rem]">{rico(b.de)}</p>
          <div className="mt-1 grid grid-cols-[1.75rem_minmax(0,1fr)] items-start gap-x-2">
            <Vira className="mt-1.5 size-6 text-gat-texto" />
            <p className="frase !text-[1.3125rem]">{rico(b.para)}</p>
          </div>
          <p className="mt-3">{rico(b.x)}</p>
        </div>
      );

    case "duvida":
      return (
        <div>
          <p className="font-bold leading-snug text-anc [text-wrap:pretty]">{rico(b.q)}</p>
          <p className="mt-1">{rico(b.x)}</p>
        </div>
      );

    case "limite":
      return (
        <div className="grid grid-cols-[1.75rem_minmax(0,1fr)] gap-x-2">
          <Divergem className="mt-0.5 size-6 text-gat-texto" />
          <div>
            <p className="font-bold leading-snug">Onde os gramáticos divergem</p>
            <p className="mt-1">{rico(b.x)}</p>
          </div>
        </div>
      );

    case "prova":
      return (
        <div className="folha-ex rounded border-2 border-peca px-5 py-4 sm:px-6 sm:py-5">
          <p className="flex items-start gap-2.5 font-bold leading-snug">
            <Cartao className="mt-px h-5 w-7 shrink-0 text-peca-texto" />
            <span>Na prova: {b.p}</span>
          </p>
          {b.x && <p className="mt-2.5">{rico(b.x)}</p>}
          {b.itens && (
            <ul className="mt-3 space-y-3.5">
              {b.itens.map(([j, t, x], i) => {
                const J = JUIZO[j];
                return (
                  <li key={i} className="grid grid-cols-[1.75rem_minmax(0,1fr)] gap-x-2">
                    <J.Marca className={`mt-1.5 size-5 ${J.cor}`} />
                    <div>
                      <span className="sr-only">{J.nome}: </span>
                      <p className="frase !text-[1.1875rem] !leading-[1.45]">{rico(t)}</p>
                      <p className="mt-0.5 text-[0.9375rem] leading-snug text-tinta2">{rico(x)}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      );

    case "lista":
      return (
        <ul className="space-y-1.5">
          {b.itens.map((x, i) => (
            <li key={i}>{rico(x)}</li>
          ))}
        </ul>
      );

    case "tabela":
      return (
        <table className="tab">
          <thead>
            <tr>
              {b.cab.map((c) => (
                <th key={c} scope="col">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {b.lin.map((l, i) => (
              <tr key={i}>
                {l.map((c, k) => (
                  <td key={k} data-l={b.cab[k]}>
                    {rico(c)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      );

    case "mnemo":
      return (
        <div className="folha-ex rounded bg-peca-suave px-5 py-4 sm:px-6 sm:py-5">
          <p className="titulo-largo text-[1.75rem] !leading-none text-peca-texto">{b.s}</p>
          <dl className="mt-3.5 grid grid-cols-[minmax(3rem,max-content)_minmax(0,1fr)] gap-x-4 gap-y-1.5">
            {b.partes.map(([s, x], i) => (
              <div key={i} className="contents">
                <dt className="font-bold">{s}</dt>
                <dd>{rico(x)}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3.5">
            <strong className="font-bold">Onde o atalho falha:</strong> {rico(b.falha)}
          </p>
        </div>
      );

    case "fig":
      return <FiguraComLegenda f={b.f} leg={b.leg} />;
  }
}
