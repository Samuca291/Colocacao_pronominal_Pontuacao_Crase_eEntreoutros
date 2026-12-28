import { useEffect, useState } from "react";
import { Capitulo } from "./componentes/Capitulo";
import { Fim } from "./componentes/Fim";
import { Indice } from "./componentes/Indice";
import { Topo } from "./componentes/Topo";
import { capitulos } from "./dados";

const CHAVE = "caderno-tema";

function lerTema() {
  try {
    return localStorage.getItem(CHAVE) === "noite";
  } catch {
    return false;
  }
}

/** Tópico ou seção que está passando pelo alto da tela. */
function usePosicaoAtual() {
  const [id, setId] = useState<string | null>(null);
  useEffect(() => {
    const obs = new IntersectionObserver(
      (es) => {
        for (const e of es) if (e.isIntersecting) setId(e.target.id);
      },
      { rootMargin: "-8% 0px -80% 0px" },
    );
    document.querySelectorAll("[data-topico], h2[id]").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
  return id;
}

export default function App() {
  const ativo = usePosicaoAtual();
  const [noite, setNoite] = useState(lerTema);
  const [originais, setOriginais] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.tema = noite ? "noite" : "dia";
    try {
      localStorage.setItem(CHAVE, noite ? "noite" : "dia");
    } catch {
      /* sem armazenamento: a escolha vale só para esta visita */
    }
  }, [noite]);

  const trocarOriginais = () => {
    const abrir = !originais;
    document.querySelectorAll<HTMLDetailsElement>("details.original").forEach((d) => {
      d.open = abrir;
    });
    setOriginais(abrir);
  };

  return (
    <div className="lg:grid lg:grid-cols-[18.5rem_minmax(0,1fr)]">
      <Indice ativo={ativo} c={{ noite, trocarTema: () => setNoite((n) => !n), originais, trocarOriginais }} />
      <main className="min-w-0">
        <Topo />
        {capitulos.map((c) => (
          <Capitulo key={c.id} c={c} />
        ))}
        <Fim />
      </main>
    </div>
  );
}
