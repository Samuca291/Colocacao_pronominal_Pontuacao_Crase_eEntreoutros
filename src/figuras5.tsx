import { ArcoS, Bloco, C, Painel, Txt } from "./figuras1";
import { Rico } from "./nucleo";

/* ------------------------------------------------ núcleo do sujeito */
export function FigNucleo() {
  return (
    <figure className="fig">
      <div className="fig-par">
        <Painel tit="O verbo procura o núcleo" leg="Quem aumentou? A sensação. Singular.">
          <svg viewBox="0 0 330 108" role="img" aria-label="A sensação dos moradores aumentou: o verbo concorda com sensação">
            <Bloco x={2} y={56} w={92} t="sensação" f="#cfe3e8" c={C.pet} fs={17} /><Txt x={102} y={81} t="dos moradores" fs={15.5} ss={false} c={C.t2} anc="start" />
            <Bloco x={226} y={56} w={100} t="aumentou" f={C.vf} c={C.v} fs={17} />
            <ArcoS x1={276} x2={48} y={50} h={52} c={C.v} />
          </svg>
        </Painel>
        <Painel tit="A isca está encostada nele" leg="“Moradores” é plural e está mais perto, mas só completa “sensação”.">
          <svg viewBox="0 0 330 108" role="img" aria-label="O plural moradores não comanda o verbo">
            <Txt x={2} y={81} t="sensação dos" fs={15.5} ss={false} c={C.t2} anc="start" /><Bloco x={104} y={56} w={102} t="moradores" f={C.errof} c={C.erro} fs={17} />
            <Bloco x={212} y={56} w={116} t="aumentaram" f={C.vf} c={C.v} fs={17} />
            <path d="M270 50C258 22 170 22 155 48" fill="none" stroke={C.erro} strokeWidth="2.4" strokeDasharray="4 6" strokeLinecap="round" />
            <circle cx={212} cy={28} r={12} fill={C.erro} /><path d="M207 23l10 10M217 23l-10 10" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
          </svg>
        </Painel>
      </div>
    </figure>
  );
}

/* ------------------------------------------------ haver x existir */
export function FigHaver() {
  return (
    <figure className="fig">
      <div className="fig-par">
        <Painel tit="Haver (= existir): ninguém para concordar" leg="“Onze shows” é objeto. O verbo fica parado no singular.">
          <svg viewBox="0 0 330 74" role="img" aria-label="Haverá onze shows">
            <Bloco x={2} y={18} w={92} t="Haverá" f={C.vf} c={C.v} /><Bloco x={104} y={18} w={118} t="onze shows" f={C.cinza} c={C.tinta} peso={560} /><Txt x={234} y={44} t="objeto" fs={16} anc="start" />
          </svg>
        </Painel>
        <Painel tit="Existir: há sujeito" leg="“Onze shows” é sujeito. O verbo vai ao plural.">
          <svg viewBox="0 0 330 74" role="img" aria-label="Existirão onze shows">
            <Bloco x={2} y={26} w={104} t="Existirão" f={C.vf} c={C.v} /><Bloco x={116} y={26} w={118} t="onze shows" f="#cfe3e8" c={C.pet} /><Txt x={246} y={52} t="sujeito" fs={16} anc="start" />
            <ArcoS x1={54} x2={175} y={20} h={18} c={C.v} />
          </svg>
        </Painel>
      </div>
    </figure>
  );
}

/* ------------------------------------------------ próprio x figurado */
export function FigFigurado() {
  const gotas = [[34, 74], [66, 92], [98, 70], [130, 94], [162, 74], [194, 92], [226, 72]];
  const fitas = ["#a5420b", "#5b33ba", "#0b5cab", "#8a6500", "#08703f", "#a3126f", "#0b4250"];
  return (
    <figure className="fig">
      <div className="fig-par">
        <Painel tit="Sentido próprio" leg="“A **chuva** alagou a rua.” É a água que cai.">
          <svg viewBox="0 -20 270 146" role="img" aria-label="Nuvem com gotas de chuva">
            <path d="M66 58a24 24 0 0 1 4-47 34 34 0 0 1 62-4 27 27 0 0 1 50 10 21 21 0 0 1 4 41z" fill="#bccdd3" />
            {gotas.map(([x, y], i) => <path key={i} d={`M${x} ${y}c7 9 9 13 9 17a9 9 0 0 1-18 0c0-4 2-8 9-17z`} fill="#4d86b8" />)}
          </svg>
        </Painel>
        <Painel tit="Sentido figurado" leg="“Uma **chuva** de fitas coloridas.” Só a ideia de cair em quantidade se manteve.">
          <svg viewBox="0 -20 270 146" role="img" aria-label="Fitas coloridas caindo">
            {gotas.map(([x, y], i) => <path key={i} d={`M${x} ${y - 60}c12 8-12 16 0 24s-12 16 0 24`} fill="none" stroke={fitas[i]} strokeWidth="5.5" strokeLinecap="round" />)}
          </svg>
        </Painel>
      </div>
    </figure>
  );
}

/* ------------------------------------------------ valores das preposições */
export function FigPreposicoes() {
  const g: [string, string, string][] = [
    ["a", "destino, modo, finalidade", "ir **a** Santos, andar **a** pé"],
    ["com", "companhia, instrumento, modo, causa", "saiu **com** o avô, cortou **com** a faca"],
    ["de", "posse, matéria, assunto, origem, causa", "casa **de** madeira, morrer **de** sede"],
    ["em", "lugar, tempo, estado", "mora **em** Bauru, **em** maio"],
    ["para", "finalidade, destino, opinião", "estudo **para** passar"],
    ["por", "causa, meio, agente, lugar por onde", "óbitos **por** gripe, passou **por** aqui"],
    ["sem", "ausência, condição", "café **sem** açúcar"],
    ["sob / sobre", "embaixo / em cima, assunto", "**sob** a mesa, falar **sobre** isso"],
  ];
  return (
    <figure className="fig">
      <div className="painel" style={{ display: "grid", gap: "1rem 1.8rem", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 20rem), 1fr))" }}>
        {g.map(([p, v, e]) => (
          <div key={p} style={{ display: "grid", gridTemplateColumns: "6.4rem 1fr", gap: "0.9rem", alignItems: "center", lineHeight: 1.38 }}>
            <span className="sv" style={{ background: C.rf, color: C.r, fontWeight: 740, fontSize: "1.15rem", borderRadius: 8, textAlign: "center", padding: "0.5rem 0.2rem" }}>{p}</span>
            <span><Rico t={v} /><br /><span className="sv"><Rico t={e} /></span></span>
          </div>
        ))}
      </div>
    </figure>
  );
}
