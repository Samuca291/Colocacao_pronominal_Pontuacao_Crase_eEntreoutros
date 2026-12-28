import { anotacoes, coesao } from "./anotacoes";
import { colocacao } from "./colocacao";
import { crase } from "./crase";
import { locucoes } from "./locucoes";
import { oracoes } from "./oracoes";
import original from "./original.json";
import { pontuacao } from "./pontuacao";
import { regencia } from "./regencia";
import type { Bloco, Capitulo, Intervalo, Nota, Topico } from "./tipos";

export const capitulos: Capitulo[] = [
  colocacao,
  locucoes,
  crase,
  regencia,
  oracoes,
  pontuacao,
  anotacoes,
  coesao,
];

export type TopicoNumerado = Topico & { n_: number; cap: Capitulo };

export const topicos: TopicoNumerado[] = [];
for (const cap of capitulos)
  for (const g of cap.grupos) for (const t of g.topicos) topicos.push({ ...t, n_: topicos.length + 1, cap });

const porId = new Map(topicos.map((t) => [t.id, t]));
export const numeroDe = (id: string) => porId.get(id)?.n_;

const ORIGINAL = original as Record<string, string>;

/** Linhas do caderno, literais, na ordem do .docx. */
export function linhasOriginais(intervalos: Intervalo[]) {
  return intervalos.map(([a, b]) => {
    const linhas: { n: number; x: string }[] = [];
    for (let i = a; i <= b; i++) if (ORIGINAL[i]) linhas.push({ n: i, x: ORIGINAL[i] });
    return linhas;
  });
}

const semMarca = (x: string) =>
  x
    .replace(/\{r:[^}]+\}/g, "")
    .replace(/\{[gpa]:([^}]*)\}/g, "$1")
    .replace(/\*\*|~~|\[\[|\]\]|_/g, "");

const normalizar = (x: string) =>
  x
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

function textoDoBloco(b: Bloco): string {
  switch (b.k) {
    case "p":
    case "caso":
    case "limite":
      return b.x;
    case "regra":
      return [b.x, ...(b.passos ?? [])].join(" ");
    case "ex":
      return [b.x, ...(b.partes ?? []).flat(), b.fecho ?? ""].join(" ");
    case "troca":
      return [b.t, b.de, b.para, b.x].join(" ");
    case "duvida":
      return `${b.q} ${b.x}`;
    case "prova":
      return [b.p, b.x ?? "", ...(b.itens ?? []).flat()].join(" ");
    case "lista":
      return b.itens.join(" ");
    case "tabela":
      return [...b.cab, ...b.lin.flat()].join(" ");
    case "mnemo":
      return [b.s, ...b.partes.flat(), b.falha].join(" ");
    case "fig":
      return b.leg;
  }
}

const textoDaNota = (n: Nota) => [n.a, n.d, n.q ?? ""].join(" ");

const indice = topicos.map((t) => ({
  id: t.id,
  titulo: normalizar(t.t),
  corpo: normalizar(
    semMarca([t.t, ...t.b.map(textoDoBloco), ...(t.n ?? []).map(textoDaNota)].join(" ")) +
      " " +
      linhasOriginais(t.o)
        .flat()
        .map((l) => l.x)
        .join(" "),
  ),
}));

/** Todos os termos digitados precisam aparecer; título conta mais que corpo. */
export function buscar(consulta: string): string[] {
  const termos = normalizar(consulta).split(/\s+/).filter(Boolean);
  if (!termos.length) return [];
  return indice
    .filter((i) => termos.every((t) => i.corpo.includes(t)))
    .sort((a, b) => Number(termos.every((t) => b.titulo.includes(t))) - Number(termos.every((t) => a.titulo.includes(t))))
    .map((i) => i.id);
}

export const totalNotas = topicos.reduce((s, t) => s + (t.n?.length ?? 0), 0);
export const comNotas = topicos.filter((t) => t.n?.length).length;
export const graves = topicos.flatMap((t) =>
  (t.n ?? []).filter((n) => n.tipo === "erro" || n.tipo === "contradicao").map((n) => ({ ...n, id: t.id, n_: t.n_ })),
);
