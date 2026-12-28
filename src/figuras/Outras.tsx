import type { Chave, Figura } from "../dados/tipos";
import { Ancoragem, Gatilho, Linhas, Palavra, Peca, Tela, W, medir, quebrar } from "./base";

type De<T extends Figura["tipo"]> = Extract<Figura, { tipo: T }>;

function caber(t: string, max: number, limite: number, folga: number) {
  let tam = max;
  while (tam > 14 && medir(t, tam) + folga > limite) tam -= 1;
  return tam;
}

/** Crase como soma: só há "à" quando alguém pede A e a palavra seguinte traz A. */
export function Soma({ f, rotulo }: { f: De<"soma">; rotulo: string }) {
  const cy = 30;
  const h = 42;
  const chip = (k: Chave, x: number, lado: "e" | "d") => {
    const texto = k.a ?? "a";
    const w = Math.max(42, medir(texto, 25) + 24);
    const x0 = lado === "e" ? x - w : x;
    return { w, x0, cx: x0 + w / 2, texto };
  };
  const esq = chip(f.pede, 228, "e");
  const dir = chip(f.traz, 252, "d");
  const tamE = caber(f.pede.t, 25, esq.x0 - 14, 30);
  const wE = medir(f.pede.t, tamE) + 30;
  const tamD = caber(f.traz.t, 25, W - 6 - (dir.x0 + dir.w + 8), 22);
  const wD = medir(f.traz.t, tamD) + 22;
  const linhasE = quebrar(f.pede.n, 16, 192);
  const linhasD = quebrar(f.traz.n, 16, 192);
  const nl = Math.max(linhasE.length, linhasD.length);
  const yr = Math.max(118, 74 + nl * 19 + 26);
  const wr = Math.max(58, medir(f.r, 34) + 34);
  const ha = f.pede.ok && f.traz.ok;

  const cabo = (ok: boolean, x: number, destino: number) => {
    const y0 = cy + h / 2 + 4;
    const y1 = yr - 26;
    // Chave ausente não tem fio: a vaga vazia já diz isso.
    return ok ? (
      <path d={`M${x} ${y0}C${x} ${y0 + 34} ${destino} ${y1 - 34} ${destino} ${y1}`} fill="none" stroke="var(--peca)" strokeWidth={3} strokeLinecap="round" />
    ) : null;
  };
  const xe = Math.min(esq.cx, 214);
  const xd = Math.max(dir.cx > 290 ? 274 : dir.cx, 266);

  return (
    <Tela h={yr + 28} rotulo={rotulo}>
      <Gatilho x={esq.x0 - 8 - wE} cy={cy} w={wE} h={h} t={f.pede.t} tam={tamE} />
      {[
        { k: f.pede, c: esq },
        { k: f.traz, c: dir },
      ].map(({ k, c }, i) =>
        k.ok ? (
          <Peca key={i} x={c.x0} cy={cy} w={c.w} h={h} t={c.texto} tam={25} estado={undefined} />
        ) : (
          <g key={i}>
            <rect x={c.x0} y={cy - h / 2 + 1} width={c.w} height={h - 2} rx={h / 2} fill="none" stroke="var(--tinta2)" strokeWidth={1.75} strokeDasharray="4 4" />
            <path d={`M${c.x0 + 12} ${cy + 9}L${c.x0 + c.w - 12} ${cy - 9}`} stroke="var(--tinta2)" strokeWidth={2} strokeLinecap="round" />
          </g>
        ),
      )}
      <Ancoragem x={dir.x0 + dir.w + 8} cy={cy} w={wD} h={h} t={f.traz.t} tam={tamD} />
      <Linhas x={196} y={74} linhas={linhasE} ancora="end" />
      <Linhas x={284} y={74} linhas={linhasD} ancora="start" />
      {cabo(f.pede.ok, xe, 232)}
      {cabo(f.traz.ok, xd, 248)}
      <Peca x={W / 2 - wr / 2} cy={yr} w={wr} h={50} t={f.r} tam={34} estado={ha ? undefined : "pode"} />
      <Linhas x={W / 2 + wr / 2 + 14} y={yr + 6} linhas={[ha ? "há crase" : "não há crase"]} tam={17} ancora="start" cor="var(--tinta)" forte />
    </Tela>
  );
}

/** As quatro combinações possíveis, com os exemplos de nome de lugar do caderno. */
export function Quadro({ rotulo }: { rotulo: string }) {
  const x0 = 116;
  const cw = 178;
  const ch = 104;
  const y0 = 52;
  const cel = [
    { l: 0, c: 0, t: "Voltou à Bahia", n: "preposição + artigo", ok: true },
    { l: 0, c: 1, t: "Retornou a BH", n: "só a preposição", ok: false },
    { l: 1, c: 0, t: "Amava a Paris das luzes", n: "só o artigo", ok: false },
    { l: 1, c: 1, t: "Visitou BH", n: "nem uma nem outro", ok: false },
  ];
  return (
    <Tela h={y0 + ch * 2 + 8} rotulo={rotulo}>
      <Linhas x={x0 + cw / 2} y={16} linhas={["O lugar traz artigo", "volto da"]} forte cor="var(--tinta)" />
      <Linhas x={x0 + cw * 1.5 + 4} y={16} linhas={["Não traz artigo", "volto de"]} forte cor="var(--tinta)" />
      <Linhas x={104} y={y0 + ch / 2 - 8} linhas={["O verbo", "pede a"]} ancora="end" forte cor="var(--tinta)" />
      <Linhas x={104} y={y0 + ch * 1.5 - 4} linhas={["O verbo", "não pede"]} ancora="end" forte cor="var(--tinta)" />
      {cel.map(({ l, c, t, n, ok }) => {
        const x = x0 + c * (cw + 4);
        const y = y0 + l * (ch + 4);
        const linhas = quebrar(t, 21, cw - 26, "serifa");
        return (
          <g key={t}>
            <rect x={x} y={y} width={cw} height={ch} rx={4} fill={ok ? "var(--peca)" : "var(--folha)"} stroke={ok ? "var(--peca)" : "var(--fio)"} strokeWidth={1.75} />
            {linhas.map((ln, i) => (
              <Palavra key={i} x={x + cw / 2} y={y + (linhas.length > 1 ? 24 : 34) + i * 24} tam={21} cor={ok ? "var(--peca-tinta)" : "var(--tinta)"}>
                {ln}
              </Palavra>
            ))}
            <Linhas x={x + cw / 2} y={y + ch - 16 - (quebrar(n, 15, cw - 14).length - 1) * 16} linhas={quebrar(n, 15, cw - 14)} tam={15} passo={17} cor={ok ? "var(--peca-tinta)" : "var(--tinta2)"} />
          </g>
        );
      })}
    </Tela>
  );
}

/** Regência: o verbo chega ao complemento por uma ponte (preposição) ou encosta direto. */
export function Ponte({ f, rotulo }: { f: De<"ponte">; rotulo: string }) {
  const rh = 80;
  const linhas = f.linhas.map((l) => {
    const wp = l.prep ? Math.max(42, medir(l.prep, 25) + 24) : 42;
    let tam = 25;
    while (tam > 14 && medir(l.v, tam) + 30 + medir(l.c, tam) + 22 > W - 12 - wp - 20) tam -= 1;
    return { ...l, wp, tam, wv: medir(l.v, tam) + 30, wc: medir(l.c, tam) + 22 };
  });
  // O bloco inteiro fica centrado, e as linhas começam na mesma coluna.
  const maior = Math.max(...linhas.map((l) => Math.max(l.wv + l.wp + l.wc + 16, medir(l.sentido, 16, "sans"))));
  const x1 = (W - maior) / 2;
  return (
    <Tela h={f.linhas.length * rh + 2} rotulo={rotulo}>
      {linhas.map((l, i) => {
        const y = i * rh;
        const cy = y + 47;
        const { wp, wv, wc, tam } = l;
        const x2 = x1 + wv + 8;
        const x3 = x2 + wp + 8;
        return (
          <g key={i}>
            <Linhas x={x1} y={y + 16} linhas={[l.sentido]} ancora="start" cor="var(--tinta)" />
            <Gatilho x={x1} cy={cy} w={wv} h={38} t={l.v} tam={tam} />
            {l.prep ? (
              <Peca x={x2} cy={cy} w={wp} h={38} t={l.prep} tam={25} />
            ) : (
              <path d={`M${x2 - 2} ${cy}H${x3 - 3}M${x3 - 10} ${cy - 6}l7 6-7 6`} fill="none" stroke="var(--tinta2)" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
            )}
            <Ancoragem x={x3} cy={cy} w={wc} h={38} t={l.c} tam={tam} />
          </g>
        );
      })}
    </Tela>
  );
}

/** Subordinação: a oração subordinada ocupa um lugar dentro da principal. */
export function Encaixe({ f, rotulo }: { f: De<"encaixe">; rotulo: string }) {
  let tam = 24;
  const larg = (t: number) => medir(f.principal, t) + medir(f.conj, t) + 30 + medir(f.sub, t) + 34;
  while (tam > 14 && larg(tam) + 46 > W - 12) tam -= 1;
  const wp = medir(f.principal, tam);
  const wc = medir(f.conj, tam) + 30;
  const ws = medir(f.sub, tam) + 30;
  const total = 16 + wp + 14 + wc + 6 + ws + 12;
  const x0 = (W - total) / 2;
  const cy = 66;
  const xs = x0 + 16 + wp + 14;
  return (
    <Tela h={134} rotulo={rotulo}>
      <rect x={x0} y={30} width={total} height={72} rx={4} fill="var(--folha)" stroke="var(--anc)" strokeWidth={2} />
      <path d={`M${x0} 100.5H${x0 + total}`} stroke="var(--anc)" strokeWidth={4} />
      <rect x={xs - 7} y={38} width={wc + ws + 20} height={56} rx={4} fill="var(--peca-suave)" stroke="var(--peca)" strokeWidth={1.75} strokeDasharray="5 4" />
      <Palavra x={x0 + 16 + wp / 2} y={cy} tam={tam}>
        {f.principal}
      </Palavra>
      <Gatilho x={xs} cy={cy} w={wc} h={38} t={f.conj} tam={tam} />
      <Peca x={xs + wc + 6} cy={cy} w={ws} h={38} t={f.sub} tam={tam} />
      <Linhas x={xs + (wc + ws) / 2} y={18} linhas={[f.pergunta]} cor="var(--tinta)" forte />
      <Linhas x={x0 + 16 + wp / 2} y={124} linhas={["principal"]} />
      <Linhas x={xs + (wc + ws) / 2} y={124} linhas={["subordinada"]} />
    </Tela>
  );
}

/** Restritiva recorta uma parte do grupo; explicativa vale para o grupo inteiro. */
export function Conjuntos({ rotulo }: { rotulo: string }) {
  const pessoas = [0, 1, 2, 3, 4, 5];
  const painel = (x: number, cheios: number[], titulo: string, leg: string[]) => (
    <g>
      <Linhas x={x + 112} y={16} linhas={[titulo]} forte cor="var(--tinta)" />
      <rect x={x} y={28} width={224} height={122} rx={4} fill="var(--folha)" stroke="var(--anc)" strokeWidth={1.75} />
      {pessoas.map((i) => {
        const cx = x + 44 + (i % 3) * 68;
        const cy = 62 + Math.floor(i / 3) * 54;
        const on = cheios.includes(i);
        return (
          <g key={i} fill={on ? "var(--peca)" : "none"} stroke={on ? "var(--peca)" : "var(--tinta2)"} strokeWidth={2}>
            <circle cx={cx} cy={cy - 9} r={7.5} />
            <path d={`M${cx - 14} ${cy + 17}c0-10 5-15 14-15s14 5 14 15z`} strokeLinejoin="round" />
          </g>
        );
      })}
      {cheios.length < 6 && (
        <rect x={x + 18} y={36} width={120} height={50} rx={25} fill="none" stroke="var(--gat)" strokeWidth={2.5} />
      )}
      {cheios.length === 6 && <rect x={x + 10} y={36} width={204} height={106} rx={22} fill="none" stroke="var(--gat)" strokeWidth={2.5} />}
      <Linhas x={x + 112} y={172} linhas={leg} passo={18} />
    </g>
  );
  return (
    <Tela h={196} rotulo={rotulo}>
      {painel(6, [0, 1], "sem vírgulas: restritiva", ["só os que enviaram", "foram atendidos"])}
      {painel(250, [0, 1, 2, 3, 4, 5], "com vírgulas: explicativa", ["todos enviaram", "e todos foram atendidos"])}
    </Tela>
  );
}

/** Caminho de decisão: uma pergunta por vez, e paro no primeiro "sim". */
export function Decisao({ f, rotulo }: { f: De<"decisao">; rotulo: string }) {
  const wq = 270;
  const blocos = f.passos.map((p) => ({ ...p, l: quebrar(p.q, 16, wq - 28) }));
  const fim = { ...f.fim, l: quebrar(f.fim.q, 16, wq - 28) };
  const alt = (n: number) => Math.max(56, 26 + n * 20);
  let y = 4;
  const pos = [...blocos, fim].map((b) => {
    const a = { y, h: alt(b.l.length) };
    y += a.h + 34;
    return a;
  });
  const res = (b: { r: string; n: string }, p: { y: number; h: number }) => {
    const w = Math.min(150, medir(b.r, 21) + 28);
    const x = 326;
    const n = quebrar(b.n, 16, W - x - 10);
    return (
      <g>
        <Peca x={x} cy={p.y + p.h / 2 - (n.length > 1 ? 18 : 9)} w={w} h={34} t={b.r} tam={21} />
        <Linhas x={x + 6} y={p.y + p.h / 2 + (n.length > 1 ? 17 : 26)} linhas={n} passo={18} ancora="start" cor="var(--tinta)" />
      </g>
    );
  };
  return (
    <Tela h={y - 26} rotulo={rotulo}>
      {blocos.map((b, i) => {
        const p = pos[i];
        const cy = p.y + p.h / 2;
        return (
          <g key={i}>
            <rect x={4} y={p.y} width={wq} height={p.h} rx={4} fill="var(--folha)" stroke="var(--anc)" strokeWidth={1.75} />
            <Linhas x={18} y={cy - (b.l.length - 1) * 10 + 5.5} linhas={b.l} tam={16} passo={20} ancora="start" cor="var(--tinta)" />
            <g fill="none" stroke="var(--gat)" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
              <path d={`M${wq + 6} ${cy}h38M${wq + 37} ${cy - 6}l7 6-7 6`} />
              <path d={`M34 ${p.y + p.h + 3}v26M28 ${p.y + p.h + 22}l6 7 6-7`} />
            </g>
            <Linhas x={wq + 24} y={cy - 9} linhas={["sim"]} cor="var(--tinta)" forte />
            <Linhas x={48} y={p.y + p.h + 21} linhas={["não"]} ancora="start" cor="var(--tinta)" forte />
            {res(b, p)}
          </g>
        );
      })}
      {(() => {
        const p = pos[pos.length - 1];
        const cy = p.y + p.h / 2;
        return (
          <g>
            <rect x={4} y={p.y} width={wq} height={p.h} rx={4} fill="var(--anc-suave)" stroke="var(--anc)" strokeWidth={1.75} strokeDasharray="5 4" />
            <Linhas x={18} y={cy - (fim.l.length - 1) * 10 + 5.5} linhas={fim.l} tam={16} passo={20} ancora="start" cor="var(--tinta)" />
            <path d={`M${wq + 6} ${cy}h38M${wq + 37} ${cy - 6}l7 6-7 6`} fill="none" stroke="var(--gat)" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
            {res(fim, p)}
          </g>
        );
      })()}
    </Tela>
  );
}

