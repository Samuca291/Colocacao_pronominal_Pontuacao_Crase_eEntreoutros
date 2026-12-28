import type { ArcoFila, ItemFila } from "../dados/tipos";
import { Ancoragem, Gatilho, Linhas, Palavra, Peca, Selo, Tela, W, medir, quebrar } from "./base";

const VAO = 8;
const ROTULO = 16;

type Linha = { itens: ItemFila[]; arcos?: ArcoFila[]; titulo?: string };

function larguraBloco(i: ItemFila, tam: number) {
  const texto = i.t ? medir(i.t, tam) : 0;
  switch (i.f) {
    case "g":
      return texto + 30;
    case "p":
      return Math.max(texto + 24, tam * 1.5);
    case "a":
      return texto + 22;
    case "v":
      return tam * 1.05;
    case "s":
      return Math.max(38, texto + 24);
    default:
      return texto + 2;
  }
}

function dispor({ itens, arcos = [], titulo }: Linha, tamMax: number) {
  let tam = tamMax;
  let blocos: number[] = [];
  let celulas: number[] = [];
  let total = 0;
  for (; tam >= 13; tam -= 1) {
    blocos = itens.map((i) => larguraBloco(i, tam));
    celulas = itens.map((i, k) => {
      if (!i.r) return blocos[k];
      const inteiro = medir(i.r, ROTULO, "sans");
      const maiorPalavra = Math.max(...i.r.split(" ").map((p) => medir(p, ROTULO, "sans")));
      // Reserva espaço para o rótulo caber em duas linhas, no máximo.
      return Math.max(blocos[k], maiorPalavra + 2, Math.min(inteiro, inteiro * 0.62) + 2);
    });
    total = celulas.reduce((a, b) => a + b, 0) + VAO * (itens.length - 1);
    if (total <= W - 12) break;
  }
  let x = (W - total) / 2;
  const caixas = itens.map((_, k) => {
    const cx = x + celulas[k] / 2;
    x += celulas[k] + VAO;
    return { cx, x: cx - blocos[k] / 2, w: blocos[k], cel: celulas[k] };
  });
  const hb = tam * 1.62;
  const maisAlto = Math.max(1, ...itens.map((i) => i.alto ?? 1));
  const altura = (a: ArcoFila) => Math.min(52, 15 + Math.abs(caixas[a.de].cx - caixas[a.para].cx) * 0.2);
  const arcoMax = arcos.length ? Math.max(...arcos.map((a) => altura(a) + (a.t ? 22 : 4))) : 0;
  const selo = itens.some((i) => i.e) ? 14 : 2;
  const cabeca = titulo ? 26 : 0;
  const topo = cabeca + Math.max(arcoMax + 8, selo) + (maisAlto - 1) * hb;
  const rotulos = itens.map((i, k) => (i.r ? quebrar(i.r, ROTULO, caixas[k].cel + VAO - 2) : []));
  const nLinhas = Math.max(0, ...rotulos.map((r) => r.length));
  const h = topo + hb + (nLinhas ? 9 + nLinhas * 18 : 6);
  return { tam, caixas, hb, topo, rotulos, h, altura, cabeca };
}

function Desenho({ linha, tamMax }: { linha: Linha; tamMax: number }) {
  const { itens, arcos = [], titulo } = linha;
  const d = dispor(linha, tamMax);
  const cy = d.topo + d.hb / 2;
  const cores = { g: "var(--gat)", p: "var(--peca)", a: "var(--anc)" };
  return (
    <g>
      {titulo && <Linhas x={6} y={15} linhas={[titulo]} ancora="start" cor="var(--tinta)" forte />}
      {arcos.map((a, k) => {
        const sentido = Math.sign(d.caixas[a.para].cx - d.caixas[a.de].cx) || 1;
        const x1 = d.caixas[a.de].cx + sentido * 3;
        const x2 = d.caixas[a.para].cx - sentido * 3;
        const y = d.topo - 5;
        const h = d.altura(a);
        const cor = cores[a.c ?? "g"];
        return (
          <g key={k} fill="none" stroke={cor} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
            <path d={`M${x1} ${y}C${x1} ${y - h * 1.32} ${x2} ${y - h * 1.32} ${x2} ${y}`} />
            <path d={`M${x2 - 5.5} ${y - 7}L${x2} ${y}L${x2 + 5.5} ${y - 7}`} />
            {a.dupla && <path d={`M${x1 - 5.5} ${y - 7}L${x1} ${y}L${x1 + 5.5} ${y - 7}`} />}
            {a.t && (
              <text
                x={(x1 + x2) / 2}
                y={y - h - 7}
                fontSize={ROTULO}
                textAnchor="middle"
                fill="var(--tinta)"
                stroke="none"
                className="fig-sans"
              >
                {a.t}
              </text>
            )}
          </g>
        );
      })}
      {itens.map((i, k) => {
        const c = d.caixas[k];
        const h = d.hb * (i.alto ?? 1);
        const cyi = d.topo + d.hb - h / 2;
        return (
          <g key={k}>
            {i.f === "g" && <Gatilho x={c.x} cy={cy} w={c.w} h={d.hb} t={i.t ?? ""} tam={d.tam} dir={i.dir} />}
            {i.f === "p" && <Peca x={c.x} cy={cyi} w={c.w} h={h} t={i.t ?? ""} tam={d.tam} estado={i.e} />}
            {i.f === "a" && <Ancoragem x={c.x} cy={cy} w={c.w} h={d.hb} t={i.t ?? ""} tam={d.tam} />}
            {i.f === "n" && (
              <Palavra x={c.cx} y={cy} tam={d.tam}>
                {i.t}
              </Palavra>
            )}
            {i.f === "s" && (
              <g>
                <rect
                  x={c.x}
                  y={cy - d.hb / 2 + 2}
                  width={c.w}
                  height={d.hb - 4}
                  rx={d.hb / 2 - 2}
                  fill="none"
                  stroke={i.e === "nao" ? "var(--errado)" : "var(--tinta2)"}
                  strokeWidth={1.75}
                  strokeDasharray="4 4"
                />
                {i.e === "nao" && (
                  <g transform={`translate(${c.cx - 9} ${cy - 9}) scale(.75)`} fill="none" stroke="var(--errado)" strokeWidth={3} strokeLinecap="round">
                    <path d="M5 5 19 19M19 5 5 19" />
                  </g>
                )}
              </g>
            )}
            {i.f === "v" && (
              <g>
                <rect
                  x={c.x}
                  y={cy - d.hb / 2}
                  width={c.w}
                  height={d.hb}
                  rx={c.w / 2}
                  fill={i.e === "nao" || i.e === "pode" ? "var(--folha)" : "var(--peca)"}
                  stroke={i.e === "nao" ? "var(--errado)" : "var(--peca)"}
                  strokeWidth={2}
                  strokeDasharray={i.e ? "5 4" : undefined}
                />
                <text
                  x={c.cx}
                  y={cy + d.tam * 0.24}
                  fontSize={d.tam * 1.7}
                  textAnchor="middle"
                  className="fig-serifa"
                  fill={i.e === "nao" ? "var(--errado)" : i.e === "pode" ? "var(--peca)" : "var(--peca-tinta)"}
                >
                  ,
                </text>
              </g>
            )}
            {i.e && i.f !== "s" && (
              <Selo x={i.f === "v" ? c.cx : c.x + c.w - 2} y={cyi - h / 2 - (i.f === "v" ? 4 : 0)} tipo={i.e === "nao" ? "errado" : "certo"} r={9} />
            )}
            {d.rotulos[k].length > 0 && <Linhas x={c.cx} y={d.topo + d.hb + 21} linhas={d.rotulos[k]} passo={18} />}
          </g>
        );
      })}
    </g>
  );
}

/** Uma ou mais frases desenhadas como fila de peças. O arco mostra quem age sobre quem. */
export function Fila({ linhas, rotulo }: { linhas: Linha[]; rotulo: string }) {
  const tamMax = 27;
  const alturas = linhas.map((l) => dispor(l, tamMax).h);
  const VAO_LINHA = 18;
  let y = 2;
  const pos = alturas.map((h) => {
    const atual = y;
    y += h + VAO_LINHA;
    return atual;
  });
  return (
    <Tela h={y - VAO_LINHA + 4} rotulo={rotulo}>
      {linhas.map((l, k) => (
        <g key={k} transform={`translate(0 ${pos[k]})`}>
          <Desenho linha={l} tamMax={tamMax} />
        </g>
      ))}
    </Tela>
  );
}
