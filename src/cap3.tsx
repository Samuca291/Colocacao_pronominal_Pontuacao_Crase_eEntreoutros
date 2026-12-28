import type { CapituloT } from "./nucleo";
import { grupoConceito, grupoObrigatoria } from "./cap3a";
import { grupoProibida, grupoEspeciais, grupoFacultativa, grupoSentido } from "./cap3b";

export const cap3: CapituloT = {
  id: "crase",
  titulo: "Crase",
  intro:
    "Crase não é o nome do acento. É a fusão de dois “a”. O acento grave é só a marca que ficou. Se eu souber achar as duas peças, não preciso decorar listas de “pode” e “não pode”: cada proibição vira a pergunta “qual peça está faltando?”.",
  grupos: [grupoConceito, grupoObrigatoria, grupoProibida, grupoEspeciais, grupoFacultativa, grupoSentido],
};
