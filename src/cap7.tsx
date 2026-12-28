import type { CapituloT } from "./nucleo";
import { FigAoAm, FigReferencia } from "./figuras3";

export const cap7: CapituloT = {
  id: "anotacoes",
  titulo: "Final em -ão ou -am, anáfora e catáfora",
  curto: "-ão/-am, anáfora e catáfora",
  intro:
    "São as anotações soltas do fim do caderno. As de vírgula já entraram na pontuação. Ficaram duas: uma de ortografia dos verbos e outra de coesão, que cai em toda prova.",
  grupos: [
    {
      id: "ao-am",
      titulo: "Final em -ão ou -am",
      casos: [
        {
          id: "ao-ou-am",
          titulo: "A sílaba forte decide entre “viajaram” e “viajarão”",
          curto: "Verbos em -ão e -am",
          oque:
            "Nos verbos, “-am” é sílaba fraca e “-ão” é sílaba forte. Por isso “viaja**ram**” já aconteceu e “viaja**rão**” ainda vai acontecer.",
          figura: <FigAoAm />,
          regra: [
            "**O “-am” não é só passado.** Também aparece no presente (“cantam”), no imperfeito (“cantavam”), no futuro do pretérito (“cantariam”) e no subjuntivo (“que comam”). O que nunca muda é a sílaba final fraca.",
            "**O “-ão” também não é só futuro.** “Estão, dão, vão, são” são presente. A força continua na última sílaba, e o contexto confirma o tempo.",
          ],
          corrige: [
            [
              "-am em paroxítonas ou quando quer dizer passado ou futuro",
              "-am em final átono (presente, passados, futuro do pretérito, subjuntivo); -ão no futuro do presente",
              "A frase original dizia que “-am” indicava futuro e, logo depois, que o futuro era “-ão”.",
            ],
            ["Comeram, olham, fazem", "Comeram, olham, cantavam", "“Fazem” termina em “-em”, então não servia como exemplo de “-am”."],
          ],
          ex: [
            {
              f: [
                ["sen", "Eles [viajaram|v|via-JA-ram] ontem."],
                ["sen", "Eles [viajarão|v|via-ja-RÃO] amanhã."],
              ],
              p: [["viajaram", "Pretérito perfeito. “Ontem” confirma."], ["viajarão", "Futuro do presente. “Amanhã” confirma."]],
            },
            {
              f: "As testemunhas [falam|v|FA-lam] baixo.",
              p: [["falam", "Presente do indicativo. Final fraco, “-am”."]],
            },
            {
              f: "É preciso que eles [comam|v|CO-mam] antes da prova.",
              p: [["comam", "Presente do subjuntivo. Final fraco."]],
            },
            {
              f: [
                ["no", "Amanhã os aprovados [tomaram|e|passado] posse."],
                ["ok", "Amanhã os aprovados [tomarão|v|futuro] posse."],
              ],
              p: [["tomarão", "O advérbio “amanhã” exige futuro. Trocar as letras muda o tempo e também a posição do pronome: “tomaram-na”, mas “tomá-la-ão”."]],
            },
            {
              f: "O [avião|n|a-vi-ÃO] trouxe um [órgão|n|ÓR-gão] para transplante.",
              p: [
                ["avião", "Substantivo oxítono. A força está em “-ão” e não há acento."],
                ["órgão", "Paroxítono terminado em “-ão”. Como a força não está no fim, recebe acento gráfico: “órfão, bênção, sótão”."],
              ],
              mt: "Perceba:",
              m: "o til marca nasalidade, não força. Em “órgão”, quem indica a sílaba forte é o acento agudo.",
            },
          ],
        },
      ],
    },
    {
      id: "referencia",
      titulo: "Anáfora, catáfora e o que está fora do texto",
      curto: "Anáfora e catáfora",
      casos: [
        {
          id: "anafora",
          titulo: "Para onde a palavra aponta",
          curto: "Anáfora, catáfora, exófora",
          oque:
            "Pronomes, advérbios e sinônimos apontam para outra informação. Se ela já apareceu, é **anáfora**. Se ainda vai aparecer, é **catáfora**. As duas são **endofóricas**, isto é, internas ao texto. Se a informação está na situação, é **exófora**.",
          figura: <FigReferencia />,
          corrige: [
            [
              "catáfora: retoma um termo posteriormente citado",
              "catáfora: antecipa um termo que ainda será citado",
              "Só se retoma o que já passou.",
            ],
          ],
          regra: [
            "**Este e esse no texto:** “esse, isso” costumam retomar. “Este, isto” costumam anunciar. Quando há dois nomes, “este” é o último citado e “aquele” é o primeiro.",
          ],
          ex: [
            {
              f: "Comprei [o livro|n|citado] ontem, mas já [o|p|anáfora|0] perdi.",
              p: [["o", "Aponta para trás, para “o livro”."]],
            },
            {
              f: "Só peço [isto|p|catáfora|1]: [silêncio|n|anunciado].",
              p: [["isto", "Aponta para a frente. Quem lê precisa esperar para saber o que é."]],
              m: "“Silêncio: é só **isso** que peço”. A informação veio antes, e o pronome passou a retomar.",
            },
            {
              f: "Há uma relação entre [passado|n|primeiro] e [presente|n|último], [este|p|o último|1] marcado pelo termo “aqui”.",
              fonte: "Do enunciado da VUNESP, TJ-SP, Escrevente, 2023 (reduzido)",
              p: [["este", "Retoma “presente”, o nome mais próximo. Para “passado”, seria “aquele”."]],
            },
            {
              f: "O autor cita [“A Terra Inabitável”|n|citado]. [Seu|p|anáfora|0] alerta é grave, e hoje [o adjetivo|n|anáfora|0] já se confirma.",
              fonte: "Adaptado da VUNESP, TJ-SP, Escrevente, 2024",
              p: [
                ["Seu alerta", "O alerta do livro."],
                ["o adjetivo", "Retoma “inabitável”. Substantivo também faz anáfora, não só pronome."],
              ],
            },
            {
              f: "[Esta|p|exófora] sala está fria.",
              p: [["Esta", "Aponta para o lugar onde quem fala está. O texto sozinho não diz qual sala."]],
              m: "em “A audiência foi na sala 3. **Essa** sala é fria”, o pronome retoma algo escrito. Virou anáfora.",
            },
            {
              f: "Quando [ela|p|catáfora|1] chegou, [a juíza|n|anunciada] pediu silêncio.",
              p: [["ela", "O pronome veio antes do nome. Catáfora, comum em início de narrativa."]],
            },
          ],
          duvida: [
            "Por mais que o pronome concorde com um nome próximo, ainda preciso testar o sentido.",
            "Em “O juiz falou com o réu, e **ele** se calou”, o “ele” pode ser qualquer um dos dois. A banca explora essa ambiguidade. Substituo o pronome por cada candidato e vejo qual faz sentido no trecho inteiro.",
          ],
        },
      ],
    },
  ],
};
