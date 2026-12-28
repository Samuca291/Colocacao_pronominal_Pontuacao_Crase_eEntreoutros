import { useEffect, useRef, useState } from "react";
import { Caso, Rico, type CapituloT } from "./nucleo";
import { Abertura, Capa } from "./Abertura";
import { Fechamento } from "./Fechamento";
import { cap1 } from "./cap1";
import { cap2 } from "./cap2";
import { cap3 } from "./cap3";
import { cap4 } from "./cap4";
import { cap5 } from "./cap5";
import { cap6 } from "./cap6";
import { cap7 } from "./cap7";
import { cap8 } from "./cap8";
import { cap9 } from "./cap9";
import { aprofundar } from "./aprofundar";

const capitulos: CapituloT[] = aprofundar([cap1, cap2, cap3, cap4, cap8, cap5, cap6, cap9, cap7]);

type Item = { id: string; t: string; sub?: Item[] };
const indice: Item[] = [
  { id: "como-ler", t: "Como ler" },
  ...capitulos.map((c) => ({
    id: c.id,
    t: c.curto ?? c.titulo,
    sub: c.grupos.map((g) => ({ id: g.id, t: g.curto ?? g.titulo })),
  })),
  { id: "decisoes", t: "Decisões fáceis de trocar" },
  { id: "correcoes", t: "O que foi corrigido" },
  { id: "fontes", t: "Fontes e limites" },
];

function ListaIndice({ atual, aoIr }: { atual?: string; aoIr?: () => void }) {
  return (
    <ul className="lista-ind">
      {indice.map((c) => (
        <li key={c.id}>
          <a className={`n1${atual === c.id ? " aqui" : ""}`} aria-current={atual === c.id ? "location" : undefined} href={`#${c.id}`} onClick={aoIr}>{c.t}</a>
          {c.sub && (
            <ul className="sub">
              {c.sub.map((s) => (
                <li key={s.id}>
                  <a className={atual === s.id ? "aqui" : ""} aria-current={atual === s.id ? "location" : undefined} href={`#${s.id}`} onClick={aoIr}>{s.t}</a>
                </li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ul>
  );
}

/** marca no índice o trecho que está sendo lido */
function useAtual() {
  const [atual, setAtual] = useState<string>();
  useEffect(() => {
    const ids = indice.flatMap((c) => [c.id, ...(c.sub ?? []).map((s) => s.id)]);
    const els = ids.map((i) => document.getElementById(i)).filter(Boolean) as HTMLElement[];
    let marcado = 0;
    const ver = () => {
      marcado = 0;
      let a: string | undefined;
      for (const el of els) if (el.getBoundingClientRect().top < 200) a = el.id;
      setAtual(a);
    };
    const rolar = () => { if (!marcado) marcado = requestAnimationFrame(ver); };
    ver();
    window.addEventListener("scroll", rolar, { passive: true });
    return () => { window.removeEventListener("scroll", rolar); cancelAnimationFrame(marcado); };
  }, []);
  return atual;
}

export default function App() {
  const atual = useAtual();
  const folha = useRef<HTMLDialogElement>(null);
  const lateral = useRef<HTMLElement>(null);

  useEffect(() => {
    const nav = lateral.current;
    const a = nav?.querySelector<HTMLElement>("[aria-current]");
    if (!nav || !a) return;
    const n = nav.getBoundingClientRect(), r = a.getBoundingClientRect();
    if (r.top < n.top + 60 || r.bottom > n.bottom - 60) nav.scrollTop += r.top - n.top - n.height / 2;
  }, [atual]);

  return (
    <>
      <Capa />
      <div className="com-indice">
        <div className="indice"><nav aria-label="Índice" ref={lateral}><ListaIndice atual={atual} /></nav></div>
        <main className="moldura pagina">
          <Abertura />
          {capitulos.map((c) => (
            <section key={c.id} aria-labelledby={c.id}>
              <h2 className="cap" id={c.id}>{c.titulo}</h2>
              <p className="cap-intro"><Rico t={c.intro} /></p>
              {c.figura}
              {c.grupos.map((g) => (
                <section key={g.id} aria-labelledby={g.id}>
                  <h3 className="grupo" id={g.id}>{g.titulo}</h3>
                  {g.intro && <p className="grupo-intro"><Rico t={g.intro} /></p>}
                  {g.figura}
                  {g.casos.map((k) => <Caso key={k.id} c={k} />)}
                </section>
              ))}
            </section>
          ))}
          <Fechamento capitulos={capitulos} />
        </main>
      </div>
      <button className="abre-ind" onClick={() => folha.current?.showModal()}>Índice</button>
      <dialog className="folha-ind" ref={folha} aria-label="Índice" onClick={(e) => { if (e.target === folha.current) folha.current?.close(); }}>
        <div className="folha-topo"><span>Índice</span><button onClick={() => folha.current?.close()}>Fechar</button></div>
        <div className="folha-corpo"><ListaIndice atual={atual} aoIr={() => folha.current?.close()} /></div>
      </dialog>
    </>
  );
}
