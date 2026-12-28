import type { CapituloT } from "./nucleo";
import { grupoBase, grupoProibe, grupoProclise } from "./cap1a";
import { grupoMeso, grupoEnclise, grupoFacultativo, grupoLocucao, grupoSe } from "./cap1b";

export const cap1: CapituloT = {
  id: "colocacao-pronominal",
  titulo: "Colocação pronominal",
  intro:
    "É o estudo do lugar do pronome oblíquo átono em relação ao verbo. Serve para justificar por que escrevo “não me disseram” e “disseram-me”, e não o contrário. O caminho é achar o pronome, achar o verbo dele e ver o que existe antes.",
  grupos: [grupoBase, grupoProibe, grupoProclise, grupoMeso, grupoEnclise, grupoFacultativo, grupoLocucao, grupoSe],
};
