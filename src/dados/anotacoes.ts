import type { Capitulo } from "./tipos";

export const anotacoes: Capitulo = {
  id: "anotacoes",
  t: "Anotações espontâneas",
  curto: "Anotações espontâneas",
  pergunta: "O que sobrou solto no caderno, agora ligado à regra de onde veio.",
  o: [[889, 889]],
  grupos: [
    {
      topicos: [
        {
          id: "sujeitos-em-contraste",
          t: "Sujeitos diferentes em contraste",
          o: [[891, 895]],
          b: [
            {
              k: "ex",
              j: "certo",
              x: "Vou correr de tarde; {g:já} Márcio vai varrer a casa.",
              partes: [
                ["já", "Aqui não é tempo. Quer dizer **por outro lado** e marca o contraste entre [[eu]] e _Márcio_."],
                [";", "Separa duas orações completas em oposição. A vírgula é tolerada; o ponto e vírgula organiza melhor."],
              ],
            },
            {
              k: "ex",
              j: "certo",
              x: "Ia correr, {g:porém} {p:me} {a:faltava} ânimo.",
              partes: [
                ["porém", "Adversativa: vírgula antes, seja o sujeito igual ou diferente."],
                ["ânimo", "É o sujeito de _faltava_: o ânimo faltava **a mim**."],
                ["me", "Conjunção coordenativa não atrai. _Porém faltava-{p:me}_ também está certo."],
              ],
            },
          ],
          n: [
            { tipo: "grafia", a: "vai varrer casa · Virgula", d: "vai varrer **a** casa · **Vírgula**" },
            {
              tipo: "grafia",
              a: "Vou correr, porém me faltava ânimo.",
              d: "Os tempos não combinavam. _**Ia** correr, porém me faltava_ ou _Vou correr, porém me **falta**_.",
            },
          ],
        },
        {
          id: "conjuncao-deslocada",
          t: "Conjunção deslocada",
          o: [[897, 899]],
          b: [
            {
              k: "regra",
              x: "_Porém, contudo, todavia, entretanto, no entanto_ podem sair do começo da oração. Quando saem, ficam entre vírgulas. _Mas_ não sai do começo.",
            },
            {
              k: "ex",
              j: "certo",
              x: "Ia correr; {a:faltava}-{p:me}, {g:porém}, ânimo.",
              partes: [
                ["porém", "Saiu do começo e foi para dentro da oração: vírgula antes e depois."],
                [";", "Marca onde uma oração acaba e a outra começa, já que a vírgula ficou ocupada com _porém_."],
                ["faltava-me", "O verbo abre a segunda oração, então o pronome vem depois ({r:depois-da-virgula})."],
              ],
            },
            {
              k: "troca",
              t: "Se a conjunção voltasse para o começo",
              de: "Ia correr; faltava-{p:me}, {g:porém}, ânimo.",
              para: "Ia correr, {g:porém} faltava-{p:me} ânimo.",
              x: "Volta a ser uma vírgula só, antes dela. O contraste é o mesmo.",
            },
          ],
          n: [
            {
              tipo: "faltava",
              a: "Vou correr, faltava-me, porém, ânimo.",
              d: "Ponto e vírgula no lugar da primeira vírgula, para o _porém_ não ficar perdido entre três. E o tempo verbal foi ajustado.",
              q: "Cunha & Cintra: deslocadas, vêm isoladas por vírgulas",
            },
          ],
        },
        {
          id: "consecutiva",
          t: "Oração consecutiva: tão… que",
          o: [[902, 906]],
          b: [
            {
              k: "regra",
              x: "Consecutiva é a oração que traz o **efeito**. Quando vem em par com _tal, tanto, tão, tamanho_, não leva vírgula.",
            },
            {
              k: "ex",
              j: "certo",
              x: "A chuva estava {g:tão} forte {p:que inundou a rua}.",
              partes: [
                ["tão", "Intensifica _forte_ e deixa a frase esperando o resultado."],
                ["que inundou a rua", "O resultado. Um depende do outro, e a vírgula quebraria o par."],
              ],
            },
            {
              k: "lista",
              itens: [
                "_Falou de {g:tal} jeito {p:que} assustou._",
                "_Comeu {g:tanto} {p:que} passou mal._",
                "_O susto foi {g:tamanho} {p:que} ela gritou._",
              ],
            },
            {
              k: "duvida",
              q: "E quando o efeito vem com “de modo que”?",
              x: "Aí não há par com _tão_, e a vírgula é comum: _Choveu muito, de modo que a rua inundou_.",
            },
          ],
        },
        {
          id: "expressoes-explicativas",
          t: "Isto é, ou melhor, por exemplo",
          o: [[911, 915]],
          b: [
            {
              k: "regra",
              x: "Expressões que explicam, corrigem ou exemplificam ficam isoladas por vírgulas.",
            },
            {
              k: "ex",
              j: "certo",
              x: "Meu pai é mecânico, {g:isto é}, conserta carros.",
              partes: [["isto é", "Anuncia uma explicação de _mecânico_. Está no meio, portanto duas vírgulas."]],
            },
            {
              k: "tabela",
              cab: ["Função", "Expressões"],
              lin: [
                ["Explicar", "_isto é, ou seja, a saber_"],
                ["Corrigir (retificar)", "_ou melhor, aliás, digo_"],
                ["Exemplificar", "_por exemplo_"],
              ],
            },
          ],
          n: [
            {
              tipo: "faltava",
              a: "EXPRESSÕES RETIFICATIVAS/EXEMPLIFICATIVAS: “isto é”",
              d: "_Isto é_ é **explicativa**. Retificativa é a que corrige, como _ou melhor_.",
            },
          ],
        },
        {
          id: "pois",
          t: "POIS: a posição decide o sentido",
          o: [[917, 925]],
          b: [
            {
              k: "regra",
              x: "**Antes** do verbo, abrindo a oração, _pois_ dá o motivo e vale _porque_. **Depois** do verbo, entre vírgulas, _pois_ conclui e vale _portanto_.",
            },
            {
              k: "ex",
              j: "certo",
              x: "Levei o carro, {g:pois} ele {a:faria} a avaliação do veículo.",
              partes: [
                ["pois", "Antes de _faria_. Troco por _porque_: funciona. É o motivo de eu ter levado."],
                ["vírgula", "Uma só, antes de _pois_."],
              ],
            },
            {
              k: "ex",
              j: "certo",
              x: "Ele {a:disse}, {g:pois}, que faria a avaliação no veículo e que este ficaria muito bonito.",
              partes: [
                ["pois", "Depois de _disse_ e entre vírgulas. Troco por _portanto_: funciona. É conclusão do que veio antes."],
                ["duas vírgulas", "_Pois_ está encaixado entre o verbo e o complemento _que faria_."],
              ],
            },
            {
              k: "fig",
              f: {
                tipo: "filas",
                linhas: [
                  {
                    titulo: "Antes do verbo: motivo (= porque)",
                    itens: [
                      { f: "n", t: "Levei o carro" },
                      { f: "v" },
                      { f: "g", t: "pois" },
                      { f: "a", t: "ele faria", r: "verbo depois" },
                    ],
                  },
                  {
                    titulo: "Depois do verbo: conclusão (= portanto)",
                    itens: [
                      { f: "a", t: "Ele disse", r: "verbo antes" },
                      { f: "v" },
                      { f: "g", t: "pois" },
                      { f: "v" },
                      { f: "n", t: "que faria" },
                    ],
                  },
                ],
              },
              leg: "Olho de que lado está o verbo. É ele que separa os dois sentidos.",
            },
            {
              k: "duvida",
              q: "“Já que” e “visto que” também mudam de lugar assim?",
              x: "Não. Eles sempre abrem a oração do motivo: _{g:Já que} ele faria a avaliação, levei o carro._ O que se desloca é a oração inteira, não a conjunção.",
            },
            {
              k: "prova",
              p: "TJ-SP 2023, questão 5",
              x: "A banca pediu o sentido de um _pois_ entre vírgulas. A resposta foi **conclusão**. Pela anotação antiga, a marcação seria causa, e a questão estaria perdida.",
            },
          ],
          n: [
            {
              tipo: "erro",
              a: "CONJUNÇÕES CAUSAIS: Terão 2 vírgulas […] “pois” estará deslocada",
              d: "Entre vírgulas e depois do verbo, _pois_ **deixa de ser causal** e passa a ser conclusivo.",
              q: "Cunha & Cintra; TJ-SP 2023, questão 5",
            },
            {
              tipo: "erro",
              a: "pois, já que, visto que",
              d: "Só _pois_ muda de lugar. _Já que_ e _visto que_ ficam sempre no começo da oração.",
            },
            {
              tipo: "exemplo",
              a: "“Dito ele, pois, que faria…” / “Pois dito ele, que faria…”",
              d: "_Dito_ é particípio e deixava a frase sem verbo principal. Troquei por _disse_, e dei uma frase própria a cada sentido.",
            },
          ],
        },
        {
          id: "vocativo-imperativo",
          t: "Vocativo com ordem",
          o: [[927, 929]],
          b: [
            {
              k: "ex",
              j: "certo",
              x: "{g:João e Maria}, {a:casem}-{p:se} logo.",
              partes: [
                ["João e Maria", "São chamados: vocativo, isolado por vírgula."],
                ["casem", "Imperativo. O sujeito é [[vocês]]."],
                ["se", "O verbo abre a oração depois da vírgula, então o pronome vem depois."],
              ],
              fecho: "Uma frase curta junta duas regras: {r:vocativo} e {r:depois-da-virgula}.",
            },
            {
              k: "troca",
              t: "Se João e Maria fossem o sujeito",
              de: "{g:João e Maria}, {a:casem}-{p:se} logo.",
              para: "João e Maria {p:se} {a:casaram} logo.",
              x: "Agora falo **deles**, não **com** eles. A vírgula sai, e o pronome pode ficar antes ou depois.",
            },
            {
              k: "troca",
              t: "Se a ordem fosse negativa",
              de: "João e Maria, {a:casem}-{p:se} logo.",
              para: "João e Maria, {g:não} {p:se} {a:casem} logo.",
              x: "_Não_ atrai. O vocativo e a vírgula continuam iguais.",
            },
          ],
        },
        {
          id: "predicativo",
          t: "Predicativo do sujeito ou adjunto adnominal",
          o: [[932, 942]],
          b: [
            {
              k: "p",
              x: "**Predicativo do sujeito** (PS) diz como o sujeito **está** naquele momento. **Adjunto adnominal** diz como ele **é**, colado no nome. A mesma palavra pode ser um ou outro, e a vírgula mostra qual.",
            },
            {
              k: "ex",
              j: "certo",
              x: "Os meninos, {p:inquietos}, esperavam a sua vez na fila.",
              partes: [["inquietos", "Estado deles enquanto esperavam. Está encaixado entre sujeito e verbo: duas vírgulas. É PS."]],
            },
            {
              k: "ex",
              j: "certo",
              x: "{p:Inquietos}, os meninos esperavam sua vez na fila.",
              partes: [["Inquietos", "O mesmo estado, agora na frente: uma vírgula. Continua PS, e a posição é tão correta quanto a outra."]],
            },
            {
              k: "ex",
              j: "certo",
              x: "Os meninos {a:inquietos} esperavam sua vez na fila.",
              partes: [["inquietos", "Colado em _meninos_, sem vírgula. Diz quais meninos: os que são inquietos. É adjunto adnominal."]],
            },
            {
              k: "fig",
              f: {
                tipo: "filas",
                linhas: [
                  {
                    titulo: "Estado, no meio",
                    itens: [
                      { f: "n", t: "Os meninos" },
                      { f: "v" },
                      { f: "p", t: "inquietos" },
                      { f: "v" },
                      { f: "n", t: "esperavam" },
                    ],
                  },
                  {
                    titulo: "Estado, na frente",
                    itens: [
                      { f: "p", t: "Inquietos" },
                      { f: "v" },
                      { f: "n", t: "os meninos esperavam" },
                    ],
                  },
                  {
                    titulo: "Característica, colada no nome",
                    itens: [
                      { f: "n", t: "Os meninos" },
                      { f: "a", t: "inquietos" },
                      { f: "n", t: "esperavam" },
                    ],
                  },
                ],
              },
              leg: "Vírgula solta a palavra do nome. Sem vírgula, ela gruda.",
            },
            {
              k: "duvida",
              q: "“Inquietos” não é o modo como esperavam?",
              x: "Parece, mas a palavra concorda: _inquiet**os**_, com _meninos_. É adjetivo. Modo seria _inquietamente_, que não varia.",
            },
            {
              k: "prova",
              p: "TJ-SP 2023, questão 13",
              itens: [["certo", "Todos já estavam no aeroporto e esperavam {p:ansiosos} a chegada dos amigos.", "Depois do verbo, o predicativo pode vir sem vírgula. _Ansiosos_ é o estado de _todos_."]],
            },
          ],
          n: [
            {
              tipo: "erro",
              a: "está com vírgula, pois está intercalado, retificando",
              d: "Intercalado, sim. Retificar é corrigir, e _inquietos_ não corrige nada: informa um **estado**.",
            },
            {
              tipo: "erro",
              a: "está no início da oração, sendo o certo, no final",
              d: "Nenhuma posição é “a certa”. Na frente, no meio ou depois do verbo, é predicativo do mesmo jeito.",
            },
          ],
        },
        {
          id: "ao-ou-am",
          t: "-ÃO ou -AM no fim da palavra",
          o: [[944, 962]],
          b: [
            {
              k: "regra",
              x: "Ouço onde cai a força. Força na **última** sílaba: _-ão_. Força **antes** da última: _-am_, em verbos.",
            },
            {
              k: "fig",
              f: {
                tipo: "filas",
                linhas: [
                  {
                    titulo: "Força no fim: vai acontecer",
                    itens: [
                      { f: "a", t: "co" },
                      { f: "a", t: "me" },
                      { f: "p", t: "rão", alto: 1.25 },
                    ],
                  },
                  {
                    titulo: "Força no meio: já aconteceu",
                    itens: [
                      { f: "a", t: "co" },
                      { f: "p", t: "me", alto: 1.25 },
                      { f: "a", t: "ram" },
                    ],
                  },
                ],
              },
              leg: "Falo em voz alta. A sílaba alta é a que soa mais forte.",
            },
            {
              k: "tabela",
              cab: ["Tempo do verbo", "Terminação", "Exemplo"],
              lin: [
                ["Futuro do presente", "_-ão_", "_Amanhã eles {p:comerão}._"],
                ["Passado", "_-am_", "_Ontem eles {a:comeram}._"],
                ["Presente", "_-am_ ou _-em_", "_Eles {a:olham}, eles {a:fazem}._"],
                ["Futuro do pretérito", "_-am_", "_Eles {a:comeriam}._"],
              ],
            },
            {
              k: "duvida",
              q: "Então presente nunca termina em -ão?",
              x: "Termina em alguns verbos curtos, todos com força no fim: _são, estão, dão, vão, hão_. A regra do ouvido continua valendo.",
            },
            { k: "caso", x: "Substantivos" },
            {
              k: "p",
              x: "_Pavão, colchão, avião_ têm força no fim (oxítonas) e se escrevem com _-ão_. _Órgão, órfão, bênção_ também terminam em _-ão_, mas a força está antes (paroxítonas). O acento existe para avisar isso.",
            },
          ],
          n: [
            {
              tipo: "contradicao",
              a: "AM “quando quer dizer passado ou futuro” / “O futuro é representado pelo ÃO”",
              d: "Futuro do presente é **-ão**. O _-am_ serve para passado, presente e futuro do pretérito.",
            },
            {
              tipo: "exemplo",
              a: "EX.: Comeram, olham, fazem.",
              d: "_Olham_ é presente, e _fazem_ termina em **-em**. Separei os três por tempo.",
            },
            {
              tipo: "faltava",
              a: "acentuadas a fim de diferenciar das regras do AM",
              d: "O acento não existe por causa do _-am_. Ele marca que a palavra é paroxítona terminada em _-ão_.",
            },
          ],
        },
      ],
    },
  ],
};

export const coesao: Capitulo = {
  id: "coesao",
  t: "Catáfora e anáfora",
  curto: "Catáfora e anáfora",
  pergunta: "A palavra aponta para trás, para a frente ou para fora do texto?",
  o: [[969, 969]],
  grupos: [
    {
      topicos: [
        {
          id: "anafora-catafora",
          t: "Anáfora, catáfora e exófora",
          o: [[971, 971]],
          b: [
            {
              k: "p",
              x: "São maneiras de uma palavra ganhar sentido apontando para outra coisa. A direção em que ela aponta dá o nome.",
            },
            {
              k: "tabela",
              cab: ["Nome", "Para onde aponta", "Onde está o referente"],
              lin: [
                ["Anáfora", "para trás: **retoma** o que já foi dito", "dentro do texto (endofórica)"],
                ["Catáfora", "para a frente: **antecipa** o que vai ser dito", "dentro do texto (endofórica)"],
                ["Exófora", "para a situação", "fora do texto (exofórica)"],
              ],
            },
            {
              k: "ex",
              x: "{a:Ana} chegou tarde. {p:Ela} perdeu o ônibus.",
              partes: [["Ela", "Anáfora. Quem? _Ana_, que veio **antes**."]],
            },
            {
              k: "ex",
              x: "Só quero {p:isto}: {a:silêncio}.",
              partes: [["isto", "Catáfora. O quê? _Silêncio_, que vem **depois**."]],
            },
            {
              k: "ex",
              x: "Pegue {p:aquilo} ali.",
              partes: [["aquilo", "Exófora. O texto não diz o que é. Só entende quem está vendo o gesto."]],
            },
            {
              k: "fig",
              f: {
                tipo: "filas",
                linhas: [
                  {
                    itens: [
                      { f: "a", t: "Ana" },
                      { f: "n", t: "chegou tarde." },
                      { f: "p", t: "Ela" },
                      { f: "n", t: "perdeu o ônibus." },
                    ],
                    arcos: [{ de: 2, para: 0, t: "anáfora: retoma", c: "p" }],
                  },
                  {
                    itens: [
                      { f: "n", t: "Só quero" },
                      { f: "p", t: "isto:" },
                      { f: "a", t: "silêncio." },
                    ],
                    arcos: [{ de: 1, para: 2, t: "catáfora: antecipa", c: "p" }],
                  },
                  {
                    itens: [
                      { f: "n", t: "Pegue" },
                      { f: "p", t: "aquilo" },
                      { f: "n", t: "ali." },
                      { f: "s", r: "fora do texto" },
                    ],
                    arcos: [{ de: 1, para: 3, t: "exófora: aponta para fora", c: "p" }],
                  },
                ],
              },
              leg: "O arco sai da palavra que aponta e chega ao que ela quer dizer.",
            },
            {
              k: "duvida",
              q: "“Isso” retoma e “isto” antecipa, sempre?",
              x: "É a tendência ensinada, e vale como primeira hipótese. Mas alguns gramáticos registram _isto_ retomando. O que decide é achar o referente: antes ou depois.",
            },
            {
              k: "prova",
              p: "TJ-SP 2024, questão 22",
              itens: [["certo", "a narrativa de {a:Marco Polo} – Em {p:seu} livro", "A banca pediu a relação de coesão. _Seu_ retoma _Marco Polo_: anáfora."]],
            },
          ],
          n: [
            {
              tipo: "erro",
              a: "catáforas (retoma um termo posteriormente citado)",
              d: "Não dá para retomar o que ainda não foi dito. Catáfora **antecipa**.",
            },
            {
              tipo: "faltava",
              a: "definições sem exemplo",
              d: "Entraram um exemplo e um desenho para cada direção.",
            },
          ],
        },
      ],
    },
  ],
};
