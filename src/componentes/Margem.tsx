import { Fragment } from "react";
import { linhasOriginais } from "../dados";
import type { Intervalo, Nota, TipoNota } from "../dados/tipos";
import { CertoAntigo, Contradicao, Errado, ErradoAntigo, Faltava, Pena, Seta, TrocaExemplo } from "../figuras/Marcas";
import { rico } from "./rico";

export const TIPOS: Record<TipoNota, { nome: string; Marca: typeof Errado; cor: string; risca: boolean }> = {
  erro: { nome: "Estava errado", Marca: Errado, cor: "text-errado", risca: true },
  contradicao: { nome: "O caderno se contradizia", Marca: Contradicao, cor: "text-errado", risca: true },
  faltava: { nome: "Estava incompleto", Marca: Faltava, cor: "text-anc", risca: false },
  exemplo: { nome: "O exemplo não servia", Marca: TrocaExemplo, cor: "text-peca-texto", risca: true },
  grafia: { nome: "Ajuste de escrita", Marca: Pena, cor: "text-tinta2", risca: true },
};

function NotaView({ n }: { n: Nota }) {
  const t = TIPOS[n.tipo];
  return (
    <li className="nota border-t border-fio pt-3 first:border-t-0 first:pt-0">
      <p className={`flex items-center gap-2 font-bold leading-snug ${t.cor}`}>
        <t.Marca className="size-[1.125rem] shrink-0" />
        {t.nome}
      </p>
      <p className={`mt-1.5 leading-snug text-tinta2 ${t.risca ? "riscado" : ""}`}>{rico(n.a)}</p>
      <p className="mt-1.5 leading-normal">{rico(n.d)}</p>
      {n.q && <p className="mt-1.5 text-[0.875rem] leading-snug text-tinta2">Fonte: {rico(n.q)}</p>}
    </li>
  );
}

/** {{X}} e {{V}} são as duas marcas gráficas do .docx, mostradas como eram. */
function literal(x: string) {
  return x.split(/(\{\{[XV]\}\})/).map((p, i) =>
    p === "{{X}}" ? (
      <ErradoAntigo key={i} className="inline size-5" />
    ) : p === "{{V}}" ? (
      <CertoAntigo key={i} className="inline size-5" />
    ) : (
      <Fragment key={i}>{p}</Fragment>
    ),
  );
}

export function Margem({ notas, o }: { notas?: Nota[]; o: Intervalo[] }) {
  const blocos = linhasOriginais(o);
  return (
    <aside className="mt-8 text-[0.9375rem] xl:mt-1.5">
      {notas && notas.length > 0 && <ul className="space-y-4">{notas.map((n, i) => <NotaView key={i} n={n} />)}</ul>}
      <details className={`original ${notas?.length ? "mt-5 border-t border-fio pt-3" : ""}`}>
        <summary className="flex w-fit items-center gap-1.5 rounded font-semibold text-anc hover:underline hover:underline-offset-4">
          <Seta className="gira size-4" strokeWidth={2.5} />
          Como estava no caderno
        </summary>
        <div className="mt-3 space-y-4 rounded border border-fio bg-folha px-4 py-3.5 leading-snug">
          {blocos.map((ls, i) => (
            <div key={i} className="space-y-1.5 [&+&]:border-t [&+&]:border-fio [&+&]:pt-4">
              {ls.map((l) => (
                <p key={l.n} className="whitespace-pre-line break-words">
                  {literal(l.x)}
                </p>
              ))}
            </div>
          ))}
        </div>
      </details>
    </aside>
  );
}
