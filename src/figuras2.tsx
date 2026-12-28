import { ArcoS, Bloco, C, Painel, Seta, Txt } from "./figuras1";

/* ------------------------------------------------ encaixe OD / OI */
export function FigEncaixe() {
  return (
    <figure className="fig">
      <div className="fig-par">
        <Painel tit="Encaixe direto: o, a, os, as" leg="Nada entre o verbo e o complemento. O pronome entra liso.">
          <svg viewBox="0 0 330 150" role="img" aria-label="deu mais o livro, sem preposição: deu-o">
            <path d="M8 14h92v18a13 13 0 0 1 0 26v18H8z" fill={C.vf} />
            <Txt x={52} y={52} t="deu" fs={20} c={C.v} ss={false} peso={680} />
            <path d="M116 14h140v62H116V58a13 13 0 0 0 0-26z" fill={C.cinza} />
            <Txt x={192} y={52} t="o livro" fs={20} c={C.tinta} ss={false} peso={600} />
            <Seta x1={186} y1={84} x2={186} y2={102} />
            <Bloco x={62} y={108} w={70} t="deu" f={C.vf} c={C.v} />
            <Txt x={141} y={134} t="-" fs={20} ss={false} />
            <Bloco x={150} y={108} w={44} t="o" f={C.pf} c={C.p} />
            <Txt x={206} y={134} t="ao porteiro" fs={18} ss={false} c={C.tinta} anc="start" />
          </svg>
        </Painel>
        <Painel tit="Encaixe com “a”: lhe, lhes" leg="A preposição faz a ligação. O “lhe” já traz esse “a” dentro dele.">
          <svg viewBox="0 0 330 150" role="img" aria-label="deu mais a mais o porteiro, com preposição: deu-lhe">
            <path d="M8 14h92v18a13 13 0 0 1 0 26v18H8z" fill={C.vf} />
            <Txt x={52} y={52} t="deu" fs={20} c={C.v} ss={false} peso={680} />
            <path d="M116 14h34v18a13 13 0 0 1 0 26v18h-34V58a13 13 0 0 0 0-26z" fill={C.rf} />
            <Txt x={139} y={52} t="a" fs={21} c={C.r} ss={false} peso={740} />
            <path d="M166 14h150v62H166V58a13 13 0 0 0 0-26z" fill={C.cinza} />
            <Txt x={247} y={52} t="o porteiro" fs={20} c={C.tinta} ss={false} peso={600} />
            <Seta x1={186} y1={84} x2={186} y2={102} />
            <Bloco x={62} y={108} w={70} t="deu" f={C.vf} c={C.v} />
            <Txt x={141} y={134} t="-" fs={20} ss={false} />
            <Bloco x={150} y={108} w={56} t="lhe" f={C.pf} c={C.p} />
            <Txt x={218} y={134} t="o livro" fs={18} ss={false} c={C.tinta} anc="start" />
          </svg>
        </Painel>
      </div>
    </figure>
  );
}

/* ------------------------------------------------ terminações */
export function FigTerminacoes() {
  return (
    <figure className="fig">
      <div className="fig-par tres">
        <Painel tit="Termina em R, S ou Z" leg="A letra cai e nasce o “l”.">
          <svg viewBox="0 0 270 138" role="img" aria-label="comprar mais o vira comprá-lo">
            <Bloco x={14} y={6} w={96} t="compra" f={C.vf} c={C.v} />
            <g transform="rotate(14 128 30)"><Bloco x={114} y={10} w={28} t="r" f={C.errof} c={C.erro} /></g>
            <Txt x={164} y={33} t="+" fs={20} />
            <Bloco x={184} y={6} w={40} t="o" f={C.pf} c={C.p} />
            <Seta x1={119} y1={60} x2={119} y2={82} />
            <Bloco x={30} y={92} w={96} t="comprá" f={C.vf} c={C.v} />
            <Txt x={136} y={118} t="-" fs={20} ss={false} />
            <Bloco x={146} y={92} w={50} t="lo" f={C.pf} c={C.p} />
          </svg>
        </Painel>
        <Painel tit="Termina em som nasal" leg="O verbo fica inteiro e nasce o “n”.">
          <svg viewBox="0 0 270 138" role="img" aria-label="acharam mais a vira acharam-na">
            <Bloco x={14} y={6} w={112} t="acharam" f={C.vf} c={C.v} />
            <path d="M98 50c8 7 18 7 26 0" fill="none" stroke={C.v} strokeWidth="2.4" strokeLinecap="round" />
            <Txt x={146} y={33} t="+" fs={20} />
            <Bloco x={166} y={6} w={40} t="a" f={C.pf} c={C.p} />
            <Seta x1={119} y1={60} x2={119} y2={82} />
            <Bloco x={22} y={92} w={112} t="acharam" f={C.vf} c={C.v} />
            <Txt x={144} y={118} t="-" fs={20} ss={false} />
            <Bloco x={154} y={92} w={50} t="na" f={C.pf} c={C.p} />
          </svg>
        </Painel>
        <Painel tit="Termina em vogal ou ditongo oral" leg="Nada muda, em nenhum dos dois.">
          <svg viewBox="0 0 270 138" role="img" aria-label="tratava mais a vira tratava-a">
            <Bloco x={14} y={6} w={104} t="tratava" f={C.vf} c={C.v} />
            <Txt x={138} y={33} t="+" fs={20} />
            <Bloco x={158} y={6} w={40} t="a" f={C.pf} c={C.p} />
            <Seta x1={119} y1={60} x2={119} y2={82} />
            <Bloco x={26} y={92} w={104} t="tratava" f={C.vf} c={C.v} />
            <Txt x={140} y={118} t="-" fs={20} ss={false} />
            <Bloco x={150} y={92} w={40} t="a" f={C.pf} c={C.p} />
          </svg>
        </Painel>
      </div>
      <figcaption>Se o pronome vem antes do verbo, nenhuma das três tabelas se aplica: “não o comprou”, “todos a acharam”.</figcaption>
    </figure>
  );
}

/* ------------------------------------------------ lhe de posse */
export function FigPosse() {
  return (
    <figure className="fig">
      <div className="fig-par">
        <Painel tit="“Lhe” ligado ao nome: posse" leg="Pisaram o pé **dele**.">
          <svg viewBox="0 0 330 92" role="img" aria-label="Pisaram-lhe o pé: lhe se liga a pé">
            <Bloco x={4} y={44} w={100} t="Pisaram" f={C.vf} c={C.v} />
            <Bloco x={112} y={44} w={54} t="lhe" f={C.pf} c={C.p} />
            <Bloco x={176} y={44} w={74} t="o pé" f={C.cinza} c={C.tinta} peso={560} />
            <ArcoS x1={139} x2={213} y={38} h={36} c={C.p} />
          </svg>
        </Painel>
        <Painel tit="“Lhe” ligado ao verbo: objeto indireto" leg="Entregaram o livro **a ele**.">
          <svg viewBox="0 0 330 92" role="img" aria-label="Entregaram-lhe o livro: lhe se liga ao verbo">
            <Bloco x={4} y={44} w={118} t="Entregaram" f={C.vf} c={C.v} fs={17} />
            <Bloco x={130} y={44} w={54} t="lhe" f={C.pf} c={C.p} />
            <Bloco x={194} y={44} w={86} t="o livro" f={C.cinza} c={C.tinta} peso={560} />
            <ArcoS x1={157} x2={63} y={38} h={36} c={C.p} />
          </svg>
        </Painel>
      </div>
    </figure>
  );
}

/* ------------------------------------------------ mistura de cores */
export function FigMistura() {
  return (
    <figure className="fig">
      <div className="fig-par" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 20rem), 1fr))" }}>
        <Painel tit="As duas peças: crase" leg="“Obedeço **à** lei”. Obedecer pede “a”, e “a lei” tem artigo.">
          <svg viewBox="0 0 330 178" role="img" aria-label="Círculo azul da preposição e círculo amarelo do artigo se cruzam em verde: crase">
            <circle cx={124} cy={74} r={68} fill="#8fc2f2" />
            <circle cx={206} cy={74} r={68} fill="#ffdc62" />
            <path d="M165 19.800A68 68 0 0 1 165 128.200A68 68 0 0 1 165 19.800Z" fill="#4db980" />
            <Txt x={94} y={86} t="a" fs={36} c="#083f78" ss={false} peso={740} />
            <Txt x={238} y={86} t="a" fs={36} c="#5c4300" ss={false} peso={740} />
            <Txt x={165} y={88} t="à" fs={42} c="#ffffff" ss={false} peso={800} />
            <Txt x={90} y={168} t="preposição" fs={16} c={C.r} peso={700} />
            <Txt x={244} y={168} t="artigo" fs={16} c={C.t} peso={700} />
            <Txt x={166} y={168} t="crase" fs={16} c={C.c} peso={760} />
          </svg>
        </Painel>
        <div style={{ display: "grid", gap: "1.1rem" }}>
          <Painel leg="**Só azul.** “Obedeço **a** leis antigas”. Sentido geral, sem artigo.">
            <svg viewBox="0 0 330 62" role="img" aria-label="Só preposição, sem crase">
              <circle cx={34} cy={31} r={28} fill="#8fc2f2" /><Txt x={34} y={40} t="a" fs={26} c="#083f78" ss={false} peso={740} />
              <circle cx={104} cy={31} r={27} fill="none" stroke="#c9b264" strokeWidth="2.2" strokeDasharray="4 5" />
              <Seta x1={146} y1={31} x2={184} y2={31} />
              <Txt x={214} y={42} t="a" fs={32} c={C.r} ss={false} peso={740} />
            </svg>
          </Painel>
          <Painel leg="**Só amarelo.** “Conheço **a** lei”. Conhecer não pede preposição.">
            <svg viewBox="0 0 330 62" role="img" aria-label="Só artigo, sem crase">
              <circle cx={34} cy={31} r={27} fill="none" stroke="#7fb0de" strokeWidth="2.2" strokeDasharray="4 5" />
              <circle cx={104} cy={31} r={28} fill="#ffdc62" /><Txt x={104} y={40} t="a" fs={26} c="#5c4300" ss={false} peso={740} />
              <Seta x1={146} y1={31} x2={184} y2={31} />
              <Txt x={214} y={42} t="a" fs={32} c={C.t} ss={false} peso={740} />
            </svg>
          </Painel>
        </div>
      </div>
    </figure>
  );
}

/* ------------------------------------------------ teste do masculino */
export function FigTeste() {
  const P = ({ v, f1, cor1, bg1, n1, f2, cor2, bg2, n2, w2, tit, leg }: { v: string; f1: string; cor1: string; bg1: string; n1: string; f2: string; cor2: string; bg2: string; n2: string; w2: number; tit: string; leg: string }) => (
    <Painel tit={tit} leg={leg}>
      <svg viewBox="0 0 270 126" role="img" aria-label={`${v} ${f1} ${n1}, no masculino ${v} ${f2} ${n2}`}>
        <Txt x={88} y={31} t={v} fs={18} ss={false} c={C.tinta} anc="end" />
        <Bloco x={100} y={5} w={w2} t={f1} f={bg1} c={cor1} />
        <Txt x={108 + w2} y={31} t={n1} fs={18} ss={false} c={C.tinta} anc="start" />
        <Seta x1={100 + w2 / 2} y1={52} x2={100 + w2 / 2} y2={76} />
        <Txt x={88} y={109} t={v} fs={18} ss={false} c={C.tinta} anc="end" />
        <Bloco x={100} y={83} w={w2} t={f2} f={bg2} c={cor2} />
        <Txt x={108 + w2} y={109} t={n2} fs={18} ss={false} c={C.tinta} anc="start" />
      </svg>
    </Painel>
  );
  return (
    <figure className="fig">
      <div className="fig-par tres">
        <P tit="Deu “ao”: há crase" v="Obedeço" f1="à" cor1={C.c} bg1={C.cf} n1="lei" f2="ao" cor2={C.r} bg2={C.rf} n2="código" w2={48} leg="Azul e amarelo aparecem." />
        <P tit="Deu “o”: não há" v="Conheço" f1="a" cor1={C.t} bg1={C.tf} n1="lei" f2="o" cor2={C.t} bg2={C.tf} n2="código" w2={48} leg="Só o artigo aparece." />
        <P tit="Deu “a”: não há" v="Obedeço" f1="a" cor1={C.r} bg1={C.rf} n1="leis" f2="a" cor2={C.r} bg2={C.rf} n2="códigos" w2={48} leg="Só a preposição aparece." />
      </div>
    </figure>
  );
}

/* ------------------------------------------------ horas */
function Relogio({ x, h }: { x: number; h: number }) {
  const a = ((h % 12) / 12) * Math.PI * 2 - Math.PI / 2;
  return (
    <g>
      <circle cx={x} cy={28} r={22} fill="#fff" stroke={C.pet} strokeWidth="2.6" />
      <path d={`M${x} 28L${(x + 11 * Math.cos(a)).toFixed(1)} ${(28 + 11 * Math.sin(a)).toFixed(1)}M${x} 28V13`} stroke={C.pet} strokeWidth="2.6" strokeLinecap="round" />
    </g>
  );
}
export function FigHoras() {
  const P = ({ tit, e, d, ce, cd, be, bd, leg, erro }: { tit: string; e: string; d: string; ce: string; cd: string; be: string; bd: string; leg: string; erro?: boolean }) => (
    <Painel tit={tit} leg={leg}>
      <svg viewBox="0 0 270 116" role="img" aria-label={`${e} 14h ${d} 15h`}>
        <Relogio x={62} h={14} /><Relogio x={204} h={15} />
        <path d="M90 28h84" stroke={C.pet} strokeWidth="2.6" strokeDasharray="2 7" strokeLinecap="round" />
        <Bloco x={8} y={66} w={56} t={e} f={be} c={ce} /><Txt x={90} y={92} t="14h" fs={18} ss={false} c={C.tinta} />
        <Bloco x={150} y={66} w={52} t={d} f={bd} c={cd} /><Txt x={228} y={92} t="15h" fs={18} ss={false} c={C.tinta} />
        {erro && <path d="M126 78l16 16M142 78l-16 16" stroke={C.erro} strokeWidth="4" strokeLinecap="round" />}
      </svg>
    </Painel>
  );
  return (
    <figure className="fig">
      <div className="fig-par tres">
        <P tit="Artigo nos dois lados" e="das" d="às" ce={C.t} be={C.tf} cd={C.c} bd={C.cf} leg="de + as, a + as. Certo." />
        <P tit="Artigo em nenhum" e="de" d="a" ce={C.r} be={C.rf} cd={C.r} bd={C.rf} leg="de, a. Certo." />
        <P tit="Artigo só de um lado" e="de" d="às" ce={C.r} be={C.rf} cd={C.erro} bd={C.errof} leg="de, a + as. Errado: o par ficou desigual." erro />
      </div>
    </figure>
  );
}

/* ------------------------------------------------ balança do paralelismo */
export function FigParalelo() {
  const B = ({ ang, e, d, erro }: { ang: number; e: [string, boolean]; d: [string, boolean]; erro?: boolean }) => {
    const cor = erro ? C.erro : C.pet, rad = (ang * Math.PI) / 180;
    const xe = 135 - 88 * Math.cos(rad), ye = 34 - 88 * Math.sin(rad), xd = 135 + 88 * Math.cos(rad), yd = 34 + 88 * Math.sin(rad);
    const prato = (x: number, y: number, t: string, art: boolean) => (
      <g>
        <path d={`M${x} ${y}l-44 40h88z`} fill="none" stroke={cor} strokeWidth="1.8" strokeLinejoin="round" />
        <rect x={x - 48} y={y + 40} width={96} height={32} rx={7} fill={art ? C.tf : C.cinza} />
        <Txt x={x} y={y + 62} t={t} fs={16.5} c={art ? C.t : C.tinta} ss={false} peso={660} />
      </g>
    );
    return (
      <svg viewBox="0 0 270 142" role="img" aria-label={`${e[0]} e ${d[0]}: ${erro ? "desequilibrado" : "equilibrado"}`}>
        <path d={`M${xe} ${ye}L${xd} ${yd}`} stroke={cor} strokeWidth="4" strokeLinecap="round" />
        <path d="M135 34V128M108 130h54" stroke={cor} strokeWidth="4" strokeLinecap="round" />
        <circle cx={135} cy={34} r={6} fill={cor} />
        {prato(xe, ye, e[0], e[1])}{prato(xd, yd, d[0], d[1])}
      </svg>
    );
  };
  return (
    <figure className="fig">
      <div className="fig-par tres">
        <Painel tit="Com artigo nos dois" leg="Prefiro **o** feijão **à** picanha."><B ang={0} e={["o feijão", true]} d={["à picanha", true]} /></Painel>
        <Painel tit="Sem artigo nos dois" leg="Prefiro feijão **a** picanha."><B ang={0} e={["feijão", false]} d={["a picanha", false]} /></Painel>
        <Painel tit="Artigo só de um lado" leg="Prefiro feijão **à** picanha. Errado."><B ang={10} erro e={["feijão", false]} d={["à picanha", true]} /></Painel>
      </div>
      <figcaption>O amarelo marca o lado que tem artigo. A balança só fica reta quando os dois lados são iguais.</figcaption>
    </figure>
  );
}

/* ------------------------------------------------ casa, terra, distância */
export function FigLugares() {
  return (
    <figure className="fig">
      <div className="fig-par tres">
        <Painel tit="Casa" leg="O próprio lar: “voltei {r:a} casa”. De alguém: “voltei {c:à} casa dos pais”.">
          <svg viewBox="0 0 270 120" role="img" aria-label="Uma casa sem identificação e uma casa com placa">
            <path d="M22 58l40-32 40 32v50H22z" fill="#fff" stroke={C.pet} strokeWidth="2.6" strokeLinejoin="round" /><path d="M52 108V78h20v30" fill="none" stroke={C.pet} strokeWidth="2.6" />
            <Txt x={62} y={66} t="lar" fs={14} />
            <path d="M160 58l40-32 40 32v50h-80z" fill={C.cf} stroke={C.c} strokeWidth="2.6" strokeLinejoin="round" /><path d="M190 108V84h20v24" fill="none" stroke={C.c} strokeWidth="2.6" />
            <rect x={166} y={58} width={68} height={20} rx={4} fill={C.c} /><Txt x={200} y={73} t="dos pais" fs={14} c="#fff" peso={700} />
          </svg>
        </Painel>
        <Painel tit="Terra" leg="Chão firme: “voltaram {r:a} terra”. Com nome ou planeta: “{c:à} terra natal”, “{c:à} Terra”.">
          <svg viewBox="0 0 270 120" role="img" aria-label="Barco chegando à praia e planeta Terra">
            <path d="M8 92c14-8 26 8 40 0s26 8 40 0 22 6 32 2v20H8z" fill="#bcdcf5" />
            <path d="M28 82h54l-9 15H37z" fill={C.v} /><path d="M54 78V34l26 36H54" fill="#fff" stroke={C.pet} strokeWidth="2.4" strokeLinejoin="round" />
            <path d="M104 114c4-16 16-22 34-22v22z" fill="#e9d59b" />
            <circle cx={208} cy={66} r={38} fill="#bcdcf5" stroke={C.c} strokeWidth="2.6" /><path d="M186 44c12-4 20 4 17 13s-17 6-21 16M214 90c-4-14 6-20 18-18 5 2 8 6 9 8M212 34c6 6 16 6 20 5" fill="none" stroke={C.c} strokeWidth="6" strokeLinecap="round" />
          </svg>
        </Painel>
        <Painel tit="Distância" leg="Sem medida, há divergência. Com medida: “{c:à} distância de 10 metros”.">
          <svg viewBox="0 0 270 120" role="img" aria-label="Dois pontos separados por uma régua de 10 metros">
            <circle cx={36} cy={44} r={11} fill={C.pet} /><circle cx={234} cy={44} r={11} fill={C.pet} />
            <path d="M54 44h162" stroke={C.c} strokeWidth="2.6" /><path d="M62 37l-9 7 9 7M208 37l9 7-9 7" fill="none" stroke={C.c} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
            <rect x={98} y={28} width={74} height={32} rx={7} fill={C.cf} /><Txt x={135} y={50} t="10 m" fs={18} c={C.c} peso={740} />
            <path d="M36 82h198v22H36z" fill="#fff" stroke={C.t3} strokeWidth="2" />{Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${54 + i * 18} 82v${i % 5 === 4 ? 13 : 8}`} stroke={C.t3} strokeWidth="1.8" />)}
          </svg>
        </Painel>
      </div>
    </figure>
  );
}

/* ------------------------------------------------ topônimos */
export function FigToponimos() {
  const V = ({ nome, ida, volta, bi, ci, bv, cv, wv }: { nome: string; ida: string; volta: string; bi: string; ci: string; bv: string; cv: string; wv: number }) => (
    <svg viewBox="0 0 330 150" role="img" aria-label={`Vou ${ida} ${nome}, volto ${volta} ${nome}`}>
      <circle cx={34} cy={76} r={13} fill={C.pet} /><Txt x={34} y={110} t="aqui" fs={15} />
      <path d="M272 48a22 22 0 0 1 44 0c0 15-22 36-22 36s-22-21-22-36z" fill={ci} /><circle cx={294} cy={48} r={8} fill="#fff" />
      <Txt x={286} y={108} t={nome} fs={18} ss={false} c={C.tinta} peso={680} />
      <path d="M50 64C100 22 200 16 262 44" fill="none" stroke={C.t2} strokeWidth="2.4" strokeLinecap="round" /><path d="M252 34l11 10-14 3" fill="none" stroke={C.t2} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M262 82C200 132 110 132 52 90" fill="none" stroke={C.t2} strokeWidth="2.4" strokeLinecap="round" /><path d="M54 103l-3-14 13 5" fill="none" stroke={C.t2} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <rect x={98} y={2} width={46} height={36} fill="#fff" /><Txt x={121} y={25} t="vou" fs={17} ss={false} c={C.tinta} /><Bloco x={142} y={4} w={34} h={32} t={ida} f={bi} c={ci} />
      <rect x={90} y={104} width={52} height={36} fill="#fff" /><Txt x={117} y={129} t="volto" fs={17} ss={false} c={C.tinta} /><Bloco x={142} y={108} w={wv} h={32} t={volta} f={bv} c={cv} />
    </svg>
  );
  return (
    <figure className="fig">
      <div className="fig-par">
        <Painel tit="Volto da: crase há" leg="O “da” mostra que o nome tem artigo."><V nome="Bahia" ida="à" volta="da" bi={C.cf} ci={C.c} bv={C.tf} cv={C.t} wv={42} /></Painel>
        <Painel tit="Volto de: crase para quê?" leg="O “de” mostra que o nome não tem artigo."><V nome="Brasília" ida="a" volta="de" bi={C.rf} ci={C.r} bv={C.rf} cv={C.r} wv={42} /></Painel>
      </div>
    </figure>
  );
}

/* ------------------------------------------------ sentidos */
export function FigSentidos() {
  const ceu = "#16364a";
  return (
    <figure className="fig">
      <div className="fig-par">
        <Painel tit="Chegou a noite." leg="“A noite” é o sujeito. Anoiteceu.">
          <svg viewBox="0 0 330 150" role="img" aria-label="Céu escurecendo com lua: a noite chegou">
            <rect width={330} height={150} rx={8} fill={ceu} />
            <path d="M214 30a30 30 0 1 0 22 50 24 24 0 0 1-22-50z" fill="#ffe48a" />
            {[[60, 34], [104, 58], [140, 26], [284, 42], [36, 78], [168, 74], [300, 84]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={2.4} fill="#fff" />)}
            <path d="M0 150v-26c50-22 96-14 140-4s120 10 190-16v46z" fill="#0b2433" />
            <Txt x={46} y={112} t="a noite chega" fs={16} c="#d5e7eb" anc="start" />
          </svg>
        </Painel>
        <Painel tit="Chegou à noite." leg="“À noite” diz quando. Alguém chegou.">
          <svg viewBox="0 0 330 150" role="img" aria-label="Pessoa chegando em casa durante a noite">
            <rect width={330} height={150} rx={8} fill={ceu} />
            <path d="M42 22a15 15 0 1 0 11 25 12 12 0 0 1-11-25z" fill="#ffe48a" />
            <path d="M0 150v-20h330v20z" fill="#0b2433" />
            <path d="M212 130V74l46-34 46 34v56z" fill="#2a5268" /><path d="M244 130V92h28v38z" fill="#ffe48a" />
            <circle cx={128} cy={74} r={11} fill="#f3d9c6" /><path d="M128 86v26M128 112l-11 18M128 112l12 18M128 94l-14 10M128 94l17 6" stroke="#f3d9c6" strokeWidth="6" strokeLinecap="round" />
            <path d="M158 104h38" stroke="#8fc2f2" strokeWidth="3" strokeLinecap="round" strokeDasharray="2 8" /><path d="M192 96l9 8-9 8" fill="none" stroke="#8fc2f2" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Painel>
      </div>
    </figure>
  );
}
