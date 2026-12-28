import { useEffect, useId, useMemo, useRef, useState } from "react";
import { buscar, capitulos, topicos } from "../dados";
import { Fechar, Impressora, Lista, Livro, Lua, Lupa, Sol } from "../figuras/Marcas";
import { cn } from "../utils/cn";

const ANTES = [
  { id: "como-ler", t: "Como ler" },
  { id: "edital", t: "Edital" },
];
const DEPOIS = [
  { id: "decisoes", t: "O que mais confunde" },
  { id: "correcoes", t: "Todas as correções" },
  { id: "fontes", t: "Fontes e limites" },
];

const SECOES = [...ANTES, ...capitulos.map((c) => ({ id: c.id, t: c.curto })), ...DEPOIS];

const numerados = new Map(topicos.map((t) => [t.id, t]));

function LinkTopico({ id, ativo, aoIr }: { id: string; ativo: boolean; aoIr?: () => void }) {
  const t = numerados.get(id)!;
  return (
    <li>
      <a
        href={`#${id}`}
        onClick={aoIr}
        aria-current={ativo ? "location" : undefined}
        className={cn(
          "grid grid-cols-[2.25rem_minmax(0,1fr)] rounded-sm py-[0.3125rem] pr-2 text-[0.9375rem] leading-snug text-moldura-suave hover:text-moldura-tinta",
          ativo && "bg-gat font-semibold text-gat-tinta hover:text-gat-tinta",
        )}
      >
        <span className="pl-2 tabular-nums">{t.n_}</span>
        <span>{t.t}</span>
      </a>
    </li>
  );
}

export type Controles = {
  noite: boolean;
  trocarTema: () => void;
  originais: boolean;
  trocarOriginais: () => void;
};

function Conteudo({ ativo, aoIr, c }: { ativo: string | null; aoIr?: () => void; c: Controles }) {
  const [q, setQ] = useState("");
  const campo = useId();
  const caixa = useRef<HTMLElement>(null);
  const achados = useMemo(() => buscar(q), [q]);
  const buscando = q.trim() !== "";
  // "ativo" pode ser um tópico ou o título de um capítulo ou seção.
  const secao = ativo ? (numerados.get(ativo)?.cap.id ?? ativo) : null;

  // Mantém o tópico atual visível na lista sem mexer na rolagem da página.
  useEffect(() => {
    const nav = caixa.current;
    const el = nav?.querySelector<HTMLElement>('[aria-current="location"]');
    if (!nav || !el) return;
    const n = nav.getBoundingClientRect();
    const e = el.getBoundingClientRect();
    if (e.top < n.top + 40 || e.bottom > n.bottom - 40) nav.scrollTop += e.top - n.top - n.height / 3;
  }, [ativo]);

  const botao =
    "flex w-full items-center gap-2.5 rounded-sm px-2 py-1.5 text-left text-[0.9375rem] text-moldura-suave hover:bg-moldura2 hover:text-moldura-tinta";

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="px-4 pb-3">
        <label htmlFor={campo} className="mb-1.5 block text-[0.9375rem] font-semibold text-moldura-tinta">
          Buscar no caderno
        </label>
        <div className="relative">
          <Lupa className="pointer-events-none absolute left-2.5 top-1/2 size-[1.125rem] -translate-y-1/2 text-moldura-suave" />
          <input
            id={campo}
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && achados[0]) {
                location.hash = achados[0];
                aoIr?.();
              }
            }}
            placeholder="casa, porém, lhe…"
            className="w-full rounded-sm border border-moldura-suave/40 bg-moldura2 py-2 pl-9 pr-2 text-base text-moldura-tinta placeholder:text-moldura-suave"
          />
        </div>
      </div>

      <nav ref={caixa} aria-label="Índice" className="rolagem min-h-0 flex-1 overflow-y-auto overscroll-contain px-2 pb-4">
        {buscando ? (
          <div aria-live="polite">
            <p className="px-2 pb-2 text-[0.9375rem] text-moldura-tinta">
              {achados.length === 0
                ? `Nada com “${q.trim()}”. Tente uma palavra de exemplo, como cartógrafo.`
                : `${achados.length} ${achados.length === 1 ? "tópico" : "tópicos"} com “${q.trim()}”`}
            </p>
            <ul>
              {achados.map((id) => (
                <LinkTopico key={id} id={id} ativo={id === ativo} aoIr={aoIr} />
              ))}
            </ul>
          </div>
        ) : (
          <ul className="space-y-0.5">
            {SECOES.map((x) => {
              const cap = capitulos.find((k) => k.id === x.id);
              const aqui = secao === x.id;
              const aberto = cap && aqui;
              return (
                <li key={x.id}>
                  <a
                    href={`#${x.id}`}
                    onClick={aoIr}
                    aria-current={ativo === x.id ? "location" : undefined}
                    className={cn(
                      "block rounded-sm px-2 py-1.5 font-semibold leading-snug text-moldura-tinta hover:bg-moldura2",
                      aqui && "text-gat",
                    )}
                  >
                    {x.t}
                  </a>
                  {aberto && (
                    <ul className="mb-2">
                      {cap.grupos.flatMap((g) => g.topicos).map((t) => (
                        <LinkTopico key={t.id} id={t.id} ativo={t.id === ativo} aoIr={aoIr} />
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </nav>

      <div className="border-t border-moldura2 px-2 py-2.5">
        <button type="button" className={botao} onClick={c.trocarOriginais}>
          <Livro className="size-5" />
          {c.originais ? "Esconder o texto antigo" : "Mostrar o texto antigo"}
        </button>
        <button type="button" className={botao} onClick={c.trocarTema}>
          {c.noite ? <Sol className="size-5" /> : <Lua className="size-5" />}
          {c.noite ? "Usar as cores do dia" : "Usar as cores da noite"}
        </button>
        <button type="button" className={botao} onClick={() => window.print()}>
          <Impressora className="size-5" />
          Imprimir ou salvar em PDF
        </button>
      </div>
    </div>
  );
}

export function Indice({ ativo, c }: { ativo: string | null; c: Controles }) {
  const dialogo = useRef<HTMLDialogElement>(null);
  const [aberto, setAberto] = useState(false);
  const atual = ativo ? numerados.get(ativo) : null;
  const nomeAtual = atual ? `§ ${atual.n_} ${atual.t}` : (SECOES.find((x) => x.id === ativo)?.t ?? "Caderno de erro");

  useEffect(() => {
    const d = dialogo.current;
    if (!d) return;
    if (aberto && !d.open) d.showModal();
    if (!aberto && d.open) d.close();
  }, [aberto]);

  return (
    <>
      <aside className="so-tela sticky top-0 hidden h-dvh bg-moldura pt-6 lg:block">
        <Conteudo ativo={ativo} c={c} />
      </aside>

      <div className="so-tela sticky top-0 z-20 flex items-center gap-3 bg-moldura px-3 py-2 text-moldura-tinta lg:hidden">
        <button
          type="button"
          onClick={() => setAberto(true)}
          className="flex shrink-0 items-center gap-2 rounded-sm bg-moldura2 px-3 py-2 font-semibold"
        >
          <Lista className="size-5" />
          Índice
        </button>
        <span className="truncate text-[0.9375rem] text-moldura-suave">{nomeAtual}</span>
      </div>

      <dialog
        ref={dialogo}
        aria-label="Índice do caderno"
        onClose={() => setAberto(false)}
        onClick={(e) => e.target === dialogo.current && setAberto(false)}
        className="so-tela m-0 h-dvh max-h-none w-[min(22rem,88vw)] max-w-none bg-moldura p-0 text-moldura-tinta"
      >
        <div className="flex h-full flex-col">
          <div className="flex justify-end px-3 pb-1 pt-3">
            <button type="button" onClick={() => setAberto(false)} className="flex items-center gap-1.5 rounded-sm px-2 py-1.5 font-semibold">
              <Fechar className="size-5" />
              Fechar
            </button>
          </div>
          <div className="min-h-0 flex-1">{aberto && <Conteudo ativo={ativo} aoIr={() => setAberto(false)} c={c} />}</div>
        </div>
      </dialog>
    </>
  );
}
