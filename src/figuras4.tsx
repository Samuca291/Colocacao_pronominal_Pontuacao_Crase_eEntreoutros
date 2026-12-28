import { ArcoS, Bloco, C, Painel, Txt } from "./figuras1";
import { Rico } from "./nucleo";

/* ------------------------------------------------ três proibições */
const Pare = ({ x, y, r = 13 }: { x: number; y: number; r?: number }) => (
  <g><circle cx={x} cy={y} r={r} fill={C.erro} /><path d={`M${x - 5} ${y - 5}l10 10M${x + 5} ${y - 5}l-10 10`} stroke="#fff" strokeWidth="3" strokeLinecap="round" /></g>
);
export function FigProibe() {
  return (
    <figure className="fig">
      <div className="fig-par tres">
        <Painel tit="Abrindo a oração" leg="Conserto: “Falaram-me”.">
          <svg viewBox="0 0 270 84" role="img" aria-label="Me falaram, errado">
            <path d="M5 22v58" stroke={C.pet} strokeWidth="3.4" strokeLinecap="round" />
            <Bloco x={16} y={34} w={52} t="Me" f={C.errof} c={C.erro} /><Bloco x={76} y={34} w={96} t="falaram" f={C.vf} c={C.v} /><Pare x={42} y={18} />
          </svg>
        </Painel>
        <Painel tit="Depois de particípio" leg="Conserto: “tinha-se calado”.">
          <svg viewBox="0 0 270 84" role="img" aria-label="tinha calado-se, errado">
            <Bloco x={4} y={34} w={68} t="tinha" f={C.vf} c={C.v} /><Bloco x={80} y={34} w={96} t="calado" f={C.vf} c={C.v} />
            <Txt x={184} y={60} t="-" fs={20} ss={false} /><Bloco x={192} y={34} w={46} t="se" f={C.errof} c={C.erro} /><Pare x={215} y={18} />
          </svg>
        </Painel>
        <Painel tit="Depois de futuro" leg="Conserto: “realizar-se-á”.">
          <svg viewBox="0 0 270 84" role="img" aria-label="realizará-se, errado">
            <Bloco x={4} y={34} w={96} t="realiza" f={C.vf} c={C.v} r={7} /><Bloco x={96} y={34} w={44} t="rá" f="#f5c4a6" c={C.v} />
            <Txt x={149} y={60} t="-" fs={20} ss={false} /><Bloco x={158} y={34} w={46} t="se" f={C.errof} c={C.erro} /><Pare x={181} y={18} />
          </svg>
        </Painel>
      </div>
    </figure>
  );
}

/* ------------------------------------------------ duas posições */
export function FigDuas() {
  return (
    <figure className="fig">
      <div className="fig-par">
        <Painel tit="Sujeito comum: as duas vagas estão livres" leg="“Ela se cansou” ou “Ela cansou-se”.">
          <svg viewBox="0 0 330 96" role="img" aria-label="Ela, vaga antes do verbo, cansou, vaga depois do verbo">
            <Bloco x={4} y={46} w={56} t="Ela" f={C.cinza} c={C.tinta} /><Bloco x={70} y={46} w={48} t="se" f={C.pf} c={C.p} tracejado /><Bloco x={128} y={46} w={92} t="cansou" f={C.vf} c={C.v} /><Bloco x={230} y={46} w={48} t="se" f={C.pf} c={C.p} tracejado />
            <path d="M94 40C120 8 226 8 252 38" fill="none" stroke={C.p} strokeWidth="2.4" strokeLinecap="round" /><path d="M101 34l-8 7 0-11M245 34l8 6 0-11" fill="none" stroke={C.p} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Painel>
        <Painel tit="Sujeito que atrai: só uma vaga" leg="“Ninguém se cansou.” O sujeito também é palavra negativa.">
          <svg viewBox="0 0 330 96" role="img" aria-label="Ninguém atrai o pronome para antes do verbo">
            <Bloco x={4} y={46} w={98} t="Ninguém" f={C.af} c={C.a} /><Bloco x={112} y={46} w={48} t="se" f={C.pf} c={C.p} /><Bloco x={170} y={46} w={92} t="cansou" f={C.vf} c={C.v} />
            <ArcoS x1={53} x2={136} y={40} h={34} c={C.a} /><Pare x={286} y={66} />
          </svg>
        </Painel>
      </div>
    </figure>
  );
}

/* ------------------------------------------------ qual peça falta */
const Bola = ({ x, tem, azul }: { x: number; tem: boolean; azul: boolean }) =>
  tem ? (
    <g><circle cx={x} cy={16} r={14} fill={azul ? "#8fc2f2" : "#ffdc62"} /><text x={x} y={22} textAnchor="middle" fontSize={17} fontWeight={740} fill={azul ? "#083f78" : "#5c4300"} className="sv">a</text></g>
  ) : (
    <circle cx={x} cy={16} r={13} fill="none" stroke={azul ? "#6f9fcd" : "#b89a3a"} strokeWidth="2" strokeDasharray="3.5 4" />
  );
export function FigFalta() {
  const g: [string, boolean, boolean, string][] = [
    ["Palavra masculina", true, false, "andar **a** pé"],
    ["Verbo", true, false, "começou **a** chover"],
    ["“Uma” (artigo)", true, false, "chegou **a** uma cidade"],
    ["Ela, toda, você, esta, quem, cuja", true, false, "disse **a** ela, **a** toda turma"],
    ["Palavras repetidas", true, false, "gota **a** gota"],
    ["“A” singular + plural", true, false, "sujeito **a** multas"],
    ["Cardinal sem artigo", true, false, "subiu **a** 7%"],
    ["Depois de “para, após, sobre”", false, true, "foi para **a** escola"],
    ["Verbo que não pede “a”", false, true, "conhece **a** lei"],
  ];
  return (
    <figure className="fig">
      <div className="painel falta">
        <div className="falta-topo"><span>Situação</span><span>O que existe</span><span>Exemplo</span></div>
        {g.map(([n, a, b, e]) => (
          <div key={n} className="falta-linha">
            <span><Rico t={n} /></span>
            <svg viewBox="0 0 74 32" role="img" aria-label={a ? "Há preposição, falta artigo" : "Há artigo, falta preposição"}><Bola x={18} tem={a} azul /><Bola x={54} tem={b} azul={false} /></svg>
            <span className="sv"><Rico t={e} /></span>
          </div>
        ))}
      </div>
      <figcaption>Azul é a preposição, amarelo é o artigo. O círculo tracejado é a peça que falta. Em nenhuma linha há as duas, por isso nenhuma tem acento.</figcaption>
    </figure>
  );
}

/* ------------------------------------------------ artigo opcional */
export function FigOpcional() {
  return (
    <figure className="fig">
      <div className="fig-par">
        <Painel tit="A preposição está garantida" leg="Com o artigo, “refiro-me **à** sua ideia”. Sem ele, “refiro-me **a** sua ideia”.">
          <svg viewBox="0 0 330 74" role="img" aria-label="Azul fixo, amarelo opcional: a ou à">
            <circle cx={40} cy={37} r={32} fill="#8fc2f2" /><Txt x={40} y={47} t="a" fs={29} c="#083f78" ss={false} peso={740} />
            <circle cx={122} cy={37} r={32} fill="#fff3c4" stroke="#b89a3a" strokeWidth="2.4" strokeDasharray="5 5" /><Txt x={122} y={47} t="a" fs={29} c="#755500" ss={false} peso={740} />
            <Txt x={188} y={46} t="=" fs={26} peso={700} />
            <Bloco x={212} y={17} w={42} t="à" f={C.cf} c={C.c} fs={22} /><Txt x={268} y={43} t="ou" fs={16} /><Bloco x={284} y={17} w={42} t="a" f={C.rf} c={C.r} fs={22} />
          </svg>
        </Painel>
        <Painel tit="Sem a preposição, não há escolha" leg="“Defendi **a** sua ideia”. O verbo não pede “a”, e o acento é impossível.">
          <svg viewBox="0 0 330 74" role="img" aria-label="Sem azul, só o amarelo: a sem acento">
            <circle cx={40} cy={37} r={31} fill="none" stroke="#6f9fcd" strokeWidth="2.4" strokeDasharray="5 5" />
            <circle cx={122} cy={37} r={32} fill="#ffdc62" /><Txt x={122} y={47} t="a" fs={29} c="#5c4300" ss={false} peso={740} />
            <Txt x={188} y={46} t="=" fs={26} peso={700} /><Bloco x={212} y={17} w={42} t="a" f={C.tf} c={C.t} fs={22} />
          </svg>
        </Painel>
      </div>
    </figure>
  );
}

/* ------------------------------------------------ resumo de regência verbal */
export function TabVerbal() {
  const g: [string, string, string][] = [
    ["agradecer, pagar, perdoar", "coisa direto; pessoa com “a”", "Pagou a conta ao garçom."],
    ["aspirar", "“a” (desejar); direto (respirar)", "Aspira ao cargo. Aspirou o pó."],
    ["assistir", "“a” (ver, caber); direto (ajudar)", "Assistiu ao júri. Assistiu o doente."],
    ["chegar, ir, voltar", "“a” para destino", "Chegou a casa. Foi ao fórum."],
    ["esquecer, lembrar", "direto; com pronome, “de”", "Esqueci o prazo. Esqueci-me do prazo."],
    ["implicar", "direto (acarretar); “com” (provocar)", "Implica multa. Implica com ele."],
    ["informar, avisar", "algo a alguém, ou alguém de algo", "Informei-o do prazo."],
    ["morar, residir", "“em”", "Mora na rua Sete."],
    ["obedecer, responder, referir-se", "“a”", "Obedeça às normas."],
    ["preferir", "uma coisa “a” outra", "Prefiro café a chá."],
    ["proceder", "“a” (dar início)", "Procedeu à leitura."],
    ["querer", "direto (desejar); “a” (gostar)", "Quer ao filho."],
    ["simpatizar", "“com”, sem pronome", "Simpatizei com ela."],
    ["visar", "“a” (pretender); direto (mirar, dar visto)", "Visa à vaga. Visou o cheque."],
  ];
  return (
    <div className="tab-rola" style={{ marginTop: "2.8rem" }}>
      <table className="tab pilha">
        <thead><tr><th style={{ width: "31%" }}>Verbo</th><th style={{ width: "37%" }}>O que pede</th><th>Exemplo</th></tr></thead>
        <tbody>
          {g.map(([v, r, e]) => (
            <tr key={v}><td className="sv" style={{ color: C.v, fontWeight: 660 }}>{v}</td><td><Rico t={r} /></td><td className="sv">{e}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
