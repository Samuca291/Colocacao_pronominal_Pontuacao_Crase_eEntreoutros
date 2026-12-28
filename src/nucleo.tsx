import { Fragment, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from "react";

/* ------------------------------------------------------------------
   Papéis gramaticais. Cada letra vira uma cor e um rótulo.
   a comando (atrativa, regente, conectivo) · p pronome átono · v verbo
   r preposição · t artigo/outro "a" · c crase · s sujeito · o complemento
   i trecho encaixado · e ponto do erro · g vírgula certa · f falta sinal
   u subentendido · n palavra em foco · k conectivo que não atrai
------------------------------------------------------------------- */
export type Papel = "a" | "p" | "v" | "r" | "t" | "c" | "s" | "o" | "i" | "e" | "g" | "f" | "u" | "n" | "k";
export type Veredito = "ok" | "no" | "fac" | "sen" | "inf";
export type Linha = [Veredito, string];

export type ExemploT = {
  /** frase(s) analisada(s) */
  f: string | Linha[];
  /** leitura das partes: [termo, explicação] */
  p?: [string, string][];
  /** troca de um detalhe */
  m?: string;
  /** título alternativo de "m" */
  mt?: string;
  /** de onde veio */
  fonte?: string;
};

export type ProvaT = {
  fonte: string;
  enunciado: string;
  alts: [letra: string, frase: string, comentario: string, certa?: boolean][];
  fecho?: string;
};

export type CasoT = {
  id: string;
  titulo: string;
  curto?: string;
  oque: string;
  regra?: string[];
  passos?: string[];
  figura?: ReactNode;
  corrige?: [de: string, para: string, porque: string][];
  ex: ExemploT[];
  duvida?: [string, string];
  prova?: ProvaT;
  extra?: ReactNode;
};

export type GrupoT = { id: string; titulo: string; curto?: string; intro?: string; figura?: ReactNode; casos: CasoT[] };
export type CapituloT = { id: string; titulo: string; curto?: string; intro: string; figura?: ReactNode; grupos: GrupoT[] };

/* ------------------------------ ícones ----------------------------- */
export const IcoCerto = ({ t = 17 }: { t?: number }) => (
  <svg width={t} height={t} viewBox="0 0 20 20" aria-hidden="true"><path d="M3.4 10.8l4.3 4.4L16.8 4.9" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
export const IcoErro = ({ t = 17 }: { t?: number }) => (
  <svg width={t} height={t} viewBox="0 0 20 20" aria-hidden="true"><path d="M4.4 4.4l11.2 11.2M15.6 4.4L4.4 15.6" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" /></svg>
);
export const IcoDuas = ({ t = 18 }: { t?: number }) => (
  <svg width={t} height={t} viewBox="0 0 20 20" aria-hidden="true"><path d="M2.5 7h13.2M12.3 3.2L16.4 7l-4.1 3.6M17.5 13H4.3M7.7 9.6L3.6 13l4.1 3.8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
export const IcoSentido = ({ t = 18 }: { t?: number }) => (
  <svg width={t} height={t} viewBox="0 0 20 20" aria-hidden="true"><path d="M3 16.5c0-5 7-3.6 7-9M17 16.5c0-5-7-3.6-7-9" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /><circle cx="10" cy="4.6" r="2.4" fill="currentColor" /></svg>
);
const IcoTroca = () => (
  <svg width="23" height="23" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M4 9.5A8.2 8.2 0 0 1 19 8M20 14.5A8.2 8.2 0 0 1 5 16" fill="none" stroke="#0b4250" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M19.7 3.6V8.4h-4.8M4.3 20.4v-4.8h4.8" fill="none" stroke="#0b4250" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const TXT_VEREDITO: Record<Veredito, string> = { ok: "Correto", no: "Errado", fac: "Vale", sen: "Sentido", inf: "Original" };
export function Vere({ v }: { v: Veredito }) {
  return (
    <span className={`vere ${v}`}>
      {v === "ok" && <IcoCerto />}
      {v === "no" && <IcoErro />}
      {v === "fac" && <IcoDuas />}
      {v === "sen" && <IcoSentido />}
      {TXT_VEREDITO[v]}
    </span>
  );
}

/* ------------------------- texto com marcação ---------------------- */
/*  **forte** · {p:me} termo colorido · “citação” vai para a serifa    */
const RE_RICO = /(\*\*[^*]+\*\*|\{[a-z]:[^}]+\}|“[^”]+”)/g;
export function Rico({ t }: { t: string }) {
  return (
    <>
      {t.split(RE_RICO).map((x, i) => {
        if (!x) return null;
        if (x.startsWith("**")) return <strong key={i}><Rico t={x.slice(2, -2)} /></strong>;
        if (x.startsWith("{") && x[2] === ":") return <span key={i} className={`termo p-${x[1]}`}>{x.slice(3, -1)}</span>;
        if (x.startsWith("“")) return <q key={i} className="frag">“<Rico t={x.slice(1, -1)} />”</q>;
        return <Fragment key={i}>{x}</Fragment>;
      })}
    </>
  );
}

/* --------------------------- frase analisada ----------------------- */
type Tok = {
  marcado: boolean; t: string; r?: Papel; l?: string;
  para: { i: number; corta: boolean }[];
  pre: string; pos: string; esq: boolean; dir: boolean; n: number;
};
const PONT = /^[,.;:!?”"')\]…]+/;

/** [palavra|papel|rótulo|destino]  destino = índice do token ligado por arco; "x" antes = ligação cortada */
export function analisar(s: string): Tok[] {
  const out: Tok[] = [];
  const re = /\[([^\]|]+)\|([^\]]*)\]/g;
  let fim = 0, n = 0, m: RegExpExecArray | null;
  while ((m = re.exec(s))) {
    let antes = s.slice(fim, m.index);
    let pre = "";
    const abre = /[“("‘]+$/.exec(antes);
    if (abre) { pre = abre[0]; antes = antes.slice(0, -pre.length); }
    if (antes) out.push({ marcado: false, t: antes, para: [], pre: "", pos: "", esq: false, dir: false, n: -1 });
    const [r, l, d] = m[2].split("|");
    fim = m.index + m[0].length;
    let pos = "";
    const p = PONT.exec(s.slice(fim));
    if (p) { pos = p[0]; fim += pos.length; }
    const ant = s[m.index - 1];
    const dep = s[fim];
    out.push({
      marcado: true, t: m[1], r: r as Papel, l: l || undefined,
      para: d ? d.split(",").map((x) => ({ corta: x.startsWith("x"), i: Number(x.replace("x", "")) })) : [],
      pre, pos,
      esq: !pre && ant !== undefined && ant !== " " && m.index !== 0,
      dir: !pos && dep !== undefined && dep !== " ",
      n: n++,
    });
  }
  if (fim < s.length) out.push({ marcado: false, t: s.slice(fim), para: [], pre: "", pos: "", esq: false, dir: false, n: -1 });
  return out;
}

const COR: Record<Papel, string> = {
  a: "#a3126f", p: "#5b33ba", v: "#a5420b", r: "#0b5cab", t: "#8a6500", c: "#08703f",
  s: "#3d4f59", o: "#3d4f59", i: "#3d4f59", e: "#bf1420", g: "#0b4250", f: "#bf1420", u: "#566770", n: "#3d4f59", k: "#3d4f59",
};

/** o rótulo pode avançar sob o vizinho quando ele é texto corrido, sem rótulo próprio */
const folga = (v: Tok | undefined, colado: boolean, antes: boolean) =>
  !colado && !!v && !v.marcado && v.t.trim().length >= 3 && (antes ? /\s$/.test(v.t) : /^\s/.test(v.t));

type Arco = { d: string; ponta: string; cor: string; corta?: [number, number]; x0: number; y0: number };

export function Frase({ s }: { s: string }) {
  const toks = useMemo(() => analisar(s), [s]);
  const comArco = useMemo(() => {
    const set = new Set<number>();
    toks.forEach((t) => t.para.forEach((p) => { set.add(t.n); set.add(p.i); }));
    return set;
  }, [toks]);
  const caixa = useRef<HTMLParagraphElement>(null);
  const refs = useRef<Record<number, HTMLSpanElement | null>>({});
  const [arcos, setArcos] = useState<Arco[]>([]);

  useLayoutEffect(() => {
    if (!comArco.size || !caixa.current) return;
    const el = caixa.current;
    const medir = () => {
      const b = el.getBoundingClientRect();
      if (!b.width) return;
      const novos: Arco[] = [];
      const porN = new Map(toks.filter((t) => t.marcado).map((t) => [t.n, t]));
      toks.forEach((origem) => {
        origem.para.forEach((destino) => {
          // quem pede a preposição é o verbo ou o nome: o arco sempre parte dele
          const outro = porN.get(destino.i);
          const inverte = !!outro && (origem.r === "r" || origem.r === "c") && (outro.r === "v" || outro.r === "a");
          const t = inverte ? outro : origem;
          const alvo = inverte ? { ...destino, i: origem.n } : destino;
          const A = refs.current[t.n], B = refs.current[alvo.i];
          if (!A || !B) return;
          const ra = A.getBoundingClientRect(), rb = B.getBoundingClientRect();
          if (Math.abs(ra.top - rb.top) > 6) return; // quebrou de linha: cores e rótulos bastam
          const x0 = ra.left + ra.width / 2 - b.left, x1 = rb.left + rb.width / 2 - b.left;
          const y0 = ra.top - b.top - 2, y1 = rb.top - b.top - 2;
          const h = Math.min(21, 11 + Math.abs(x1 - x0) * 0.07);
          const dir = x1 > x0 ? 1 : -1;
          const topo = Math.min(y0, y1) - h * 1.18;
          const c = Math.min(Math.abs(x1 - x0) * 0.28, 46) * dir;
          const cor = COR[t.r ?? "n"];
          const d = `M${x0.toFixed(1)} ${y0.toFixed(1)} C${(x0 + c * 0.35).toFixed(1)} ${topo.toFixed(1)} ${(x1 - c * 0.35).toFixed(1)} ${topo.toFixed(1)} ${x1.toFixed(1)} ${(y1 - 1).toFixed(1)}`;
          const ponta = `M${(x1 - 4.6).toFixed(1)} ${(y1 - 6.4).toFixed(1)} L${x1.toFixed(1)} ${(y1 - 0.4).toFixed(1)} L${(x1 + 4.6).toFixed(1)} ${(y1 - 6.4).toFixed(1)}`;
          novos.push({ d, ponta, cor, x0, y0, corta: alvo.corta ? [(x0 + x1) / 2, Math.min(y0, y1) - h * 0.88] : undefined });
        });
      });
      setArcos(novos);
    };
    medir();
    const ro = new ResizeObserver(medir);
    ro.observe(el);
    let vivo = true;
    document.fonts?.ready.then(() => { if (vivo) medir(); });
    return () => { vivo = false; ro.disconnect(); };
  }, [toks, comArco]);

  return (
    <p className="frase" style={{ margin: 0 }} ref={caixa}>
      {comArco.size > 0 && (
        <svg className="arcos" aria-hidden="true">
          {arcos.map((a, i) => (
            <g key={i} fill="none" stroke={a.cor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d={a.d} strokeDasharray={a.corta ? "2.5 5" : undefined} />
              {!a.corta && <path d={a.ponta} />}
              <circle cx={a.x0} cy={a.y0} r="2.7" fill={a.cor} stroke="none" />
              {a.corta && (
                <g stroke="#bf1420" strokeWidth="2.6">
                  <circle cx={a.corta[0]} cy={a.corta[1]} r="7.4" fill="#fff" stroke="none" />
                  <path d={`M${a.corta[0] - 4} ${a.corta[1] - 4}l8 8M${a.corta[0] + 4} ${a.corta[1] - 4}l-8 8`} />
                </g>
              )}
            </g>
          ))}
        </svg>
      )}
      {toks.map((t, i) =>
        !t.marcado ? (
          <Fragment key={i}>{t.t}</Fragment>
        ) : t.r === "i" && t.t.length > 27 ? (
          <Fragment key={i}>{t.pre}<span className="m p-i">{t.t}</span>{t.pos}</Fragment>
        ) : (
          <span key={i} className={`tok${comArco.has(t.n) ? " arco" : ""}${t.esq ? " esq" : ""}${t.dir ? " dir" : ""}`}>
            <span className="pal">
              {t.pre}
              <span className={`m p-${t.r}${t.r === "e" && /^[,;:.]+$/.test(t.t) ? " sinal" : ""}`} ref={(el) => { refs.current[t.n] = el; }}>
                {t.r === "f" ? (
                  <svg width="15" height="19" viewBox="0 0 15 19" style={{ display: "inline", verticalAlign: "-0.32em" }} role="img" aria-label="falta sinal">
                    <path d="M2 17.5L7.5 6 13 17.5" fill="none" stroke="#bf1420" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ) : t.r === "u" ? `[${t.t}]` : t.t}
              </span>
              {t.pos}
            </span>
            {t.l && (
              <span className={`rot p-${t.r}`} aria-hidden="true" style={{ marginLeft: folga(toks[i - 1], t.esq, true) ? "-0.85rem" : undefined, marginRight: folga(toks[i + 1], t.dir, false) ? "-0.85rem" : undefined }}>{t.l}</span>
            )}
          </span>
        ),
      )}
    </p>
  );
}

/* ----------------------------- exemplo ----------------------------- */
const limpar = (x: string) => x.replace(/[“”"().,;:!?…]/g, "").trim();

/** cada palavra do termo recebe a cor do papel que ela tem na frase */
function Termo({ t, linhas }: { t: string; linhas: Linha[] }) {
  // procura primeiro na linha em que o termo aparece inteiro; depois nas corretas; por fim nas erradas
  const alvo = limpar(t).toLowerCase();
  const lidas = linhas.map(([v, f]) => ({ v, toks: analisar(f) }));
  const peso = (l: (typeof lidas)[number]) =>
    limpar(l.toks.map((x) => x.pre + x.t + x.pos).join("")).toLowerCase().includes(alvo) ? 0 : l.v !== "no" ? 1 : 2;
  const toks = [...lidas].sort((a, b) => peso(a) - peso(b)).flatMap((l) => l.toks).filter((x) => x.marcado && x.r !== "u");
  const cor = (w: string): Papel | undefined => {
    const k = limpar(w);
    if (!k) return undefined;
    const exato = toks.find((x) => limpar(x.t) === k) ?? toks.find((x) => limpar(x.t).toLowerCase() === k.toLowerCase());
    if (exato) return exato.r;
    if (k.length > 1) return toks.find((x) => limpar(x.t).toLowerCase().split(/[\s-]+/).includes(k.toLowerCase()))?.r;
    return undefined;
  };
  const inteiro = cor(t);
  if (inteiro) return <span className={`p-${inteiro}`}>({t})</span>;
  return (
    <>({t.split(/(\s+|-|\.\.\.)/).map((w, i) => {
      const c = cor(w);
      return c ? <span key={i} className={`p-${c}`}>{w}</span> : <Fragment key={i}>{w}</Fragment>;
    })})</>
  );
}

export function Exemplo({ e, n }: { e: ExemploT; n: number }) {
  const linhas: Linha[] = typeof e.f === "string" ? [["ok", e.f]] : e.f;
  return (
    <article className="ex">
      <div className="ex-topo">
        <span className="ex-n">EX. {n}</span>
        {e.fonte && <span className="ex-fonte">{e.fonte}</span>}
      </div>
      <div className="tira">
        {linhas.map(([v, f], i) => (
          <div key={i} className={`tira-linha ${v}`}><Vere v={v} /><Frase s={f} /></div>
        ))}
      </div>
      {e.p && (
        <dl className="partes">
          {e.p.map(([termo, txt], i) => (
            <Fragment key={i}>
              <dt><Termo t={termo} linhas={linhas} /></dt>
              <dd><Rico t={txt} /></dd>
            </Fragment>
          ))}
        </dl>
      )}
      {e.m && (
        <p className="muda"><IcoTroca /><span><b>{e.mt ?? "Se mudasse só isto:"}</b> <Rico t={e.m} /></span></p>
      )}
    </article>
  );
}

/* --------------------------- questão real -------------------------- */
export function Prova({ p }: { p: ProvaT }) {
  return (
    <aside className="prova" aria-label={`Questão de prova: ${p.fonte}`}>
      <div className="prova-topo"><span>Caiu na prova</span><span>{p.fonte}</span></div>
      <p className="prova-enun">{p.enunciado}</p>
      <ol className="alts">
        {p.alts.map(([l, f, c, certa]) => (
          <li key={l} className={`alt${certa ? " certa" : ""}`}>
            <span className="bolha" aria-label={certa ? `Alternativa ${l}, correta` : `Alternativa ${l}, errada`}>{l}</span>
            <div>
              <Frase s={f} />
              <p className="alt-com"><b>{certa ? "Correta." : "Errada."}</b> <Rico t={c} /></p>
            </div>
          </li>
        ))}
      </ol>
      {p.fecho && <p className="txt"><Rico t={p.fecho} /></p>}
    </aside>
  );
}

/* ------------------------------- caso ------------------------------ */
export function Corrige({ c }: { c: [string, string, string][] }) {
  return (
    <div className="corrige">
      <span className="rotulo">
        <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1.2-4.6L16.6 4a2 2 0 0 1 2.8 0l.6.6a2 2 0 0 1 0 2.8L8.6 18.8 4 20z" fill="none" stroke="#0b4250" strokeWidth="2" strokeLinejoin="round" /><path d="M14.4 6.2l3.4 3.4" stroke="#0b4250" strokeWidth="2" /></svg>
        Corrigido no seu caderno
      </span>
      {c.map(([de, para, pq], i) => (
        <span key={i}><del><Rico t={de} /></del> agora é <ins><Rico t={para} /></ins>. <Rico t={pq} /></span>
      ))}
    </div>
  );
}

export function Caso({ c }: { c: CasoT }) {
  return (
    <section aria-labelledby={c.id}>
      <h4 className="caso" id={c.id}>{c.titulo}</h4>
      <p className="txt"><Rico t={c.oque} /></p>
      {c.regra?.map((r, i) => <p className="txt" key={i}><Rico t={r} /></p>)}
      {c.passos && <ol className="passos">{c.passos.map((p, i) => <li key={i}><Rico t={p} /></li>)}</ol>}
      {c.corrige && <Corrige c={c.corrige} />}
      {c.figura}
      {c.ex.map((e, i) => <Exemplo key={i} e={e} n={i + 1} />)}
      {c.duvida && (
        <p className="duvida"><b>{c.duvida[0]}</b><Rico t={c.duvida[1]} /></p>
      )}
      {c.extra}
      {c.prova && <Prova p={c.prova} />}
    </section>
  );
}
