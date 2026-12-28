import type { SVGProps } from "react";
import { TRACO_CERTO, TRACO_ERRADO } from "./base";

type P = SVGProps<SVGSVGElement>;

const cheio = { viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": true } as const;
const linha = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

/* ── As duas marcas que existiam no documento, redesenhadas ── */
export const Certo = (p: P) => (
  <svg {...cheio} {...p}>
    <path d={TRACO_CERTO} />
  </svg>
);
export const Errado = (p: P) => (
  <svg {...cheio} {...p}>
    <path d={TRACO_ERRADO} />
  </svg>
);

/* ── Como estavam no .docx: image2.svg e a forma "Sinal de Multiplicação 1" ── */
export const CertoAntigo = (p: P) => (
  <svg viewBox="0 0 96 96" aria-hidden {...p}>
    <path d="M86.1 15.8 34.9 64.2 10.3 39 1.8 47.1 34.5 80.7 43.1 72.7 94.2 24.2Z" fill="#00B050" />
  </svg>
);
export const ErradoAntigo = (p: P) => (
  <svg viewBox="0 0 276.4 308.3" aria-hidden {...p}>
    <path
      d="M42.2 95.8 90.6 52.4 138.2 105.5 185.8 52.4 234.3 95.8 181.9 154.2 234.3 212.6 185.8 256 138.2 202.9 90.6 256 42.2 212.6 94.6 154.2Z"
      fill="#FF0000"
      stroke="#fff"
      strokeWidth="6"
    />
  </svg>
);

/* ── Marcas novas, na mesma família ── */
export const Duas = (p: P) => (
  <svg {...cheio} {...p}>
    <path transform="translate(-1.2 4) scale(.68)" d={TRACO_CERTO} />
    <path transform="translate(7.6 4) scale(.68)" d={TRACO_CERTO} />
  </svg>
);
export const Divergem = (p: P) => (
  <svg {...linha} {...p}>
    <path d="M12 21v-7c0-4-6-4-6-9M12 14c0-4 6-4 6-9" />
    <path d="M3.2 7.6 6 4.6l2.8 3M15.2 7.6 18 4.6l2.8 3" />
  </svg>
);
export const Faltava = (p: P) => (
  <svg {...linha} {...p}>
    <path d="M4.5 19.5 12 8.5l7.5 11" />
    <path d="M12 3.6v.1" strokeWidth={3} />
  </svg>
);
export const Contradicao = (p: P) => (
  <svg {...linha} {...p}>
    <path d="M2.5 12h6.5M6.2 8.6 9.6 12l-3.4 3.4M21.5 12H15M17.8 8.6 14.4 12l3.4 3.4" />
    <path d="M12 5v14" strokeWidth={1.5} />
  </svg>
);
export const TrocaExemplo = (p: P) => (
  <svg {...linha} {...p}>
    <path d="M4 8.5h14M14.6 5 18.2 8.5 14.6 12M20 15.5H6M9.4 12 5.8 15.5 9.4 19" />
  </svg>
);
export const Pena = (p: P) => (
  <svg {...linha} {...p}>
    <path d="M4.5 19.5 5.6 15 16.4 4.2a1.7 1.7 0 0 1 2.4 0l1 1a1.7 1.7 0 0 1 0 2.4L9 18.4Z" />
    <path d="m14.4 6.2 3.4 3.4" />
  </svg>
);
/** Cartão-resposta com uma bolha preenchida. */
export const Cartao = (p: P) => (
  <svg viewBox="0 0 34 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden {...p}>
    <ellipse cx="6" cy="12" rx="4.4" ry="6.4" />
    <ellipse cx="17" cy="12" rx="4.4" ry="6.4" fill="currentColor" />
    <ellipse cx="28" cy="12" rx="4.4" ry="6.4" />
  </svg>
);

/* ── Interface ── */
export const Seta = (p: P) => (
  <svg {...linha} {...p}>
    <path d="m9 5 7 7-7 7" />
  </svg>
);
/** Seta de "vira", usada dentro do texto. */
export const Vai = (p: P) => (
  <svg {...linha} viewBox="0 0 28 24" {...p}>
    <path d="M3 12.5h21M17.6 6.6l6.4 5.9-6.4 5.9" />
  </svg>
);
export const Vira = (p: P) => (
  <svg {...linha} {...p}>
    <path d="M6 4v8a4 4 0 0 0 4 4h9" />
    <path d="M15.4 12.4 19 16l-3.6 3.6" />
  </svg>
);
export const Lupa = (p: P) => (
  <svg {...linha} {...p}>
    <circle cx="10.5" cy="10.5" r="6.5" />
    <path d="m15.4 15.4 5.1 5.1" />
  </svg>
);
export const Impressora = (p: P) => (
  <svg {...linha} {...p}>
    <path d="M7 8.5V3.5h10v5M7 17.5H4.5a1.5 1.5 0 0 1-1.5-1.5v-6a1.5 1.5 0 0 1 1.5-1.5h15A1.5 1.5 0 0 1 21 10v6a1.5 1.5 0 0 1-1.5 1.5H17" />
    <path d="M7 14h10v6.5H7z" />
  </svg>
);
export const Lua = (p: P) => (
  <svg {...linha} {...p}>
    <path d="M20 14.2A8.3 8.3 0 0 1 9.8 4a8.3 8.3 0 1 0 10.2 10.2Z" />
  </svg>
);
export const Sol = (p: P) => (
  <svg {...linha} {...p}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2.8v2M12 19.2v2M2.8 12h2M19.2 12h2M5.5 5.5l1.4 1.4M17.1 17.1l1.4 1.4M5.5 18.5l1.4-1.4M17.1 6.9l1.4-1.4" />
  </svg>
);
export const Lista = (p: P) => (
  <svg {...linha} {...p}>
    <path d="M4 6.5h16M4 12h16M4 17.5h10" />
  </svg>
);
export const Fechar = (p: P) => (
  <svg {...linha} {...p}>
    <path d="m6 6 12 12M18 6 6 18" />
  </svg>
);
export const Livro = (p: P) => (
  <svg {...linha} {...p}>
    <path d="M12 6.2C9.6 4.6 6.6 4 3 4.2V18c3.6-.2 6.6.4 9 2 2.4-1.6 5.4-2.2 9-2V4.2C17.4 4 14.4 4.6 12 6.2Z" />
    <path d="M12 6.2V20" />
  </svg>
);
