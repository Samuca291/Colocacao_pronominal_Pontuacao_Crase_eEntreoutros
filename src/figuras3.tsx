import type { ReactNode } from "react";
import { ArcoS, Bloco, C, Painel, Seta, Txt } from "./figuras1";
import { Rico } from "./nucleo";

/* ------------------------------------------------ regência: encaixes */
export function FigRegencia() {
  return (
    <figure className="fig">
      <div className="fig-par tres">
        <Painel tit="Transitivo direto" leg="Encaixa sem nada no meio. Troca por “o, a”.">
          <svg viewBox="0 0 270 84" role="img" aria-label="Conheço a lei: encaixe direto">
            <path d="M4 10h104v20a13 13 0 0 1 0 26v18H4z" fill={C.vf} /><Txt x={56} y={49} t="Conheço" fs={18} c={C.v} ss={false} peso={680} />
            <path d="M124 10h84v64h-84V56a13 13 0 0 0 0-26z" fill={C.cinza} /><Txt x={172} y={49} t="a lei" fs={18} c={C.tinta} ss={false} peso={600} />
          </svg>
        </Painel>
        <Painel tit="Transitivo indireto" leg="Só encaixa com a preposição que ele pede.">
          <svg viewBox="0 0 270 84" role="img" aria-label="Obedeço a a lei: encaixe com preposição">
            <path d="M4 10h104v20a13 13 0 0 1 0 26v18H4z" fill={C.vf} /><Txt x={56} y={49} t="Obedeço" fs={18} c={C.v} ss={false} peso={680} />
            <path d="M124 10h30v20a13 13 0 0 1 0 26v18h-30V56a13 13 0 0 0 0-26z" fill={C.rf} /><Txt x={146} y={49} t="a" fs={20} c={C.r} ss={false} peso={740} />
            <path d="M170 10h84v64h-84V56a13 13 0 0 0 0-26z" fill={C.cinza} /><Txt x={218} y={49} t="a lei" fs={18} c={C.tinta} ss={false} peso={600} />
          </svg>
        </Painel>
        <Painel tit="Direto e indireto" leg="A coisa vai direto. A pessoa precisa do “a”.">
          <svg viewBox="0 0 270 84" role="img" aria-label="Pago a conta ao garçom: dois encaixes">
            <path d="M4 4h74v10a11 11 0 0 1 0 22v12a11 11 0 0 1 0 22v10H4z" fill={C.vf} /><Txt x={40} y={49} t="Pago" fs={18} c={C.v} ss={false} peso={680} />
            <path d="M94 4h96v34H94v-2a11 11 0 0 0 0-22z" fill={C.cinza} /><Txt x={146} y={27} t="a conta" fs={16.5} c={C.tinta} ss={false} peso={600} />
            <path d="M94 46h24v5a9 9 0 0 1 0 18v11H94V70a11 11 0 0 0 0-22z" fill={C.rf} /><Txt x={113} y={69} t="a" fs={18} c={C.r} ss={false} peso={740} />
            <path d="M134 46h120v34H134V69a9 9 0 0 0 0-18z" fill={C.cinza} /><Txt x={198} y={69} t="o garçom" fs={16.5} c={C.tinta} ss={false} peso={600} />
          </svg>
        </Painel>
      </div>
    </figure>
  );
}

/* ------------------------------------------------ preposição sobe */
export function FigRelativo() {
  return (
    <figure className="fig" style={{ maxWidth: "35rem" }}>
      <div className="painel">
        <svg viewBox="0 0 460 210" role="img" aria-label="assisti a o filme; a preposição a sobe para antes do que: o filme a que assisti">
          <Txt x={4} y={18} t="Ordem direta, com o nome de volta no lugar" fs={15.5} anc="start" />
          <Bloco x={4} y={30} w={92} t="assisti" f={C.vf} c={C.v} />
          <Bloco x={106} y={30} w={36} t="a" f={C.rf} c={C.r} />
          <Bloco x={152} y={30} w={96} t="o filme" f={C.cinza} c={C.tinta} peso={600} />
          <path d="M124 76C124 104 146 116 160 126" fill="none" stroke={C.r} strokeWidth="2.6" strokeLinecap="round" />
          <path d="M149 126l13 2-3-13" fill="none" stroke={C.r} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <Txt x={182} y={104} t="a preposição sobe junto com o “que”" fs={15.5} anc="start" c={C.r} peso={600} />
          <Bloco x={4} y={136} w={96} t="o filme" f={C.cinza} c={C.tinta} peso={600} />
          <Bloco x={146} y={136} w={36} t="a" f={C.rf} c={C.r} />
          <Bloco x={192} y={136} w={58} t="que" f="#fbe1f1" c={C.a} />
          <Bloco x={260} y={136} w={92} t="assisti" f={C.vf} c={C.v} />
          <path d="M104 156h34" stroke={C.linha} strokeWidth="2.4" strokeDasharray="3 6" strokeLinecap="round" />
          <Txt x={4} y={202} t="Resultado: o filme a que assisti" fs={16} anc="start" c={C.pet} peso={700} />
        </svg>
      </div>
    </figure>
  );
}

/* ------------------------------------------------ tabela nominal */
export function TabNominal() {
  const g: [string, string][] = [
    ["a", "acesso, alusão, aversão, contíguo, favorável, fiel, horror, imune, indiferente, inerente, obediência, oposição, ônus, prejudicial, propenso, semelhante, similar, submissão, suscetível"],
    ["de", "ameaça, capaz, certeza, cioso, consciência, digno, passível, pretensão, suspeito"],
    ["com", "coerente, compatível, solidário"],
    ["por", "ansioso, apaixonado, responsável"],
    ["em", "perito, residente, versado"],
    ["a / para", "apto, essencial, suficiente"],
    ["a / por", "respeito"],
  ];
  return (
    <div className="tab-rola" style={{ marginTop: "2.6rem" }}>
      <table className="tab">
        <thead><tr><th style={{ width: "7rem" }}>Pede</th><th>Nomes</th></tr></thead>
        <tbody>
          {g.map(([p, n]) => (
            <tr key={p}><td className="sv" style={{ color: C.r, fontWeight: 700, fontSize: "1.15rem" }}>{p}</td><td className="sv">{n}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ------------------------------------------------ locuções */
export function FigLocucoes() {
  return (
    <figure className="fig">
      <div className="fig-par">
        <Painel tit="Prepositiva: liga um nome" leg="Termina em preposição: de, a, com.">
          <svg viewBox="0 0 330 84" role="img" aria-label="diante de liga o juiz">
            <Bloco x={4} y={34} w={128} t="diante de" f="#fbe1f1" c={C.a} />
            <Bloco x={176} y={34} w={96} t="o juiz" f={C.cinza} c={C.tinta} peso={600} />
            <Seta x1={136} y1={54} x2={171} y2={54} c={C.a} />
            <Txt x={224} y={22} t="nome" fs={15} />
          </svg>
        </Painel>
        <Painel tit="Conjuntiva: liga uma oração" leg="Costuma terminar em “que”. Depois dela há verbo conjugado.">
          <svg viewBox="0 0 330 84" role="img" aria-label="já que liga a oração choveu">
            <Bloco x={4} y={34} w={92} t="já que" f="#fbe1f1" c={C.a} />
            <rect x={140} y={28} width={132} height={52} rx={9} fill="none" stroke={C.t3} strokeWidth="1.8" strokeDasharray="4 5" />
            <Bloco x={150} y={34} w={112} t="choveu" f={C.vf} c={C.v} />
            <Seta x1={100} y1={54} x2={135} y2={54} c={C.a} />
            <Txt x={206} y={19} t="oração" fs={15} />
          </svg>
        </Painel>
      </div>
    </figure>
  );
}

/* ------------------------------------------------ orações */
export function FigOracoes() {
  return (
    <figure className="fig">
      <div className="fig-par">
        <Painel tit="Coordenadas: lado a lado" leg="Cada caixa tem tudo de que precisa. Nenhuma é parte da outra.">
          <svg viewBox="0 0 330 118" role="img" aria-label="Duas caixas iguais lado a lado, ligadas por e">
            <rect x={4} y={22} width={126} height={74} rx={10} fill="#fff" stroke={C.pet} strokeWidth="2.6" />
            <Txt x={67} y={66} t="Casei" fs={21} ss={false} c={C.v} peso={680} />
            <circle cx={165} cy={59} r={20} fill={C.cinza} /><Txt x={165} y={66} t="e" fs={21} ss={false} c={C.tinta} peso={700} />
            <path d="M130 59h15M185 59h15" stroke={C.pet} strokeWidth="2.6" />
            <rect x={200} y={22} width={126} height={74} rx={10} fill="#fff" stroke={C.pet} strokeWidth="2.6" />
            <Txt x={263} y={66} t="fui à festa" fs={20} ss={false} c={C.v} peso={680} />
          </svg>
        </Painel>
        <Painel tit="Subordinada: uma dentro da outra" leg="A caixa menor preenche uma função da maior. Aqui, a de objeto.">
          <svg viewBox="0 0 330 118" role="img" aria-label="Caixa maior Espero contém caixa menor que você venha">
            <rect x={4} y={6} width={322} height={106} rx={10} fill="#fff" stroke={C.pet} strokeWidth="2.6" />
            <Txt x={62} y={66} t="Espero" fs={21} ss={false} c={C.v} peso={680} />
            <rect x={122} y={24} width={190} height={70} rx={9} fill={C.cinza} stroke={C.t3} strokeWidth="2.2" strokeDasharray="5 5" />
            <Txt x={217} y={66} t="que você venha" fs={20} ss={false} c={C.tinta} peso={640} />
          </svg>
        </Painel>
      </div>
    </figure>
  );
}

/* ------------------------------------------------ nove adverbiais */
export function FigAdverbiais() {
  const g: [string, string, string, string][] = [
    ["C", "ausal", "por quê?", "porque, já que, como, uma vez que"],
    ["C", "omparativa", "em relação a quê?", "como, do que, tal qual"],
    ["C", "oncessiva", "apesar de quê?", "embora, ainda que, posto que, conquanto"],
    ["C", "ondicional", "em que condição?", "se, caso, desde que, contanto que"],
    ["C", "onformativa", "de acordo com quê?", "conforme, segundo, como"],
    ["C", "onsecutiva", "com que resultado?", "tão… que, tanto… que, de modo que"],
    ["F", "inal", "para quê?", "para que, a fim de que"],
    ["T", "emporal", "quando?", "quando, enquanto, assim que, logo que"],
    ["P", "roporcional", "em que ritmo?", "à medida que, quanto mais… mais"],
  ];
  return (
    <figure className="fig">
      <div className="painel" style={{ display: "grid", gap: "1.15rem 1.4rem", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 14.5rem), 1fr))" }}>
        {g.map(([l, r, q, c], i) => (
          <div key={r} style={{ lineHeight: 1.38 }}>
            <span style={{ fontWeight: 800, fontSize: "1.16rem", color: C.pet }}><span style={{ color: "#fff", background: i < 6 ? C.a : C.pet, borderRadius: 5, padding: "0.02rem 0.34rem", marginRight: 2 }}>{l}</span>{r}</span>
            <br />{q}<br />
            <span className="sv" style={{ color: C.a, fontWeight: 600 }}>{c}</span>
          </div>
        ))}
      </div>
    </figure>
  );
}

/* ------------------------------------------------ trilho SVC */
function Vagao({ x, y, w, t, sub, f = "#fff", c = C.pet, tr }: { x: number; y: number; w: number; t: string; sub?: string; f?: string; c?: string; tr?: boolean }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={40} rx={7} fill={f} stroke={c} strokeWidth={2.4} strokeDasharray={tr ? "5 4" : undefined} />
      <circle cx={x + 17} cy={y + 46} r={7} fill={c} /><circle cx={x + w - 17} cy={y + 46} r={7} fill={c} />
      <Txt x={x + w / 2} y={y + 26} t={t} fs={17} ss={false} c={C.tinta} peso={640} />
      {sub && <Txt x={x + w / 2} y={y - 8} t={sub} fs={14} c={C.t2} peso={600} />}
    </g>
  );
}
const Trilho = ({ y, x2 = 520 }: { y: number; x2?: number }) => <path d={`M0 ${y}H${x2}`} stroke="#9fb3bb" strokeWidth="3" />;
const Virg = ({ x, y, ok }: { x: number; y: number; ok?: boolean }) => (
  <g><circle cx={x} cy={y} r={13} fill={ok ? C.pet : C.erro} /><text x={x} y={y + 5} fontSize={27} fontWeight={900} fill="#fff" textAnchor="middle" className="sv">,</text></g>
);
export function FigTrilho() {
  return (
    <figure className="fig">
      <div className="painel compacto">
        <div>
          <p className="tit">Ordem direta: o trem anda sem vírgula</p>
          <svg viewBox="0 0 430 82" role="img" aria-label="Sujeito, verbo, complemento e circunstância em sequência">
            <Trilho y={78} x2={430} /><path d="M86 45h12M184 45h12M300 45h12" stroke={C.pet} strokeWidth="4" />
            <Vagao x={3} y={24} w={84} t="A banca" sub="sujeito" /><Vagao x={98} y={24} w={86} t="divulgou" sub="verbo" f={C.vf} c={C.v} />
            <Vagao x={196} y={24} w={104} t="o gabarito" sub="complemento" /><Vagao x={312} y={24} w={90} t="ontem" sub="circunstância" f={C.cinza} c={C.t3} />
          </svg>
        </div>
        <div>
          <p className="tit">Uma vírgula no meio: o trem quebra</p>
          <svg viewBox="0 16 430 66" role="img" aria-label="Vírgula entre sujeito e verbo separa os vagões">
            <Trilho y={78} x2={430} /><path d="M212 45h12" stroke={C.pet} strokeWidth="4" />
            <Vagao x={3} y={24} w={84} t="A banca" /><Virg x={107} y={46} />
            <Vagao x={126} y={24} w={86} t="divulgou" f={C.vf} c={C.v} /><Vagao x={224} y={24} w={104} t="o gabarito" />
            <Txt x={344} y={50} t="Errado" fs={17} c={C.erro} peso={760} anc="start" />
          </svg>
        </div>
        <div>
          <p className="tit">Duas vírgulas: há um encaixe que posso retirar</p>
          <svg viewBox="0 16 430 66" role="img" aria-label="Par de vírgulas isolando que atrasou, entre sujeito e verbo">
            <Trilho y={78} x2={430} />
            <Vagao x={2} y={24} w={78} t="A banca" /><Virg x={94} y={46} ok />
            <Vagao x={108} y={24} w={108} t="que atrasou" f={C.cinza} c={C.t3} tr /><Virg x={230} y={46} ok />
            <Vagao x={244} y={24} w={80} t="divulgou" f={C.vf} c={C.v} /><path d="M324 45h6" stroke={C.pet} strokeWidth="4" /><Vagao x={330} y={24} w={98} t="o gabarito" />
          </svg>
        </div>
      </div>
    </figure>
  );
}

/* ------------------------------------------------ adjunto em três lugares */
export function FigAdjunto() {
  const L = ({ tit, ch }: { tit: string; ch: ReactNode }) => (
    <div><p className="tit">{tit}</p><svg viewBox="0 0 430 52" role="img" aria-label={tit}>{ch}</svg></div>
  );
  return (
    <figure className="fig">
      <div className="painel compacto">
        <L tit="No fim, lugar natural: sem vírgula" ch={<><Bloco x={2} y={6} w={48} t="Ela" f={C.cinza} c={C.tinta} /><Bloco x={56} y={6} w={92} t="comprou" f={C.vf} c={C.v} /><Bloco x={154} y={6} w={96} t="um carro" f={C.cinza} c={C.tinta} /><Bloco x={256} y={6} w={170} t="na semana passada" f="#fff" c={C.pet} tracejado fs={17} /></>} />
        <L tit="No início: vírgula (opcional se for curto)" ch={<><Bloco x={2} y={6} w={170} t="Na semana passada" f="#fff" c={C.pet} tracejado fs={17} /><Virg x={186} y={26} ok /><Bloco x={201} y={6} w={40} t="ela" f={C.cinza} c={C.tinta} /><Bloco x={246} y={6} w={88} t="comprou" f={C.vf} c={C.v} fs={17.5} /><Bloco x={339} y={6} w={88} t="um carro" f={C.cinza} c={C.tinta} fs={17.5} /></>} />
        <L tit="No meio: duas vírgulas" ch={<><Bloco x={2} y={6} w={40} t="Ela" f={C.cinza} c={C.tinta} /><Virg x={56} y={26} ok /><Bloco x={70} y={6} w={156} t="na semana passada" f="#fff" c={C.pet} tracejado fs={16.5} /><Virg x={240} y={26} ok /><Bloco x={254} y={6} w={84} t="comprou" f={C.vf} c={C.v} fs={17.5} /><Bloco x={342} y={6} w={86} t="um carro" f={C.cinza} c={C.tinta} fs={17.5} /></>} />
      </div>
    </figure>
  );
}

/* ------------------------------------------------ restritiva x explicativa */
function Pessoa({ x, cor, t }: { x: number; cor: string; t?: string }) {
  return (
    <g fill={cor}>
      <circle cx={x} cy={40} r={13} /><path d={`M${x - 22} 92c0-24 10-34 22-34s22 10 22 34z`} />
      {t && <Txt x={x} y={112} t={t} fs={14.5} c={cor} peso={700} />}
    </g>
  );
}
export function FigConjuntos() {
  return (
    <figure className="fig">
      <div className="fig-par">
        <Painel tit="Sem vírgulas: restringe" leg="“Minha irmã que mora em São Paulo é atleta.” Tenho outras. Falo de uma.">
          <svg viewBox="0 0 330 126" role="img" aria-label="Três irmãs, uma destacada">
            <rect x={4} y={6} width={322} height={114} rx={57} fill="none" stroke={C.t3} strokeWidth="2.2" strokeDasharray="5 6" />
            <Pessoa x={90} cor="#b7c7cd" /><Pessoa x={165} cor={C.pet} t="São Paulo" /><Pessoa x={240} cor="#b7c7cd" />
          </svg>
        </Painel>
        <Painel tit="Com vírgulas: explica" leg="“Minha irmã, que mora em São Paulo, é atleta.” Tenho uma só.">
          <svg viewBox="0 0 330 126" role="img" aria-label="Uma única irmã, inteira destacada">
            <rect x={78} y={4} width={174} height={118} rx={48} fill="none" stroke={C.t3} strokeWidth="2.2" strokeDasharray="5 6" />
            <Pessoa x={165} cor={C.pet} t="São Paulo" />
          </svg>
        </Painel>
      </div>
    </figure>
  );
}

/* ------------------------------------------------ pois */
export function FigPois() {
  return (
    <figure className="fig">
      <div className="fig-par">
        <Painel tit="Antes do verbo: explica ou dá a causa" leg="Troque por “porque”.">
          <svg viewBox="0 0 330 96" role="img" aria-label="Faltou, pois estava doente: pois aponta para o motivo">
            <Bloco x={4} y={48} w={84} t="Faltou" f={C.vf} c={C.v} /><Txt x={94} y={78} t="," fs={24} ss={false} peso={800} c={C.pet} />
            <Bloco x={106} y={48} w={64} t="pois" f="#fbe1f1" c={C.a} /><Bloco x={180} y={48} w={78} t="estava" f={C.vf} c={C.v} /><Txt x={264} y={74} t="doente" fs={18} ss={false} c={C.tinta} anc="start" />
            <ArcoS x1={138} x2={219} y={42} h={34} c={C.a} />
          </svg>
        </Painel>
        <Painel tit="Depois do verbo, entre vírgulas: conclui" leg="Troque por “portanto”.">
          <svg viewBox="0 0 330 96" role="img" aria-label="Estava doente; faltou, pois, ao trabalho: pois retoma o que veio antes">
            <Txt x={2} y={74} t="Estava doente;" fs={15.5} ss={false} c={C.tinta} anc="start" />
            <Bloco x={122} y={48} w={72} t="faltou" f={C.vf} c={C.v} fs={17} /><Txt x={200} y={78} t="," fs={24} ss={false} peso={800} c={C.pet} />
            <Bloco x={211} y={48} w={58} t="pois" f="#fbe1f1" c={C.a} fs={17} /><Txt x={275} y={78} t="," fs={24} ss={false} peso={800} c={C.pet} />
            <ArcoS x1={240} x2={62} y={42} h={44} c={C.a} y2={54} />
          </svg>
        </Painel>
      </div>
    </figure>
  );
}

/* ------------------------------------------------ outros sinais */
export function FigSinais() {
  const g: [string, string, string][] = [
    [";", "Ponto e vírgula", "Separa blocos que já têm vírgula dentro."],
    [":", "Dois-pontos", "Anuncia lista, explicação ou fala."],
    ["–", "Travessão", "Em par, isola com destaque. Troca por duas vírgulas."],
    ["( )", "Parênteses", "Isola informação secundária."],
    ["“ ”", "Aspas", "Fala alheia, ironia, gíria, título."],
    ["…", "Reticências", "Interrupção ou suspense."],
  ];
  return (
    <figure className="fig">
      <div className="painel" style={{ display: "grid", gap: "1rem 1.5rem", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 19rem), 1fr))" }}>
        {g.map(([s, n, f]) => (
          <div key={n} style={{ display: "grid", gridTemplateColumns: "3.6rem 1fr", gap: "0.9rem", alignItems: "center" }}>
            <span className="sv" style={{ fontSize: "1.9rem", fontWeight: 800, color: C.pet, background: "#cfe3e8", borderRadius: 8, textAlign: "center", lineHeight: "3rem", height: "3.2rem" }}>{s}</span>
            <span style={{ lineHeight: 1.38 }}><strong>{n}</strong><br /><Rico t={f} /></span>
          </div>
        ))}
      </div>
    </figure>
  );
}

/* ------------------------------------------------ -am x -ão */
function Silabas({ x, s, forte, cor }: { x: number; s: [string, number][]; forte: number; cor: string }) {
  let px = x;
  return (
    <g>
      {s.map(([t, w], i) => {
        const h = i === forte ? 54 : 30, el = (
          <g key={i}>
            <rect x={px} y={70 - h} width={w} height={h} rx={5} fill={i === forte ? cor : C.cinza} />
            <text x={px + w / 2} y={62} textAnchor="middle" fontSize={17} fontWeight={700} fill={i === forte ? "#fff" : C.t2} className="sv">{t}</text>
          </g>
        );
        px += w + 4;
        return el;
      })}
    </g>
  );
}
export function FigAoAm() {
  return (
    <figure className="fig">
      <div className="fig-par">
        <Painel tit="-am: força na penúltima" leg="Já aconteceu: “Eles viajaram ontem”.">
          <svg viewBox="0 0 330 112" role="img" aria-label="viajaram, sílaba forte ja, passado">
            <Silabas x={62} s={[["vi", 38], ["a", 30], ["ja", 46], ["ram", 56]]} forte={2} cor={C.v} />
            <path d="M20 94h290" stroke={C.pet} strokeWidth="2.6" strokeLinecap="round" /><path d="M30 86l-10 8 10 8" fill="none" stroke={C.pet} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx={90} cy={94} r={7} fill={C.v} /><path d="M165 86v16" stroke={C.pet} strokeWidth="2.6" /><Txt x={186} y={86} t="hoje" fs={14} />
          </svg>
        </Painel>
        <Painel tit="-ão: força na última" leg="Ainda vai acontecer: “Eles viajarão amanhã”.">
          <svg viewBox="0 0 330 112" role="img" aria-label="viajarão, sílaba forte rão, futuro">
            <Silabas x={62} s={[["vi", 38], ["a", 30], ["ja", 46], ["rão", 56]]} forte={3} cor={C.v} />
            <path d="M20 94h290" stroke={C.pet} strokeWidth="2.6" strokeLinecap="round" /><path d="M300 86l10 8-10 8" fill="none" stroke={C.pet} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx={246} cy={94} r={7} fill={C.v} /><path d="M165 86v16" stroke={C.pet} strokeWidth="2.6" /><Txt x={144} y={86} t="hoje" fs={14} />
          </svg>
        </Painel>
      </div>
    </figure>
  );
}

/* ------------------------------------------------ anáfora, catáfora, exófora */
export function FigReferencia() {
  return (
    <figure className="fig">
      <div className="fig-par tres">
        <Painel tit="Anáfora: aponta para trás" leg="Retoma algo já dito.">
          <svg viewBox="0 0 270 98" role="img" aria-label="Vi o livro. Ele sumiu. Ele aponta para o livro">
            <Txt x={2} y={74} t="Vi" fs={17} ss={false} c={C.tinta} anc="start" /><Bloco x={26} y={52} w={80} h={32} t="o livro" f={C.cinza} c={C.tinta} fs={16.5} /><Txt x={110} y={74} t="." fs={17} ss={false} anc="start" />
            <Bloco x={124} y={52} w={48} h={32} t="Ele" f={C.pf} c={C.p} fs={16.5} /><Txt x={180} y={74} t="sumiu." fs={17} ss={false} c={C.tinta} anc="start" />
            <ArcoS x1={148} x2={66} y={46} h={36} c={C.p} />
          </svg>
        </Painel>
        <Painel tit="Catáfora: aponta para a frente" leg="Antecipa algo que será dito.">
          <svg viewBox="0 0 270 98" role="img" aria-label="Só quero isto: sossego. Isto aponta para sossego">
            <Txt x={2} y={74} t="Só quero" fs={17} ss={false} c={C.tinta} anc="start" /><Bloco x={76} y={52} w={48} h={32} t="isto" f={C.pf} c={C.p} fs={16.5} /><Txt x={128} y={74} t=":" fs={18} ss={false} anc="start" />
            <Bloco x={142} y={52} w={84} h={32} t="sossego" f={C.cinza} c={C.tinta} fs={16.5} />
            <ArcoS x1={100} x2={184} y={46} h={36} c={C.p} />
          </svg>
        </Painel>
        <Painel tit="Exófora: aponta para fora" leg="Depende da situação, e não do texto.">
          <svg viewBox="0 0 270 98" role="img" aria-label="Esta sala está fria. Esta aponta para o ambiente">
            <rect x={2} y={44} width={196} height={48} rx={8} fill="none" stroke={C.linha} strokeWidth="2.2" />
            <Bloco x={10} y={52} w={46} h={32} t="Esta" f={C.pf} c={C.p} fs={16.5} /><Txt x={62} y={74} t="sala está fria." fs={17} ss={false} c={C.tinta} anc="start" />
            <path d="M33 46C40 4 180 2 224 34" fill="none" stroke={C.p} strokeWidth="2.4" strokeLinecap="round" /><path d="M213 31l12 4-5-12" fill="none" stroke={C.p} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M222 92V54h36v38z" fill={C.cinza} stroke={C.t3} strokeWidth="2" /><circle cx={250} cy={74} r={2.6} fill={C.t3} />
          </svg>
        </Painel>
      </div>
    </figure>
  );
}

/* ------------------------------------------------ incidência nas provas */
export function FigIncidencia() {
  const d: [string, number, boolean][] = [
    ["Interpretação", 59, false], ["Vocabulário e sentido", 28, true], ["Coesão e relações entre ideias", 23, true], ["Classes de palavras", 19, true], ["Concordância", 13, true],
    ["Colocação pronominal", 10, true], ["Pontuação", 9, true], ["Crase", 9, true], ["Regência", 7, true], ["Mistas", 7, false],
  ];
  return (
    <figure className="fig">
      <div className="painel" style={{ display: "grid", gap: "0.55rem" }}>
        {d.map(([n, v, aqui]) => (
          <div key={n} style={{ display: "grid", gridTemplateColumns: "minmax(8.5rem, 15rem) 1fr", gap: "0.9rem", alignItems: "center", lineHeight: 1.25 }}>
            <span style={{ fontWeight: aqui ? 720 : 440, color: aqui ? C.pet : C.t2 }}>{n}</span>
            <span style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
              <span style={{ width: `${(v / 59) * 86}%`, height: "1.15rem", background: aqui ? C.pet : "#bccdd3", borderRadius: 3 }} />
              <span style={{ fontWeight: 720, color: aqui ? C.pet : C.t2 }}>{v}</span>
            </span>
          </div>
        ))}
      </div>
      <figcaption>Questões de português em oito provas de Escrevente do TJ-SP, de 2017 a 2025 (184 no total). Em escuro, o que este caderno cobre, no todo ou em parte. Contagem do site Concurseiro RPG.</figcaption>
    </figure>
  );
}
