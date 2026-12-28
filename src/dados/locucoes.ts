import type { Capitulo } from "./tipos";

export const locucoes: Capitulo = {
  id: "locucoes",
  t: "Locuções",
  curto: "Locuções",
  pergunta: "Várias palavras que valem por uma: o que vem depois delas, um nome ou uma oração?",
  grupos: [
    {
      topicos: [
        {
          id: "locucao-prepositiva",
          t: "Locução prepositiva",
          o: [[302, 308]],
          b: [
            {
              k: "p",
              x: "São duas ou mais palavras que funcionam como **uma preposição só**. Servem para ligar um termo a outro, e a última palavra é sempre uma preposição.",
            },
            {
              k: "ex",
              x: "Ele parou {g:diante de} {a:um juiz}.",
              partes: [
                ["diante de", "Duas palavras, uma ligação. Termina na preposição _de_. Troco por _perante_ e a frase se mantém."],
                ["um juiz", "Nome que vem depois. Sem verbo conjugado, portanto não é oração."],
              ],
            },
            {
              k: "tabela",
              cab: ["Locução", "Quer dizer", "Exemplo e cuidado"],
              lin: [
                ["a par de", "ciente de", "_Estou a par do caso._ _Ao par_ é outra coisa: equivalência de moedas."],
                ["devido a", "por causa de", "_Devido à chuva, saí tarde._"],
                ["ao invés de", "ao contrário de", "_Ao invés de subir, desceu._ Para “no lugar de”, uso _em vez de_."],
                ["diante de", "perante, à frente de", "_Calou-se diante do juiz._"],
                ["abaixo de", "em nível inferior a", "_A nota ficou abaixo da média._"],
                ["graças a", "por ajuda de", "_Graças à bolsa, estudou._ Pede efeito bom."],
                ["junto com", "em companhia de", "_Saiu junto com a irmã._ Aceita por Luft, Cegalla, Bechara e Rocha Lima."],
                ["através de", "de um lado a outro de", "_Olhou através da janela._ Para instrumento, os manuais recomendam _por meio de_."],
                ["em frente a, em frente de", "defronte de", "_Parou em frente à loja_ ou _em frente da loja_."],
              ],
            },
            {
              k: "duvida",
              q: "Por que isso importa para a crase?",
              x: "Porque as que terminam em **a** já trazem a preposição pronta. _Devido **a** + **a** chuva_ dá _devido {p:à} chuva_. As que terminam em _de_ ou _com_ não têm como gerar crase.",
            },
          ],
          n: [
            {
              tipo: "erro",
              a: "aquela palavra que quase sempre vem regida por uma preposição",
              d: "A locução não vem regida por preposição: ela **funciona como** preposição e rege o que vem depois.",
            },
            {
              tipo: "faltava",
              a: "lista de locuções sem sentido nem exemplo",
              d: "Cada uma ganhou significado, exemplo e a confusão mais comum.",
            },
          ],
        },
        {
          id: "locucao-conjuntiva",
          t: "Locução conjuntiva",
          o: [[314, 325]],
          b: [
            {
              k: "p",
              x: "Conjunção é a palavra que liga orações. Ela pode unir orações independentes (**coordenadas**) ou prender uma à outra (**subordinadas**). Locução conjuntiva são duas ou mais palavras com o valor de **uma** conjunção. Quase todas terminam em _que_.",
            },
            {
              k: "ex",
              x: "{g:À medida que} o céu vai escurecendo, as minhas flores murcham.",
              partes: [
                ["À medida que", "Três palavras, um sentido só: proporção. Troco por _à proporção que_ e nada muda."],
                ["o céu vai escurecendo", "Oração com verbo conjugado. É o que avança primeiro."],
                ["as minhas flores murcham", "Avança no mesmo ritmo."],
              ],
            },
            { k: "caso", x: "Causa não é conclusão" },
            {
              k: "p",
              x: "**Causa** é o motivo. **Conclusão** é o que decorre dele. Para separar as duas, uso a mesma história e mudo só o conector.",
            },
            {
              k: "ex",
              j: "certo",
              x: "{g:Já que} chovia, fiquei em casa.",
              partes: [["Já que", "Está colado em _chovia_, que é o motivo. Causa. O mesmo vale para _visto que, uma vez que_."]],
            },
            {
              k: "ex",
              j: "certo",
              x: "Chovia; {g:por isso}, fiquei em casa.",
              partes: [["por isso", "Está colado em _fiquei em casa_, que é o resultado. Conclusão. O mesmo vale para _por conseguinte, portanto_."]],
            },
            {
              k: "fig",
              f: {
                tipo: "filas",
                linhas: [
                  {
                    titulo: "Causa: o conector gruda no motivo",
                    itens: [
                      { f: "g", t: "já que" },
                      { f: "a", t: "chovia", r: "motivo" },
                      { f: "n", t: "fiquei em casa", r: "resultado" },
                    ],
                  },
                  {
                    titulo: "Conclusão: o conector gruda no resultado",
                    itens: [
                      { f: "n", t: "chovia", r: "motivo" },
                      { f: "g", t: "por isso" },
                      { f: "a", t: "fiquei em casa", r: "resultado" },
                    ],
                  },
                ],
              },
              leg: "Os fatos são os mesmos. O que muda é a oração que o conector introduz.",
            },
            {
              k: "duvida",
              q: "“À medida que” e “na medida em que” são iguais?",
              x: "Não. _À medida que_ indica proporção. _Na medida em que_ indica causa, com valor de _porque_: _Na medida em que não pagou, perdeu o direito._",
            },
            {
              k: "duvida",
              q: "Como separo a locução conjuntiva da prepositiva?",
              x: "Olho o que vem depois. Oração com verbo conjugado: conjuntiva (_já que chovia_). Nome ou infinitivo: prepositiva (_devido à chuva_).",
            },
          ],
          n: [
            {
              tipo: "erro",
              a: "CONJUNÇÕES DE CAUSA: já que, visto que, por isso, por conseguinte",
              d: "_Por isso_ e _por conseguinte_ são **conclusivas**: introduzem o resultado. Causais são _já que, visto que, uma vez que_.",
              q: "Cunha & Cintra listam as duas entre as conclusivas.",
            },
            {
              tipo: "faltava",
              a: "podendo ligar coordenada ou subordinada",
              d: "Faltava dizer a diferença: coordenada une orações independentes; subordinada prende uma à outra.",
            },
          ],
        },
      ],
    },
  ],
};
