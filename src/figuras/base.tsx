import type { ReactNode } from "react";
import { SEM_SERIFA, SEM_SERIFA_FORTE, SERIFA } from "./metricas";

/** Todas as figuras são desenhadas nesta largura e escaladas pelo CSS. */
export const W = 480;

type Fonte = "serifa" | "sans" | "forte";
const TABELAS: Record<Fonte, Record<string, number>> = {
  serifa: SERIFA,
  sans: SEM_SERIFA,
  forte: SEM_SERIFA_FORTE,
};

export function medir(texto: string, tam: number, fonte: Fonte = "serifa") {
  const tab = TABELAS[fonte];
  let soma = 0;
  for (const c of texto) soma += tab[c] ?? 560;
  return (soma * tam) / 1000;
}

export function quebrar(texto: string, tam: number, largura: number, fonte: Fonte = "sans") {
  const linhas: string[] = [];
  let atual = "";
  for (const palavra of texto.split(" ")) {
    const teste = atual ? `${atual} ${palavra}` : palavra;
    if (atual && medir(teste, tam, fonte) > largura) {
      linhas.push(atual);
      atual = palavra;
    } else {
      atual = teste;
    }
  }
  if (atual) linhas.push(atual);
  return linhas;
}

export function Tela({ h, rotulo, children }: { h: number; rotulo: string; children: ReactNode }) {
  return (
    <svg
      viewBox={`0 0 ${W} ${Math.ceil(h)}`}
      role="img"
      aria-label={rotulo}
      className="mx-auto block h-auto w-full max-w-[30rem]"
    >
      {children}
    </svg>
  );
}

type Ancora = "start" | "middle" | "end";

export function Palavra({
  x,
  y,
  tam,
  cor = "var(--tinta)",
  ancora = "middle",
  children,
}: {
  x: number;
  y: number;
  tam: number;
  cor?: string;
  ancora?: Ancora;
  children: ReactNode;
}) {
  return (
    <text x={x} y={y + tam * 0.33} fontSize={tam} textAnchor={ancora} fill={cor} className="fig-serifa">
      {children}
    </text>
  );
}

export function Linhas({
  x,
  y,
  linhas,
  tam = 16,
  passo = 19,
  cor = "var(--tinta2)",
  ancora = "middle",
  forte = false,
}: {
  x: number;
  y: number;
  linhas: string[];
  tam?: number;
  passo?: number;
  cor?: string;
  ancora?: Ancora;
  forte?: boolean;
}) {
  return (
    <text x={x} y={y} fontSize={tam} textAnchor={ancora} fill={cor} className={forte ? "fig-forte" : "fig-sans"}>
      {linhas.map((l, i) => (
        <tspan key={i} x={x} dy={i === 0 ? 0 : passo}>
          {l}
        </tspan>
      ))}
    </text>
  );
}

/** Etiqueta com ponta: a forma do gatilho. A ponta mostra para quem ele age. */
export function etiqueta(x: number, y: number, w: number, h: number, dir: "d" | "e" = "d") {
  const p = 9;
  const r = 4;
  return dir === "d"
    ? `M${x + r} ${y}H${x + w - p}L${x + w} ${y + h / 2}L${x + w - p} ${y + h}H${x + r}Q${x} ${y + h} ${x} ${y + h - r}V${y + r}Q${x} ${y} ${x + r} ${y}Z`
    : `M${x + w - r} ${y}H${x + p}L${x} ${y + h / 2}L${x + p} ${y + h}H${x + w - r}Q${x + w} ${y + h} ${x + w} ${y + h - r}V${y + r}Q${x + w} ${y} ${x + w - r} ${y}Z`;
}

export function Gatilho({
  x,
  cy,
  w,
  h,
  t,
  tam,
  dir = "d",
}: {
  x: number;
  cy: number;
  w: number;
  h: number;
  t: string;
  tam: number;
  dir?: "d" | "e";
}) {
  return (
    <g>
      <path d={etiqueta(x, cy - h / 2, w, h, dir)} fill="var(--gat)" />
      <Palavra x={x + w / 2 + (dir === "d" ? -3 : 3)} y={cy} tam={tam} cor="var(--gat-tinta)">
        {t}
      </Palavra>
    </g>
  );
}

export function Peca({
  x,
  cy,
  w,
  h,
  t,
  tam,
  estado,
}: {
  x: number;
  cy: number;
  w: number;
  h: number;
  t: string;
  tam: number;
  estado?: "pode" | "nao";
}) {
  const cor = estado === "nao" ? "var(--errado)" : "var(--peca)";
  return (
    <g>
      <rect
        x={x}
        y={cy - h / 2}
        width={w}
        height={h}
        rx={h / 2}
        fill={estado ? "var(--folha)" : "var(--peca)"}
        stroke={cor}
        strokeWidth={estado ? 2 : 0}
        strokeDasharray={estado === "nao" ? "5 4" : undefined}
      />
      <Palavra x={x + w / 2} y={cy} tam={tam} cor={estado ? cor : "var(--peca-tinta)"}>
        {t}
      </Palavra>
    </g>
  );
}

export function Ancoragem({ x, cy, w, h, t, tam }: { x: number; cy: number; w: number; h: number; t: string; tam: number }) {
  return (
    <g>
      <rect x={x} y={cy - h / 2} width={w} height={h} rx={3} fill="var(--folha)" stroke="var(--anc)" strokeWidth={1.75} />
      <path d={`M${x} ${cy + h / 2 - 1.5}H${x + w}`} stroke="var(--anc)" strokeWidth={4} />
      <Palavra x={x + w / 2} y={cy - 1} tam={tam}>
        {t}
      </Palavra>
    </g>
  );
}

/** Versões reduzidas das marcas de certo e errado para uso dentro das figuras. */
export function Selo({ x, y, tipo, r = 10 }: { x: number; y: number; tipo: "certo" | "errado"; r?: number }) {
  const e = (r * 1.36) / 24;
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="var(--folha)" stroke={tipo === "certo" ? "var(--certo)" : "var(--errado)"} strokeWidth={1.5} />
      <g transform={`translate(${x - 12 * e} ${y - 12 * e}) scale(${e})`} fill={tipo === "certo" ? "var(--certo)" : "var(--errado)"}>
        {tipo === "certo" ? <path d={TRACO_CERTO} /> : <path d={TRACO_ERRADO} />}
      </g>
    </g>
  );
}

/** Marca de certo redesenhada: um traço de caneta que engrossa no vértice e afina na saída. */
export const TRACO_CERTO =
  "M3.1 11.9C5.4 12.9 7.3 14.4 8.9 16.6 12 10.8 16 6.4 21.3 3.2L22.2 4.5C17.1 8.7 13.2 14 10.4 21H8.2C6.8 18 4.8 15.6 2.2 13.7Z";
/** Marca de errado redesenhada: dois traços cruzados com a mesma espessura óptica do certo. */
export const TRACO_ERRADO =
  "M3.5 5.7 5.6 3.6C8 5.6 10.2 7.7 12.3 9.9 14.4 7.6 16.6 5.5 18.9 3.5L20.7 5.2C18.4 7.3 16.2 9.6 14.1 11.9 16.4 14.4 18.6 16.9 20.7 19.4L19 21.1C16.6 18.9 14.3 16.6 12 14.3 9.8 16.8 7.7 19.2 5.6 21.1L3.5 19.3C5.6 17 7.8 14.6 10.1 12.3 7.8 10 5.6 7.8 3.5 5.7Z";
