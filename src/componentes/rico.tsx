import type { ReactNode } from "react";
import { numeroDe } from "../dados";
import { Vai } from "../figuras/Marcas";

const MARCAS = /\*\*(.+?)\*\*|_(.+?)_|\{r:([^}]+)\}|\{([gpa]):([^}]+)\}|\[\[(.+?)\]\]|~~(.+?)~~/;

/** O caractere → não existe nas fontes do caderno, então vira desenho. */
function comSeta(texto: string, base: string): ReactNode {
  if (!texto.includes("→")) return texto;
  return texto.split("→").flatMap((p, i) =>
    i === 0
      ? [p]
      : [
          <Vai key={`${base}-${i}`} className="inline-block h-[0.95em] w-[1.1em] align-[-0.12em] text-gat-texto" strokeWidth={2.4} />,
          <span key={`${base}-s${i}`} className="sr-only"> vira </span>,
          p,
        ],
  );
}

/** Converte a marcação dos dados (ver dados/tipos.ts) em elementos. */
export function rico(texto: string): ReactNode[] {
  const saida: ReactNode[] = [];
  let resto = texto;
  let i = 0;
  while (resto) {
    const m = MARCAS.exec(resto);
    if (!m) {
      saida.push(comSeta(resto, `f${i}`));
      break;
    }
    if (m.index > 0) saida.push(comSeta(resto.slice(0, m.index), `t${i}`));
    const [, forte, fala, ref, papel, dentro, oculto, riscado] = m;
    const key = i++;
    if (forte) saida.push(<strong key={key} className="font-bold">{rico(forte)}</strong>);
    else if (fala) saida.push(<span key={key} className="fala">{rico(fala)}</span>);
    else if (ref)
      saida.push(
        <a key={key} className="ref" href={`#${ref}`}>
          § {numeroDe(ref)}
        </a>,
      );
    else if (papel) saida.push(<span key={key} className={papel}>{dentro}</span>);
    else if (oculto) saida.push(<span key={key} className="oculto">[{rico(oculto)}]</span>);
    else if (riscado) saida.push(<s key={key} className="riscado">{rico(riscado)}</s>);
    resto = resto.slice(m.index + m[0].length);
  }
  return saida;
}
