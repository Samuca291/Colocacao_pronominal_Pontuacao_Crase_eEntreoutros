/**
 * Marcação usada nos textos:
 *   **forte**   _língua examinada (serifa)_   [[subentendido]]   ~~riscado~~
 *   {g:gatilho} {p:peça} {a:âncora}   {r:id-do-topico} → "§ n" com link
 */

export type Juizo = "certo" | "errado" | "duas";

export type ItemFila = {
  /** g gatilho, p peça, a âncora, s lugar vazio, n texto solto, v vírgula */
  f: "g" | "p" | "a" | "s" | "n" | "v";
  t?: string;
  /** rótulo embaixo */
  r?: string;
  /** estado: pode ficar aqui também / não pode ficar aqui */
  e?: "pode" | "nao";
  /** para onde a ponta do gatilho aponta */
  dir?: "d" | "e";
  /** multiplica a altura (sílaba tônica) */
  alto?: number;
};
export type ArcoFila = { de: number; para: number; dupla?: boolean; t?: string; c?: "g" | "p" | "a" };

export type Chave = { t: string; ok: boolean; a?: string; n: string };

export type Figura =
  | { tipo: "fila"; itens: ItemFila[]; arcos?: ArcoFila[] }
  | { tipo: "filas"; linhas: { itens: ItemFila[]; arcos?: ArcoFila[]; titulo?: string }[] }
  | { tipo: "soma"; pede: Chave; traz: Chave; r: string }
  | { tipo: "quadro" }
  | { tipo: "ponte"; linhas: { sentido: string; v: string; prep: string | null; c: string }[] }
  | { tipo: "encaixe"; principal: string; conj: string; sub: string; pergunta: string }
  | { tipo: "conjuntos" }
  | {
      tipo: "decisao";
      passos: { q: string; r: string; n: string }[];
      fim: { q: string; r: string; n: string };
    };

export type Bloco =
  | { k: "p"; x: string }
  | { k: "caso"; x: string }
  | { k: "regra"; x: string; passos?: string[] }
  | { k: "ex"; x: string; j?: Juizo; partes?: [string, string][]; fecho?: string }
  | { k: "troca"; t: string; de: string; para: string; x: string }
  | { k: "duvida"; q: string; x: string }
  | { k: "limite"; x: string }
  | { k: "prova"; p: string; x?: string; itens?: [Juizo, string, string][] }
  | { k: "lista"; itens: string[] }
  | { k: "tabela"; cab: string[]; lin: string[][] }
  | { k: "mnemo"; s: string; partes: [string, string][]; falha: string }
  | { k: "fig"; f: Figura; leg: string };

export type TipoNota = "erro" | "contradicao" | "faltava" | "exemplo" | "grafia";
export type Nota = { tipo: TipoNota; a: string; d: string; q?: string };

/** intervalo de parágrafos do .docx original, inclusive */
export type Intervalo = [number, number];

export type Topico = { id: string; t: string; o: Intervalo[]; b: Bloco[]; n?: Nota[] };
export type Grupo = { t?: string; sub?: string; o?: Intervalo[]; topicos: Topico[] };
export type Capitulo = {
  id: string;
  t: string;
  curto: string;
  pergunta: string;
  o?: Intervalo[];
  abre?: Bloco[];
  grupos: Grupo[];
};
