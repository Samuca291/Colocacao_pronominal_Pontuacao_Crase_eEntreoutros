import type { ReactNode } from "react";
import { Rico } from "./nucleo";

/* paleta por função, igual à do CSS */
export const C = {
  a: "#a3126f", af: "#fbe1f1", p: "#5b33ba", pf: "#e4dbfa", v: "#a5420b", vf: "#fbdcc8",
  r: "#0b5cab", rf: "#cfe4fa", t: "#755500", tf: "#ffe48a", c: "#08703f", cf: "#bfe9cf",
  tinta: "#16262e", t2: "#3d4f59", t3: "#566770", linha: "#cfdadd", pet: "#0b4250",
  erro: "#bf1420", errof: "#fbdadc", folha: "#ffffff", papel: "#f1f5f6", cinza: "#dfe8eb",
};

export function Bloco({ x, y, w, h = 40, t, f, c, fs = 18, ss, tracejado, peso = 660, r = 7 }: {
  x: number; y: number; w: number; h?: number; t: string; f: string; c: string; fs?: number; ss?: boolean; tracejado?: boolean; peso?: number; r?: number;
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={r} fill={f} stroke={tracejado ? c : "none"} strokeWidth={1.8} strokeDasharray={tracejado ? "4 4" : undefined} />
      <text x={x + w / 2} y={y + h / 2 + fs * 0.34} textAnchor="middle" fontSize={fs} fontWeight={peso} fill={c} className={ss ? "ss" : "sv"}>{t}</text>
    </g>
  );
}

export function Seta({ x1, y1, x2, y2, c = C.pet, w = 2.4, tr }: { x1: number; y1: number; x2: number; y2: number; c?: string; w?: number; tr?: string }) {
  const a = Math.atan2(y2 - y1, x2 - x1), k = 8;
  const p = (d: number) => `${(x2 - k * Math.cos(a + d)).toFixed(1)} ${(y2 - k * Math.sin(a + d)).toFixed(1)}`;
  return (
    <g fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round">
      <path d={`M${x1} ${y1}L${x2} ${y2}`} strokeDasharray={tr} />
      <path d={`M${p(0.55)}L${x2} ${y2}L${p(-0.55)}`} />
    </g>
  );
}

/** arco com ponta para baixo no destino */
export function ArcoS({ x1, x2, y, h, c, tr, y2 }: { x1: number; x2: number; y: number; h: number; c: string; tr?: string; y2?: number }) {
  const yb = y2 ?? y;
  return (
    <g fill="none" stroke={c} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
      <path d={`M${x1} ${y}C${x1 + (x2 - x1) * 0.12} ${y - h} ${x2 - (x2 - x1) * 0.12} ${y - h} ${x2} ${yb - 1}`} strokeDasharray={tr} />
      <path d={`M${x2 - 5.5} ${yb - 8}L${x2} ${yb}L${x2 + 5.5} ${yb - 8}`} />
      <circle cx={x1} cy={y} r={3.2} fill={c} stroke="none" />
    </g>
  );
}

export function Txt({ x, y, t, fs = 15, c = C.t2, ss = true, peso = 480, anc = "middle" }: { x: number; y: number; t: string; fs?: number; c?: string; ss?: boolean; peso?: number; anc?: "start" | "middle" | "end" }) {
  return <text x={x} y={y} fontSize={fs} fontWeight={peso} fill={c} textAnchor={anc} className={ss ? "ss" : "sv"}>{t}</text>;
}

export function Painel({ tit, children, leg }: { tit?: string; children: ReactNode; leg?: string }) {
  return (
    <div className="painel">
      {tit && <p className="tit">{tit}</p>}
      {children}
      {leg && <p><Rico t={leg} /></p>}
    </div>
  );
}

/* ------------------------------------------------ três posições */
export function FigPosicoes() {
  return (
    <figure className="fig">
      <div className="fig-par tres">
        <Painel tit="Próclise: antes do verbo" leg="Há palavra que atrai.">
          <svg viewBox="0 0 270 92" role="img" aria-label="Próclise: não me entregou">
            <ArcoS x1={32} x2={91} y={36} h={34} c={C.a} />
            <Bloco x={4} y={42} w={56} t="Não" f={C.af} c={C.a} />
            <Bloco x={68} y={42} w={46} t="me" f={C.pf} c={C.p} />
            <Bloco x={122} y={42} w={112} t="entregou" f={C.vf} c={C.v} />
          </svg>
        </Painel>
        <Painel tit="Mesóclise: no meio do verbo" leg="Futuro, sem palavra que atraia.">
          <svg viewBox="0 0 270 92" role="img" aria-label="Mesóclise: entregar-me-á">
            <Bloco x={4} y={42} w={104} t="Entregar" f={C.vf} c={C.v} />
            <Bloco x={116} y={42} w={46} t="me" f={C.pf} c={C.p} />
            <Bloco x={170} y={42} w={36} t="á" f={C.vf} c={C.v} />
            <path d="M139 6v24" stroke={C.p} strokeWidth="2.4" strokeLinecap="round" />
            <path d="M133.5 25l5.5 8 5.5-8" fill="none" stroke={C.p} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Painel>
        <Painel tit="Ênclise: depois do verbo" leg="O verbo abre a oração.">
          <svg viewBox="0 0 270 92" role="img" aria-label="Ênclise: entregou-me">
            <path d="M4 30v58" stroke={C.pet} strokeWidth="3" strokeLinecap="round" />
            <Txt x={12} y={26} t="início da oração" fs={14} anc="start" />
            <Bloco x={14} y={42} w={112} t="Entregou" f={C.vf} c={C.v} />
            <Bloco x={134} y={42} w={46} t="me" f={C.pf} c={C.p} />
          </svg>
        </Painel>
      </div>
    </figure>
  );
}

/* ------------------------------------------------ fluxo de decisão */
export function FigFluxo() {
  const q = (y: number, a: string, b: string) => (
    <g>
      <rect x={2} y={y} width={268} height={68} rx={9} fill={C.folha} stroke={C.pet} strokeWidth={2} />
      <Txt x={136} y={y + 29} t={a} fs={16.5} c={C.tinta} peso={600} />
      <Txt x={136} y={y + 51} t={b} fs={16.5} c={C.tinta} peso={600} />
    </g>
  );
  const r = (y: number, t: string, ex: string) => (
    <g>
      <rect x={334} y={y} width={184} height={68} rx={9} fill={C.pet} />
      <Txt x={426} y={y + 29} t={t} fs={18} c="#fff" peso={760} />
      <text x={426} y={y + 53} textAnchor="middle" fontSize={17} fill="#d5e7eb" className="sv">{ex}</text>
      <Seta x1={274} y1={y + 34} x2={329} y2={y + 34} />
      <Txt x={300} y={y + 26} t="sim" fs={15} c={C.pet} peso={700} />
    </g>
  );
  const n = (y: number) => (
    <g><Seta x1={136} y1={y} x2={136} y2={y + 34} /><Txt x={148} y={y + 21} t="não" fs={15} c={C.pet} peso={700} anc="start" /></g>
  );
  return (
    <figure className="fig" style={{ maxWidth: "37rem", marginTop: "3rem" }}>
      <svg viewBox="0 0 520 400" role="img" aria-label="Fluxo: há atrativo? próclise. É futuro? mesóclise. O verbo abre a oração? ênclise. Senão, as duas posições valem.">
        {q(2, "Há atrativo antes do verbo,", "sem pausa, na mesma oração?")}
        {r(2, "Próclise", "Não me viu")}
        {n(74)}
        {q(112, "O verbo abre a oração", "e está no futuro?")}
        {r(112, "Mesóclise", "Ver-me-á")}
        {n(184)}
        {q(222, "O verbo abre a oração", "ou vem depois de pausa?")}
        {r(222, "Ênclise", "Viu-me")}
        {n(294)}
        <rect x={2} y={332} width={516} height={64} rx={9} fill={C.cinza} />
        <Txt x={260} y={358} t="Sujeito expresso, sem atrativo: as duas valem" fs={17} c={C.pet} peso={740} />
        <text x={260} y={382} textAnchor="middle" fontSize={17} fill={C.tinta} className="sv">Ele me viu · Ele viu-me · Ele me verá · Ele ver-me-á</text>
      </svg>
      <figcaption>Respondo de cima para baixo e paro no primeiro “sim”. Nos dois últimos casos, com futuro, a ênclise continua proibida.</figcaption>
    </figure>
  );
}

/* ------------------------------------------------ ímã */
export function FigIma() {
  const linhas: [string, string, string][] = [
    ["Negativas", "não, nunca, nada, ninguém, nem, tampouco", "A negação precisa ser daquele verbo."],
    ["Advérbios", "já, sempre, hoje, talvez, às vezes, certamente", "Não pode haver vírgula entre eles e o verbo."],
    ["Relativos", "que, quem, onde, cujo, o qual", "Retomam um nome já citado."],
    ["Indefinidos", "tudo, todos, alguém, muitos, qualquer", "Antes do verbo, como sujeito ou dentro dele."],
    ["Demonstrativos", "isso, isto, aquilo, este, aquele", "Sozinhos, sem substantivo ao lado."],
    ["Conj. subordinativas", "que, se, quando, embora, conforme, por mais que", "Valem também quando o “que” está escondido."],
    ["“Em” + gerúndio", "em se tratando, em lhe dando", "Sem o “em”, a posição muda."],
    ["Perguntas, exclamações, desejos", "quem, por que, quanto, oxalá, Deus te guie", "Precisa haver algo antes do verbo."],
  ];
  return (
    <figure className="fig">
      <div className="painel">
        <svg viewBox="26 18 424 140" role="img" aria-label="A palavra sempre, como um ímã, puxa o pronome me de trás para a frente do verbo ajuda" style={{ maxWidth: "35rem" }}>
          {/* ímã */}
          <path d="M150 48H74a36 36 0 0 0 0 72h76" fill="none" stroke={C.a} strokeWidth="30" />
          <path d="M126 48h24M126 120h24" stroke="#e9b3d6" strokeWidth="30" />
          <text x={122} y={90} fontSize={18} fontWeight={700} fill={C.a} textAnchor="middle" className="sv">sempre</text>
          {/* campo */}
          <g fill="none" stroke={C.a} strokeWidth="2.2" strokeLinecap="round" strokeDasharray="1 7">
            <path d="M172 48c18 2 30 12 36 22" /><path d="M172 84h30" /><path d="M172 120c18-2 30-12 36-22" />
          </g>
          <Bloco x={214} y={62} w={56} h={44} t="me" f={C.pf} c={C.p} fs={20} />
          <Bloco x={280} y={62} w={96} h={44} t="ajuda" f={C.vf} c={C.v} fs={20} />
          <Bloco x={386} y={62} w={56} h={44} t="me" f="none" c="#a996d8" fs={20} tracejado />
          <path d="M414 112c-10 40-150 44-170 4" fill="none" stroke={C.p} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M239 125l5-10 9 7" fill="none" stroke={C.p} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <Txt x={446} y={34} t="sem o ímã," fs={15} anc="end" /><Txt x={446} y={52} t="ficaria aqui" fs={15} anc="end" />
        </svg>
      </div>
      <div className="tab-rola">
        <table className="tab pilha">
          <thead><tr><th>O que atrai</th><th>Exemplos</th><th>O que conferir</th></tr></thead>
          <tbody>
            {linhas.map(([a, b, c]) => (
              <tr key={a}><td style={{ fontWeight: 700 }}>{a}</td><td className="sv" style={{ color: C.a, fontWeight: 600 }}>{b}</td><td><Rico t={c} /></td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  );
}

/* ------------------------------------------------ pausa */
export function FigPausa() {
  return (
    <figure className="fig">
      <div className="fig-par tres">
        <Painel tit="Sem vírgula: puxa" leg="“Hoje” alcança o verbo.">
          <svg viewBox="0 0 270 100" role="img" aria-label="Hoje me ligaram: sem vírgula, o advérbio atrai">
            <ArcoS x1={35} x2={98} y={44} h={38} c={C.a} />
            <Bloco x={4} y={50} w={62} t="Hoje" f={C.af} c={C.a} />
            <Bloco x={76} y={50} w={46} t="me" f={C.pf} c={C.p} />
            <Bloco x={130} y={50} w={92} t="ligaram" f={C.vf} c={C.v} />
          </svg>
        </Painel>
        <Painel tit="Com vírgula: corta" leg="A oração recomeça no verbo.">
          <svg viewBox="0 0 270 100" role="img" aria-label="Hoje, ligaram-me: a vírgula corta a atração">
            <path d="M35 44C42 12 62 10 74 22" fill="none" stroke={C.a} strokeWidth="2.4" strokeDasharray="3 6" strokeLinecap="round" />
            <circle cx={35} cy={44} r={3.2} fill={C.a} />
            <Bloco x={4} y={50} w={62} t="Hoje" f={C.cinza} c={C.t2} />
            <path d="M80 12v80" stroke={C.erro} strokeWidth="5" strokeLinecap="round" />
            <Bloco x={94} y={50} w={92} t="ligaram" f={C.vf} c={C.v} />
            <Bloco x={194} y={50} w={46} t="me" f={C.pf} c={C.p} />
          </svg>
        </Painel>
        <Painel tit="Encaixe: passa por cima" leg="O “que” comanda a oração inteira.">
          <svg viewBox="0 0 270 100" role="img" aria-label="que, segundo ele, me ligaram: o conectivo atrai por cima do encaixe">
            <ArcoS x1={24} x2={153} y={44} h={46} c={C.a} />
            <Bloco x={2} y={50} w={44} t="que," f={C.af} c={C.a} fs={16} />
            <Bloco x={52} y={54} w={74} h={32} t="diz ela," f={C.cinza} c={C.t2} fs={15} peso={500} />
            <Bloco x={132} y={50} w={42} t="me" f={C.pf} c={C.p} fs={17} />
            <Bloco x={180} y={50} w={86} t="ligaram" f={C.vf} c={C.v} fs={17} />
          </svg>
        </Painel>
      </div>
    </figure>
  );
}

/* ------------------------------------------------ mnemônico */
export function FigMnemonico() {
  const g: [string, string, string][] = [
    ["SU CO", "SUbordinativa COnjunção", "que, se, quando, embora"],
    ["LA", "Locução Adverbial (e advérbio)", "às vezes, já, sempre"],
    ["PR", "Pronome Relativo", "que, quem, onde, cujo"],
    ["I", "Indefinido", "tudo, alguém, muitos"],
    ["D", "Demonstrativo", "isso, aquilo, este"],
    ["PN", "Palavra Negativa", "não, nunca, nada"],
    ["PG", "Preposição “em” + Gerúndio", "em se tratando"],
    ["+ IEO", "o que faltava: Interrogativa, Exclamativa, Optativa", "quem? · quanto! · Deus te guie"],
  ];
  return (
    <figure className="fig">
      <div className="painel" style={{ display: "grid", gap: "0.85rem", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 19rem), 1fr))" }}>
        {g.map(([l, s, e], i) => (
          <div key={l} style={{ display: "grid", gridTemplateColumns: "5.2rem 1fr", gap: "0.9rem", alignItems: "center" }}>
            <span style={{ background: i === 7 ? C.pet : C.af, color: i === 7 ? "#fff" : C.a, fontWeight: 800, fontSize: "1.2rem", borderRadius: 8, textAlign: "center", padding: "0.55rem 0.2rem", lineHeight: 1.1 }}>{l}</span>
            <span style={{ lineHeight: 1.35 }}><Rico t={s} /><br /><span className="sv" style={{ color: C.a, fontWeight: 600 }}>{e}</span></span>
          </div>
        ))}
      </div>
    </figure>
  );
}

/* ------------------------------------------------ mesóclise */
export function FigMeso() {
  return (
    <figure className="fig">
      <div className="fig-par">
        <Painel tit="Futuro do presente" leg="As terminações “ei, ás, á, emos, eis, ão” vêm do verbo “haver”: (h)ei, (h)ás, (h)á. Por isso se soltam.">
          <svg viewBox="0 0 330 176" role="img" aria-label="realizará se abre em realizar mais á, e o pronome se entra no meio">
            <Bloco x={62} y={4} w={118} t="realizar" f={C.vf} c={C.v} r={7} />
            <Bloco x={180} y={4} w={40} t="á" f="#f5c4a6" c={C.v} />
            <path d="M180 0v50" stroke={C.v} strokeWidth="2.2" strokeDasharray="4 4" />
            <Txt x={228} y={29} t="abre aqui" fs={14.5} anc="start" />
            <Bloco x={157} y={62} w={46} t="se" f={C.pf} c={C.p} />
            <Seta x1={180} y1={106} x2={180} y2={126} c={C.p} />
            <Bloco x={22} y={132} w={118} t="realizar" f={C.vf} c={C.v} />
            <Txt x={148} y={158} t="-" fs={20} ss={false} />
            <Bloco x={157} y={132} w={46} t="se" f={C.pf} c={C.p} />
            <Txt x={212} y={158} t="-" fs={20} ss={false} />
            <Bloco x={220} y={132} w={40} t="á" f="#f5c4a6" c={C.v} />
          </svg>
        </Painel>
        <Painel tit="Futuro do pretérito" leg="As terminações “ia, ias, íamos, íeis, iam” são de “(hav)ia”. Com {p:o/a}, o “r” cai: “comprá-lo-ia”.">
          <svg viewBox="0 0 330 176" role="img" aria-label="daria se abre em dar mais ia, e o pronome lhe entra no meio">
            <Bloco x={92} y={4} w={72} t="dar" f={C.vf} c={C.v} />
            <Bloco x={164} y={4} w={48} t="ia" f="#f5c4a6" c={C.v} />
            <path d="M164 0v50" stroke={C.v} strokeWidth="2.2" strokeDasharray="4 4" />
            <Txt x={220} y={29} t="abre aqui" fs={14.5} anc="start" />
            <Bloco x={137} y={62} w={54} t="lhe" f={C.pf} c={C.p} />
            <Seta x1={164} y1={106} x2={164} y2={126} c={C.p} />
            <Bloco x={48} y={132} w={72} t="dar" f={C.vf} c={C.v} />
            <Txt x={128} y={158} t="-" fs={20} ss={false} />
            <Bloco x={137} y={132} w={54} t="lhe" f={C.pf} c={C.p} />
            <Txt x={200} y={158} t="-" fs={20} ss={false} />
            <Bloco x={208} y={132} w={48} t="ia" f="#f5c4a6" c={C.v} />
          </svg>
        </Painel>
      </div>
    </figure>
  );
}

/* ------------------------------------------------ portas da locução */
type Porta = "aberta" | "fechada" | "sujeito";
function DesPorta({ x, e }: { x: number; e: Porta }) {
  const fech = e === "fechada";
  return (
    <g>
      <rect x={x} y={26} width={44} height={74} fill={fech ? C.errof : e === "sujeito" ? "#eef4f6" : "#bcd9e0"} stroke={fech ? C.erro : C.pet} strokeWidth={2.2} />
      {fech ? (
        <>
          <path d={`M${x + 13} ${50}l18 18M${x + 31} ${50}l-18 18`} stroke={C.erro} strokeWidth="3.6" strokeLinecap="round" />
        </>
      ) : (
        <>
          <path d={`M${x} 26l22 9v72l-22-7z`} fill="#fff" stroke={C.pet} strokeWidth="2.2" strokeDasharray={e === "sujeito" ? "4 3" : undefined} strokeLinejoin="round" />
          <circle cx={x + 17} cy={70} r={2.4} fill={C.pet} />
        </>
      )}
    </g>
  );
}
function Situacao({ tit, portas, aux, pri, linhas, a }: { tit: string; portas: [Porta, Porta, Porta]; aux: string; pri: string; linhas: [Porta, string][]; a: string }) {
  return (
    <div className="painel">
      <p className="tit">{tit}</p>
      <svg viewBox="0 0 330 112" role="img" aria-label={`${a}: antes do auxiliar ${portas[0]}, no meio ${portas[1]}, no fim ${portas[2]}`}>
        <DesPorta x={2} e={portas[0]} />
        <Bloco x={54} y={44} w={82} t={aux} f={C.vf} c={C.v} fs={17} />
        <DesPorta x={144} e={portas[1]} />
        <Bloco x={196} y={44} w={82} t={pri} f={C.vf} c={C.v} fs={17} />
        <DesPorta x={285} e={portas[2]} />
        <Txt x={24} y={17} t="antes" fs={14} /><Txt x={166} y={17} t="meio" fs={14} /><Txt x={307} y={17} t="fim" fs={14} />
      </svg>
      <div style={{ marginTop: "0.6rem", display: "grid", gap: "0.2rem" }}>
        {linhas.map(([e, t], i) => (
          <span key={i} className="sv" style={{ fontSize: "1.08rem", color: e === "fechada" ? C.erro : C.tinta, textDecoration: e === "fechada" ? "line-through" : "none", textDecorationThickness: "1.5px" }}>
            {t}{e === "sujeito" && <span className="ss" style={{ color: C.t2, fontSize: "0.95rem" }}> (com sujeito antes)</span>}
          </span>
        ))}
      </div>
    </div>
  );
}
export function FigLocucao() {
  return (
    <figure className="fig">
      <div className="fig-par">
        <Situacao a="Infinitivo ou gerúndio sem atrativo" tit="Infinitivo ou gerúndio, sem atrativo" portas={["sujeito", "aberta", "aberta"]} aux="deve" pri="calar"
          linhas={[["sujeito", "Ele se deve calar"], ["aberta", "Ele deve-se calar"], ["aberta", "Ele deve calar-se"]]} />
        <Situacao a="Infinitivo ou gerúndio com atrativo" tit="Infinitivo ou gerúndio, com atrativo" portas={["aberta", "fechada", "aberta"]} aux="deve" pri="calar"
          linhas={[["aberta", "Não se deve calar"], ["fechada", "Não deve-se calar"], ["aberta", "Não deve calar-se"]]} />
        <Situacao a="Particípio sem atrativo" tit="Particípio, sem atrativo" portas={["sujeito", "aberta", "fechada"]} aux="tinha" pri="calado"
          linhas={[["sujeito", "Ele se tinha calado"], ["aberta", "Ele tinha-se calado"], ["fechada", "Ele tinha calado-se"]]} />
        <Situacao a="Particípio com atrativo" tit="Particípio, com atrativo" portas={["aberta", "fechada", "fechada"]} aux="tinha" pri="calado"
          linhas={[["aberta", "Não se tinha calado"], ["fechada", "Não tinha-se calado"], ["fechada", "Não tinha calado-se"]]} />
      </div>
      <figcaption>
        A porta do meio é a do pronome preso ao auxiliar por hífen. O pronome solto (“deve se calar”, “tinha se calado”) é o uso brasileiro, comentado em cada caso.
      </figcaption>
    </figure>
  );
}
