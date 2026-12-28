import type { Capitulo } from "./tipos";

export const crase: Capitulo = {
  id: "crase",
  t: "Crase",
  curto: "Crase",
  pergunta: "Há dois A para juntar: um que alguém pede e outro que a palavra traz?",
  abre: [
    {
      k: "fig",
      f: {
        tipo: "soma",
        pede: { t: "Obedeceu", ok: true, n: "obedecer pede a, que é preposição" },
        traz: { t: "regras", ok: true, a: "as", n: "as regras: palavra feminina com artigo" },
        r: "às",
      },
      leg: "Duas chaves, uma de cada lado. A da esquerda é a preposição que alguém pede. A da direita é o A que a palavra seguinte traz. Só com as duas há crase.",
    },
    {
      k: "p",
      x: "O teste que mais uso: troco a palavra feminina por uma masculina. Se aparecer **ao**, as duas chaves existem e há crase. _Obedeceu {p:às} regras_ → _Obedeceu **aos** avisos_.",
    },
    {
      k: "prova",
      p: "TJ-SP 2021, questão 4",
      x: "Em _Guardar “eu te amo” é prejudicial {p:à} saúde_, a banca pediu a troca que mantinha a crase. _Prejudicial_ pede **a** em todas; o que varia é a palavra seguinte.",
      itens: [
        ["certo", "{p:à} pessoa que o esconde", "_Pessoa_ aceita artigo, no singular."],
        ["errado", "a todos que o escondem", "Indefinido masculino: sem artigo feminino."],
        ["errado", "a quem o esconde", "_Quem_ não aceita artigo."],
        ["errado", "à pessoas que o escondem", "Plural pediria _às_ ou _a_."],
        ["errado", "a qualquer pessoa que o esconda", "_Qualquer_ não aceita artigo."],
      ],
    },
  ],
  grupos: [
    {
      t: "Crase obrigatória",
      o: [[330, 330]],
      topicos: [
        {
          id: "o-que-e-crase",
          t: "O que é crase: dois A viram um",
          o: [[331, 337]],
          b: [
            {
              k: "p",
              x: "Crase é a fusão de dois _a_. O primeiro é sempre a **preposição**. O segundo pode ser o artigo _a, as_; o _a_ inicial de _aquele, aquela, aquilo_; o demonstrativo _a, as_ com valor de _aquela, aquelas_; ou o _a_ de _a qual, as quais_.",
            },
            {
              k: "p",
              x: "Crase é o nome da fusão. O sinal ` é o **acento grave**, que só avisa que ela aconteceu.",
            },
            {
              k: "ex",
              j: "certo",
              x: "{g:Obedeceu} {p:às} {a:regras} do local.",
              partes: [
                ["Obedeceu", "Quem obedece, obedece **a**. Primeira chave: preposição."],
                ["regras", "Feminina, no plural, e a frase fala de regras determinadas: **as** regras. Segunda chave: artigo."],
                ["às", "a + as."],
              ],
            },
            {
              k: "ex",
              j: "certo",
              x: "{g:Voltou} {p:àquele} {a:lugar}.",
              partes: [
                ["Voltou", "Quem volta, volta **a** algum lugar. Preposição."],
                ["aquele", "Já começa com A. Por isso há crase mesmo com _lugar_, que é masculino."],
              ],
            },
            {
              k: "troca",
              t: "Se a questão trocasse só o verbo",
              de: "{g:Obedeceu} {p:às} regras do local.",
              para: "Conheceu {p:as} regras do local.",
              x: "Quem conhece, conhece algo, sem preposição. A palavra _regras_ continua trazendo artigo, mas a primeira chave sumiu. Uma sozinha não faz crase.",
            },
            {
              k: "fig",
              f: {
                tipo: "soma",
                pede: { t: "Conheceu", ok: false, n: "conhecer não pede a" },
                traz: { t: "regras", ok: true, a: "as", n: "o artigo continua ali" },
                r: "as",
              },
              leg: "Compare com a figura da abertura do capítulo: a chave da esquerda ficou vazia.",
            },
          ],
          n: [
            {
              tipo: "erro",
              a: "Crase é a fusão de preposição mais artigo.",
              d: "O segundo A pode ser artigo **ou pronome**. O próprio caderno usa _àquele_, que não tem artigo.",
            },
          ],
        },
        {
          id: "aquele-aquela",
          t: "Àquele, àquela, àquilo (a “Regra 4”)",
          o: [[339, 343]],
          b: [
            {
              k: "regra",
              x: "Troco _aquele_ por **este**, _aquela_ por **esta**, _aquilo_ por **isto**. Se a frase pedir um **a** antes, havia preposição e há crase.",
            },
            {
              k: "tabela",
              cab: ["Com crase", "Troca que comprova"],
              lin: [
                ["_{g:Chegamos} {p:àquela} cidade._", "_Chegamos **a esta** cidade._"],
                ["_{g:Chegamos} {p:àquele} lugar._", "_Chegamos **a este** lugar._"],
                ["_{g:Refiro-me} {p:àquilo}._", "_Refiro-me **a isto**._"],
              ],
            },
            {
              k: "fig",
              f: {
                tipo: "soma",
                pede: { t: "Chegamos", ok: true, n: "chegar pede a" },
                traz: { t: "lugar", ok: true, a: "aquele", n: "aquele já começa com a" },
                r: "àquele",
              },
              leg: "Aqui a segunda chave não é artigo. É a primeira letra do demonstrativo.",
            },
            {
              k: "troca",
              t: "Se a questão trocasse “chegamos” por “visitamos”",
              de: "{g:Chegamos} {p:àquela} cidade.",
              para: "Visitamos {p:aquela} cidade.",
              x: "O teste dá _Visitamos **esta** cidade_, sem _a_ antes. Não há preposição, portanto não há crase. A palavra _aquela_ continua a mesma.",
            },
            {
              k: "prova",
              p: "TJ-SP 2024, questão 18",
              itens: [["certo", "O coração {g:corresponderia} mesmo {p:àquela} forma bonita dos postais coloridos?", "Corresponder **a**. O teste confirma: corresponderia **a esta** forma."]],
            },
          ],
          n: [
            { tipo: "grafia", a: "(AQUELA) puder ser trocada por (A ESTÁ)", d: "A **ESTA**, sem acento. _Está_ é verbo." },
            {
              tipo: "exemplo",
              a: "“Chegamos àquele lugar” (Chegamos a esta cidade)",
              d: "O teste repetia a frase de cima. O par certo é _a **este lugar**_.",
            },
            {
              tipo: "faltava",
              a: "REGRA 4",
              d: "O caderno não traz as regras 1 a 3. Mantive o nome só para você localizar a anotação.",
            },
          ],
        },
        {
          id: "locucoes-femininas",
          t: "Locuções femininas (mnemônico CAP)",
          o: [[347, 352]],
          b: [
            {
              k: "regra",
              x: "Expressão de circunstância ou de ligação com núcleo **feminino** leva acento grave. É uma convenção firmada pela tradição, e o caderno a chama assim.",
            },
            {
              k: "tabela",
              cab: ["Tipo", "Exemplos"],
              lin: [
                ["Conjuntiva", "_{p:à} medida que, {p:à} proporção que_"],
                ["Adverbial", "_{p:à} tarde, {p:à} noite, {p:às} pressas, {p:às} vezes, {p:à} toa_"],
                ["Prepositiva", "_{p:à} procura de, {p:à} espera de, {p:à} beira de_"],
              ],
            },
            {
              k: "mnemo",
              s: "Locução CAP",
              partes: [
                ["C", "**c**onjuntiva"],
                ["A", "**a**dverbial"],
                ["P", "**p**repositiva"],
              ],
              falha: "Não avisa que o núcleo precisa ser feminino. _A pé, a cavalo, a prazo_ são locuções e não levam acento.",
            },
            {
              k: "ex",
              j: "certo",
              x: "Ela saiu {p:às} {a:pressas}.",
              partes: [
                ["às pressas", "Responde **como ela saiu?** É circunstância de modo."],
                ["pressas", "Núcleo feminino. No masculino, _a prazo_, o acento some."],
              ],
            },
            {
              k: "duvida",
              q: "Sempre que eu vir “a noite”, ponho o acento?",
              x: "Não. _{p:A} noite caiu_: aqui _a noite_ é quem cai, ou seja, sujeito. Só leva acento quando responde **quando?** Ver {r:acento-muda-sentido}.",
            },
            {
              k: "limite",
              x: "Nas locuções de instrumento (_a faca, a bala, a caneta_), alguns gramáticos dispensam o acento. Bechara recomenda usá-lo por clareza.",
            },
            {
              k: "prova",
              p: "TJ-SP 2023, questão 10",
              itens: [["certo", "Jovens saem de casa {p:à} procura de emprego, muitos não o encontram, o que é um ônus {p:à} Nação.", "Locução prepositiva feminina na primeira; _ônus **a**_ + _**a** Nação_ na segunda."]],
            },
          ],
        },
        {
          id: "horas",
          t: "Horas e intervalos",
          o: [[354, 355], [523, 532]],
          b: [
            {
              k: "regra",
              x: "Hora do relógio traz artigo: **as** dez horas. Com a preposição _a_, vira **às**. No intervalo, as duas pontas precisam combinar: _das … às_ ou _de … a_.",
            },
            {
              k: "p",
              x: "O atalho do caderno serve bem: começou com **das**, a outra ponta tem crase; começou com **de**, não tem.",
            },
            {
              k: "ex",
              j: "certo",
              x: "{g:Saiu} {p:às} {a:10h}.",
              partes: [
                ["às 10h", "Responde **a que horas?** a + **as** dez horas."],
                ["teste", "_Saiu **ao** meio-dia._ Apareceu _ao_: as duas chaves existem."],
              ],
            },
            {
              k: "ex",
              j: "certo",
              x: "{g:Das} 14h {p:às} 15h.",
              partes: [
                ["Das", "de + **as**. A primeira ponta tem artigo."],
                ["às", "a + **as**. A segunda ponta repete o artigo."],
              ],
            },
            {
              k: "ex",
              j: "certo",
              x: "{g:De} 5h {p:a} 6h da manhã.",
              partes: [
                ["De", "Só preposição, sem artigo."],
                ["a", "Só preposição, como na outra ponta. Nem _às_ nem _as_."],
              ],
            },
            { k: "ex", j: "certo", x: "{g:Das} oito {p:às} vinte horas.", fecho: "Por extenso, a regra é a mesma." },
            {
              k: "fig",
              f: {
                tipo: "filas",
                linhas: [
                  {
                    titulo: "Artigo nas duas pontas",
                    itens: [
                      { f: "g", t: "das", r: "de + as" },
                      { f: "n", t: "14h" },
                      { f: "p", t: "às", r: "a + as" },
                      { f: "n", t: "15h" },
                    ],
                    arcos: [{ de: 0, para: 2, t: "a primeira define a segunda" }],
                  },
                  {
                    titulo: "Nenhum artigo",
                    itens: [
                      { f: "g", t: "de", r: "só de" },
                      { f: "n", t: "5h" },
                      { f: "p", t: "a", r: "só a" },
                      { f: "n", t: "6h" },
                    ],
                  },
                ],
              },
              leg: "Olho a primeira ponta do intervalo. Ela já responde o que pôr na segunda.",
            },
            {
              k: "duvida",
              q: "Toda hora do relógio leva “às”?",
              x: "Não, se outra preposição já ocupou o lugar: _{g:desde} {p:as} 10h_, _{g:após} {p:as} 10h_, _{g:para} {p:as} 10h_. Ali só resta o artigo. Com _até_, valem as duas ({r:ate-e-apos}).",
            },
          ],
          n: [
            {
              tipo: "erro",
              a: "De 5h as 6h da manhã.",
              d: "_De 5h **a** 6h._ Se a primeira ponta não tem artigo, a segunda também não tem.",
            },
            {
              tipo: "exemplo",
              a: "15h da tarde · vinte da tarde",
              d: "_15h_ já diz que é tarde, e vinte horas é noite. Fica _das 14h às 15h_ e _das oito às vinte horas_.",
            },
          ],
        },
        {
          id: "a-moda-de",
          t: "À moda de, à maneira de",
          o: [[357, 358]],
          b: [
            {
              k: "regra",
              x: "Se cabe _à moda de_ ou _à maneira de_, há crase, mesmo com a expressão escondida e mesmo antes de nome masculino.",
            },
            {
              k: "ex",
              j: "certo",
              x: "{g:Cantava} {p:à} [[moda de]] {a:Roberto Carlos}.",
              partes: [
                ["Roberto Carlos", "Nome masculino. Sozinho, jamais traria artigo feminino."],
                ["à", "O A é de [[moda]], palavra feminina que ficou subentendida."],
              ],
            },
            {
              k: "troca",
              t: "Se ele fosse o destinatário",
              de: "{g:Cantava} {p:à} Roberto Carlos.",
              para: "{g:Escrevia} {p:a} Roberto Carlos.",
              x: "Agora não cabe _à moda de_: ele recebe a carta. Só há a preposição de _escrever a alguém_, e o nome masculino não traz artigo feminino.",
            },
            {
              k: "duvida",
              q: "“Bife a cavalo” leva acento por ser jeito de preparar?",
              x: "Não. Não é _à moda do cavalo_. O mesmo vale para _frango a passarinho_. O nome é masculino e não há _moda_ escondida.",
            },
          ],
        },
        {
          id: "paralelismo",
          t: "Paralelismo sintático",
          o: [[361, 361]],
          b: [
            {
              k: "p",
              x: "Paralelismo é dar a mesma estrutura a termos que estão lado a lado. Na crase, isso vira uma conferência: se o primeiro termo vem **com** artigo, o segundo também; se vem **sem**, o segundo também.",
            },
            {
              k: "tabela",
              cab: ["Sem artigo nas duas pontas", "Com artigo nas duas pontas"],
              lin: [
                ["_{g:de} segunda {p:a} sexta_", "_{g:da} segunda {p:à} sexta_"],
                ["_{g:de} 8h {p:a} 10h_", "_{g:das} 8h {p:às} 10h_"],
                ["_Prefiro feijão {p:a} picanha_", "_Prefiro **o** feijão {p:à} picanha_"],
              ],
            },
            {
              k: "ex",
              j: "errado",
              x: "Atendemos {g:de} segunda {p:à} sexta.",
              partes: [
                ["de segunda", "Só preposição."],
                ["à sexta", "Preposição + artigo. As pontas não combinam."],
              ],
              fecho: "Conserto uma das pontas, não importa qual: _de segunda **a** sexta_ ou _**da** segunda à sexta_.",
            },
          ],
          n: [
            {
              tipo: "faltava",
              a: "PARALELISMO SINTÁTICO: (sem nada escrito)",
              d: "No caderno havia só o título. O tópico inteiro foi escrito agora.",
            },
          ],
        },
      ],
    },
    {
      t: "Casos especiais",
      sub: "Em todos, a pergunta é a mesma: qual das duas chaves falta?",
      o: [[365, 365]],
      topicos: [
        {
          id: "casa-terra-distancia",
          t: "Antes de casa, terra e distância",
          o: [[368, 381]],
          b: [
            {
              k: "regra",
              x: "Essas três palavras só trazem artigo quando estão **especificadas**. Vale para _casa_ com sentido de lar da própria pessoa e _terra_ com sentido de chão firme.",
            },
            {
              k: "ex",
              j: "certo",
              x: "{g:Voltaram} {p:a} {a:casa} depois de anos.",
              partes: [
                ["casa", "O lar deles, sem especificação."],
                ["depois de anos", "Diz **quando** voltaram. É tempo, e não diz que casa é."],
              ],
            },
            {
              k: "troca",
              t: "Se a questão dissesse de quem é a casa",
              de: "{g:Voltaram} {p:a} casa depois de anos.",
              para: "{g:Voltaram} {p:à} casa dos pais depois de anos.",
              x: "_Dos pais_ especifica a casa, então ela passa a trazer artigo. O verbo não mudou.",
            },
            {
              k: "ex",
              j: "certo",
              x: "{g:Voltou} {p:à} {a:terra natal} no fim da vida.",
              partes: [["natal", "Diz que terra é. Há artigo. Já _Os marinheiros voltaram {p:a} terra_ fica sem: é só o chão, em oposição ao mar."]],
            },
            {
              k: "ex",
              j: "certo",
              x: "Educação {p:a} {a:distância} é uma tendência.",
              partes: [["distância", "Não se diz qual distância. Sem artigo."]],
            },
            {
              k: "ex",
              j: "certo",
              x: "Olhava-os {p:a} {a:uma distância} de 10 metros.",
              partes: [
                ["de 10 metros", "Especifica. Pela regra, haveria artigo."],
                ["uma", "Só que o artigo que apareceu foi _uma_. Não cabem dois, então não há crase."],
              ],
              fecho: "Com artigo definido, o acento volta: _Olhava-os {p:à} distância de 10 metros._",
            },
            {
              k: "limite",
              x: "Em _a distância_ sem especificação, os autores se dividem. Cegalla e Sacconi não põem acento. Celso Cunha, Bechara e Adriano da Gama Kury aceitam. Se as outras alternativas tiverem erro claro, eu não decido a questão por esta.",
            },
          ],
          n: [
            {
              tipo: "faltava",
              a: "A crase só será possível se houver especificador",
              d: "Faltava o sentido das palavras: _casa_ = lar próprio; _terra_ = chão firme. A Terra planeta traz artigo sempre.",
            },
          ],
        },
        {
          id: "antes-artigo-indefinido",
          t: "Antes de artigo indefinido",
          o: [[383, 387]],
          b: [
            { k: "regra", x: "Antes de artigo indefinido nunca há crase. Ele já ocupa a vaga do artigo _a_." },
            {
              k: "ex",
              j: "certo",
              x: "{g:Refiro-me} {p:a} {a:uma} bela garota.",
              partes: [
                ["Refiro-me", "Quem se refere, refere-se **a**. Preposição presente."],
                ["uma", "Já é artigo, o indefinido. Ocupa a vaga, e o artigo _a_ não tem onde entrar."],
              ],
            },
            {
              k: "duvida",
              q: "E em “à uma hora da tarde”?",
              x: "Aí _uma_ não é artigo, é **numeral**: a hora do relógio. _Chegou {p:à} uma_, como _chegou às duas_. O “nunca” vale para o artigo.",
            },
          ],
          n: [{ tipo: "grafia", a: "Ante de artigo indefinido", d: "**Antes** de artigo indefinido." }],
        },
        {
          id: "antes-de-verbo",
          t: "Antes de verbo",
          o: [[392, 394]],
          b: [
            { k: "regra", x: "Antes de verbo nunca há crase. Verbo não aceita artigo feminino." },
            {
              k: "ex",
              j: "certo",
              x: "{g:Referia-se} {p:a} {a:fazer} maluquices.",
              partes: [
                ["Referia-se", "Pede _a_. A primeira chave existe."],
                ["fazer", "Verbo no infinitivo: ninguém diz _a fazer é bom_. Falta a segunda."],
              ],
            },
            {
              k: "fig",
              f: {
                tipo: "soma",
                pede: { t: "Referia-se", ok: true, n: "referir-se pede a" },
                traz: { t: "fazer", ok: false, n: "verbo não aceita artigo" },
                r: "a",
              },
              leg: "Agora é a chave da direita que falta. Sobra a preposição sozinha.",
            },
            {
              k: "troca",
              t: "Se a questão tirasse o verbo",
              de: "{g:Referia-se} {p:a} fazer maluquices.",
              para: "{g:Referia-se} {p:às} maluquices.",
              x: "Agora depois da preposição vem um nome feminino plural, com artigo. As duas chaves aparecem.",
            },
            {
              k: "prova",
              p: "TJ-SP 2024, questão 15",
              itens: [["certo", "… a lata, que {g:preferia} manter bem areada {p:a} {a:nutrir} a raiva…", "_Preferir_ pede _a_, mas _nutrir_ é verbo: sem acento."]],
            },
          ],
        },
        {
          id: "palavras-repetidas",
          t: "Entre palavras repetidas",
          o: [[397, 400]],
          b: [
            {
              k: "regra",
              x: "Em expressão fixa com a palavra repetida, há só preposição entre as duas: _cara {p:a} cara, gota {p:a} gota, frente {p:a} frente_.",
            },
            {
              k: "ex",
              j: "certo",
              x: "Isso varia de {a:caso} {p:a} {a:caso}.",
              partes: [
                ["caso a caso", "Expressão fixa. O segundo _caso_ não traz artigo."],
                ["caso", "É masculino, então nunca aceitaria _à_. Para testar a regra de verdade, uso um par feminino: _Ficaram cara {p:a} cara_."],
              ],
            },
            {
              k: "troca",
              t: "Se a repetição fosse coincidência",
              de: "Ficaram {a:cara} {p:a} {a:cara}.",
              para: "{g:Declarou} guerra {p:à} {a:guerra}.",
              x: "Não é expressão fixa. Quem declara guerra, declara guerra **a** alguma coisa, e essa coisa é **a guerra**. Cada _guerra_ tem sua função. No masculino: _declarou guerra **ao** crime_.",
            },
          ],
          n: [
            {
              tipo: "exemplo",
              a: "“Isso depende de caso a caso”",
              d: "_Depender_ pede _do caso_. Com _caso a caso_, o verbo natural é _variar_. E _caso_ é masculino, então não testava a regra.",
            },
            {
              tipo: "faltava",
              a: "NUNCA terá crase nesse caso.",
              d: "Nunca **na expressão fixa**. _Guerra à guerra_ e _dar mais vida à vida_ levam acento.",
            },
          ],
        },
        {
          id: "pronome-indefinido-crase",
          t: "Antes e depois de pronome indefinido",
          o: [[403, 413]],
          b: [
            {
              k: "regra",
              x: "A maioria dos indefinidos não aceita artigo antes: _nenhuma, alguma, toda, cada, qualquer, ninguém_. Falta a segunda chave.",
            },
            {
              k: "ex",
              j: "certo",
              x: "No Brasil, a rota não {g:equivale} {p:a} {a:nenhuma} daquelas percorridas em outros países.",
              partes: [
                ["equivale", "Equivaler **a**. Preposição presente."],
                ["nenhuma", "Indefinido, sem artigo. No masculino: _a nenhum_, e não _ao nenhum_."],
              ],
            },
            {
              k: "ex",
              j: "certo",
              x: "É consenso que o {g:acesso} {p:a} {a:todas as informações} é fator fundamental para inclusão e transformação social.",
              partes: [
                ["acesso", "O **nome** _acesso_ pede _a_: ter acesso **a** algo."],
                ["todas", "Não aceita artigo antes."],
                ["as", "É artigo, mas vem **depois** de _todas_. A preposição ficou de um lado e o artigo do outro. Não se encostam, então não se fundem."],
              ],
            },
            {
              k: "fig",
              f: {
                tipo: "fila",
                itens: [
                  { f: "g", t: "acesso", r: "pede a" },
                  { f: "p", t: "a", r: "preposição" },
                  { f: "a", t: "todas", r: "separa" },
                  { f: "p", t: "as", r: "artigo" },
                  { f: "a", t: "informações" },
                ],
              },
              leg: "Os dois A existem, mas “todas” está no meio. Sem contato, não há crase.",
            },
            {
              k: "troca",
              t: "Se a questão tirasse só “todas”",
              de: "acesso {p:a} todas as informações",
              para: "acesso {p:às} informações",
              x: "Sem a palavra do meio, preposição e artigo se encostam e se fundem.",
            },
            {
              k: "duvida",
              q: "Quais são as exceções que o caderno citava sem listar?",
              x: "_Outra, outras_ e _demais_ aceitam artigo: _Referiu-se {p:às} outras_, _Agradeceu {p:às} demais_. Teste: _as outras chegaram_ é frase possível; _as algumas chegaram_, não.",
            },
            {
              k: "prova",
              p: "TJ-SP 2024, questão 18",
              itens: [["certo", "Esperavam que {p:a} {a:qualquer} hora…", "Indefinido antes do nome: só preposição."]],
            },
          ],
          n: [
            {
              tipo: "erro",
              a: "“Quem acessa, acessa a”",
              d: "O verbo _acessar_ não pede preposição: _acessar **o** site_. Quem pede _a_ é o **nome** _acesso_.",
            },
            {
              tipo: "erro",
              a: "“todas” já leva consigo o artigo […] implicitamente",
              d: "O artigo está escrito na frase, logo depois: todas **as**. O que impede a crase é _todas_ separar os dois A.",
            },
          ],
        },
        {
          id: "pronome-pessoal-crase",
          t: "Antes de pronome pessoal",
          o: [[415, 418]],
          b: [
            { k: "regra", x: "Antes de pronome pessoal, reto ou oblíquo, nunca há crase. Ele não aceita artigo." },
            {
              k: "ex",
              j: "certo",
              x: "{g:Referi-me} {p:a} {a:ela}.",
              partes: [["ela", "Teste: ninguém diz _a ela chegou_. O mesmo vale para _mim, ti, si, nós_. Só há a preposição de _referir-se_."]],
            },
            {
              k: "troca",
              t: "Se a questão trocasse o pronome por um nome",
              de: "{g:Referi-me} {p:a} ela.",
              para: "{g:Referi-me} {p:à} diretora.",
              x: "_A diretora chegou_ é frase possível: _diretora_ traz artigo. O verbo e a preposição não mudaram.",
            },
            {
              k: "prova",
              p: "TJ-SP 2024, questão 18",
              itens: [["certo", "O barranco dirigia {p:a} {a:ela} um sorriso irresistível…", "Pronome pessoal: sem acento."]],
            },
          ],
        },
        {
          id: "tratamento",
          t: "Antes de pronome de tratamento",
          o: [[420, 429]],
          b: [
            {
              k: "regra",
              x: "Quase nenhum aceita artigo. Testo começando uma frase com ele: se couber _a_ na frente, há segunda chave.",
            },
            {
              k: "ex",
              j: "certo",
              x: "{g:Dirigi-me} {p:a} {a:você}.",
              partes: [["você", "_A você chegou_ não existe. Só preposição. O mesmo com _Vossa Excelência, Vossa Senhoria_."]],
            },
            {
              k: "ex",
              j: "certo",
              x: "{g:Dirigi-me} {p:à} {a:senhora}.",
              partes: [["senhora", "_A senhora chegou_ existe. Preposição + artigo. O mesmo com _senhorita_."]],
              fecho: "Os dois são pronomes de tratamento. O que os separa é aceitar ou não o artigo.",
            },
          ],
        },
        {
          id: "demonstrativos-crase",
          t: "Pronomes demonstrativos",
          o: [[431, 437]],
          b: [
            {
              k: "regra",
              x: "Pode haver crase com _aquele(s), aquela(s), aquilo_ e com _a, as_ no sentido de _aquela, aquelas_. Nunca com _esta, essa, isto, isso_.",
            },
            {
              k: "ex",
              j: "certo",
              x: "{g:Agradeci} {p:àquele} {a:vizinho} bondoso.",
              partes: [
                ["Agradeci", "Agradecer a pessoa pede _a_ ({r:agradecer-perdoar-pagar})."],
                ["aquele", "Começa com A: há com que fundir."],
              ],
            },
            {
              k: "troca",
              t: "Se o demonstrativo fosse “este”",
              de: "{g:Agradeci} {p:àquele} vizinho.",
              para: "{g:Agradeci} {p:a} este vizinho.",
              x: "_Este_ começa com E. A preposição continua ali, mas não encontra outro A.",
            },
          ],
          n: [
            {
              tipo: "contradicao",
              a: "Somente terá crase nesse caso: AQUELE (a/i)(s)",
              d: "O próprio caderno traz outro caso adiante: _Fez alusão **à** de roupa verde_, em que _a_ vale _aquela_. _Mesma_ e _própria_ também aceitam artigo.",
            },
          ],
        },
        {
          id: "relativos-crase",
          t: "Pronomes relativos: à qual, a que, a quem, a cuja",
          o: [[439, 448]],
          b: [
            {
              k: "regra",
              x: "_A qual, as quais_ já trazem um A. Só falta ver se o verbo que vem **depois** pede a preposição _a_.",
            },
            {
              k: "ex",
              j: "certo",
              x: "As pessoas {p:as quais} {g:amamos} merecem nosso respeito.",
              partes: [
                ["as quais", "Retoma _as pessoas_. O _as_ faz parte do pronome."],
                ["amamos", "Quem ama, ama alguém, sem preposição. No masculino: _os homens **os** quais amamos_."],
              ],
            },
            {
              k: "ex",
              j: "certo",
              x: "A questão {p:à qual} me {g:refiro} é relevante.",
              partes: [
                ["refiro", "Quem se refere, refere-se **a**. A preposição vai para antes do relativo."],
                ["à qual", "a + a qual. No masculino: _o assunto **ao** qual me refiro_."],
              ],
            },
            {
              k: "fig",
              f: {
                tipo: "fila",
                itens: [
                  { f: "a", t: "A questão", r: "nome retomado" },
                  { f: "p", t: "à qual", r: "a + a qual" },
                  { f: "n", t: "me" },
                  { f: "g", t: "refiro", dir: "e", r: "pede a" },
                ],
                arcos: [{ de: 3, para: 1, t: "a preposição sobe para antes do relativo" }],
              },
              leg: "O gatilho está à direita. Por isso eu leio o verbo antes de decidir o acento.",
            },
            {
              k: "p",
              x: "_Que, quem_ e _cuja_ não trazem artigo, então ficam só com a preposição: _a causa {p:a} que me dedico_, _a pessoa {p:a} quem me refiro_, _a autora {p:a} cuja obra me refiro_.",
            },
            {
              k: "duvida",
              q: "Já vi “à que” escrito. Está errado?",
              x: "Pode estar certo. Em _Refiro-me {p:à} que chegou_, esse _a_ vale _aquela_. É demonstrativo, e a fusão acontece com ele. O _que_ continua sem artigo. Ver {r:antes-que-de}.",
            },
          ],
          n: [
            {
              tipo: "faltava",
              a: "Só haverá crase se o termo consequente exigir crase",
              d: "O verbo não exige crase. Ele exige a **preposição _a_**; a crase é o resultado.",
            },
          ],
        },
        {
          id: "possessivo",
          t: "Pronome possessivo feminino",
          o: [[450, 470], [546, 567]],
          b: [
            { k: "caso", x: "No singular, com o nome escrito: facultativa" },
            {
              k: "p",
              x: "O artigo antes de possessivo é opcional: _minha casa_ ou _a minha casa_. Se a segunda chave é opcional, a crase também é.",
            },
            {
              k: "ex",
              j: "duas",
              x: "{g:Referiu-se} {p:à} {a:sua ideia}. {g:Referiu-se} {p:a} {a:sua ideia}.",
              partes: [
                ["à sua ideia", "Usei o artigo."],
                ["a sua ideia", "Não usei. Só preposição."],
              ],
              fecho: "O sentido é o mesmo: alguém fez referência à ideia. A escolha é de estilo.",
            },
            {
              k: "duvida",
              q: "Sem acento, “a sua ideia” não viraria o sujeito, como se a ideia tivesse se referido a algo?",
              x: "Não nessa frase. _Referir-se_ precisa de um complemento com _a_. Se _a sua ideia_ fosse o sujeito, faltaria dizer a que ela se referiu.",
            },
            { k: "caso", x: "No singular, com o nome escondido: obrigatória" },
            {
              k: "ex",
              j: "certo",
              x: "Minha atitude foi {g:semelhante} {p:à} {a:sua}.",
              partes: [
                ["semelhante", "Semelhante **a**. Preposição."],
                ["à sua", "à sua [[atitude]]. Sozinho, o possessivo não dispensa o artigo. No masculino: _Meu gesto foi semelhante **ao** seu_."],
              ],
            },
            { k: "caso", x: "No plural: a grafia mostra a escolha" },
            {
              k: "tabela",
              cab: ["Forma", "O que há ali", "Julgamento"],
              lin: [
                ["_Referiu-se {p:a} suas ideias_", "só preposição", "Correto"],
                ["_Referiu-se {p:às} suas ideias_", "preposição + artigo _as_", "Correto"],
                ["_Referiu-se {p:as} suas ideias_", "só artigo; falta a preposição que o verbo pede", "Errado"],
                ["_Referiu-se {p:à} suas ideias_", "artigo no singular com nome no plural", "Errado"],
              ],
            },
            {
              k: "p",
              x: "Note que a escolha do artigo continua livre no plural. O que não é livre é a forma: _a_ sozinho nunca leva acento, e _as_ aqui sempre leva.",
            },
          ],
          n: [
            {
              tipo: "contradicao",
              a: "“Referiu-se a sua ideia”: a ideia dele se referiu a algo",
              d: "Mais adiante o caderno diz que o sentido é o mesmo nas duas formas. É a segunda anotação que está **certa**.",
              q: "Bechara; Cunha & Cintra; Cegalla",
            },
            {
              tipo: "exemplo",
              a: "PLURAL: “Referiu-se a sua ideia; (É proibido…)”",
              d: "O exemplo estava no singular dentro da regra do plural. O certo é _a **suas ideias**_, como na outra anotação.",
            },
            {
              tipo: "faltava",
              a: "Será obrigatório ou proibido",
              d: "O artigo é opcional também no plural. A escolha só fica visível na escrita: _a suas_ ou _às suas_.",
            },
          ],
        },
        {
          id: "numerais-crase",
          t: "Antes de numerais",
          o: [[473, 476]],
          b: [
            {
              k: "regra",
              x: "Número **cardinal** (_dois, 7%_) costuma vir sem artigo, então não há crase. Número **ordinal** feminino (_primeira, segunda_) aceita artigo, então pode haver.",
            },
            {
              k: "ex",
              j: "certo",
              x: "O índice {g:foi} {p:a} {a:7%}, acima do registrado no ano anterior.",
              partes: [["7%", "Cardinal, sem artigo. Só a preposição de _ir a_."]],
            },
            {
              k: "ex",
              j: "certo",
              x: "{g:Entregaram} o prêmio {p:à} {a:primeira} colocada.",
              partes: [["primeira", "Ordinal feminino: _a primeira colocada chegou_. Traz artigo. No masculino: _**ao** primeiro colocado_."]],
            },
            {
              k: "duvida",
              q: "Cardinal nunca tem crase?",
              x: "Tem quando a palavra que ele acompanha está determinada: _{g:Referiu-se} {p:às} duas irmãs_, ou seja, àquelas duas de quem já falei. E tem nas horas ({r:horas}).",
            },
          ],
          n: [
            {
              tipo: "erro",
              a: "ANTES DE NÚMEROS ORDINAIS E CARDINAIS: não haverá crase",
              d: "Com **ordinal** feminino pode haver: _à primeira vista_, _à segunda colocada_.",
            },
            {
              tipo: "exemplo",
              a: "“Foi a 7% do que no anterior”",
              d: "A frase estava truncada: _do que_ pedia uma comparação. Completei.",
            },
          ],
        },
        {
          id: "depois-de-preposicao",
          t: "Depois de outra preposição",
          o: [[478, 481]],
          b: [
            { k: "regra", x: "Depois de outra preposição não se usa crase. A vaga da preposição _a_ já está ocupada." },
            {
              k: "ex",
              j: "certo",
              x: "Falou {g:sobre} {p:as} {a:coisas} da casa.",
              partes: [
                ["sobre", "Já é a preposição que liga _falou_ a _coisas_. A vaga está ocupada."],
                ["as", "Só artigo. Falta o outro A."],
              ],
              fecho: "O mesmo com _perante {p:a} juíza, contra {p:a} parede, desde {p:as} 8h, para {p:a} escola_.",
            },
            {
              k: "duvida",
              q: "Alguma preposição foge disso?",
              x: "_Até_. Ela aceita um _a_ junto de si, e por isso há duas grafias. Ver {r:ate-e-apos}.",
            },
          ],
        },
        {
          id: "nomes-de-lugar",
          t: "Antes de nome de lugar",
          o: [[483, 499]],
          b: [
            {
              k: "regra",
              x: "Para saber se o lugar traz artigo, faço a volta. **Volto da**: traz artigo. **Volto de**: não traz. Depois confiro se o verbo da questão pede _a_.",
            },
            {
              k: "tabela",
              cab: ["Lugar", "Volta", "Resultado"],
              lin: [
                ["Com artigo: Bahia", "volto **da** Bahia", "_{g:Voltou} {p:à} Bahia depois de anos._"],
                ["Sem artigo: Belo Horizonte", "volto **de** Belo Horizonte", "_{g:Retornou} {p:a} Belo Horizonte no fim do dia._"],
                ["Sem artigo, mas especificado: Brasília das discussões", "volto **da** Brasília das discussões", "_{g:Voltou} {p:à} Brasília das discussões._"],
              ],
            },
            {
              k: "p",
              x: "Em _Retornou a Belo Horizonte no fim do dia_, _no fim do dia_ diz quando. É tempo, não especifica a cidade. E o _a_ é preposição de direção: _retornar_ é intransitivo, mas o lugar para onde se volta vem com _a_. Em _Brasília das discussões_, _das discussões_ diz de qual Brasília se fala, e é isso que cria o artigo.",
            },
            {
              k: "ex",
              j: "certo",
              x: "Amava {p:a} {a:Paris} das luzes.",
              partes: [
                ["Paris das luzes", "Especificada, então traz artigo: volto **da** Paris das luzes. Segunda chave presente."],
                ["Amava", "Quem ama, ama algo, sem preposição. Primeira chave ausente. _A Paris das luzes_ é objeto direto."],
              ],
              fecho: "O artigo está ali, mas sozinho. Sem crase.",
            },
            {
              k: "fig",
              f: { tipo: "quadro" },
              leg: "As quatro combinações possíveis. Só uma casa do quadro tem os dois A.",
            },
          ],
          n: [
            {
              tipo: "erro",
              a: "Nomes neutros especificados, aceitam crase (à – de)",
              d: "A volta deles é com **da**: _volto da Brasília das discussões_. É esse _da_ que prova o artigo.",
            },
            {
              tipo: "grafia",
              a: "Nomes neutros",
              d: "Português não tem gênero neutro. São nomes de lugar **que não usam artigo**.",
            },
            {
              tipo: "exemplo",
              a: "Paris “não está funcionando como um modo ou uma maneira de amar”",
              d: "Verdade, mas não é isso que decide. O que falta é a preposição, pois _amar_ não pede _a_.",
            },
          ],
        },
        {
          id: "antes-que-de",
          t: "Antes de QUE e de DE",
          o: [[503, 512]],
          b: [
            {
              k: "regra",
              x: "Há crase quando duas coisas aparecem juntas: esse _a_ vale **aquela** (ou esconde um nome feminino), **e** o termo anterior pede a preposição _a_.",
            },
            {
              k: "ex",
              j: "certo",
              x: "{g:Conhecia} {p:a} que estava de branco.",
              partes: [
                ["a", "Vale _aquela_: conhecia **aquela** que estava de branco."],
                ["Conhecia", "Quem conhece, conhece alguém, sem preposição. Falta a outra chave, então não há crase."],
              ],
            },
            {
              k: "ex",
              j: "certo",
              x: "Fez {g:alusão} {p:à} de roupa verde.",
              partes: [
                ["alusão", "Alusão **a** alguém. Preposição presente."],
                ["à", "a + a [[aquela]] de roupa verde."],
              ],
            },
            {
              k: "ex",
              j: "certo",
              x: "Sua ideia é {g:semelhante} {p:à} de outra moça.",
              partes: [
                ["semelhante", "Semelhante **a**. Preposição presente."],
                ["à", "à [[ideia]] de outra moça. No masculino: _Seu plano é semelhante **ao** de outra moça_."],
              ],
            },
            {
              k: "prova",
              p: "TJ-SP 2024, questão 24",
              itens: [["certo", "A relação cultural luso-japonesa não é {g:similar} {p:à} estabelecida…", "Similar **a** + a [[relação cultural]] estabelecida. É a mesma estrutura do exemplo da ideia."]],
            },
          ],
        },
        {
          id: "mopss",
          t: "Mesma, outra, própria, senhora, senhorita (MOPSS)",
          o: [[516, 521]],
          b: [
            {
              k: "mnemo",
              s: "MOPSS",
              partes: [
                ["M", "**m**esma"],
                ["O", "**o**utra"],
                ["P", "**p**rópria"],
                ["S", "**s**enhora"],
                ["S", "**s**enhorita"],
              ],
              falha: "Aceitar artigo é só metade. _Vi {p:a} outra moça_ não tem crase, porque _ver_ não pede _a_.",
            },
            {
              k: "ex",
              j: "certo",
              x: "{g:Referiu-se} ao outro rapaz e {p:à} {a:outra} moça.",
              partes: [
                ["Referiu-se", "Rege os dois complementos: ao outro rapaz e [[referiu-se]] à outra moça."],
                ["ao outro", "Mostra que há preposição + artigo no masculino."],
                ["à outra", "A mesma estrutura no feminino."],
              ],
            },
          ],
          n: [
            {
              tipo: "grafia",
              a: "não esteja ao lado da crase, ela está regendo-a",
              d: "Quem rege é **ele**, o verbo, e rege o complemento. A crase é só o resultado.",
            },
          ],
        },
      ],
    },
    {
      t: "Crase facultativa e mudança de sentido",
      sub: "Facultativa é a que posso pôr ou tirar sem mudar o sentido. As outras só parecem facultativas.",
      o: [[535, 535]],
      topicos: [
        {
          id: "acento-muda-sentido",
          t: "Quando o acento muda o sentido",
          o: [[537, 543]],
          b: [
            {
              k: "regra",
              x: "Pergunto ao verbo. Se o trecho responde **quem?**, é sujeito e não leva acento. Se responde **quando?** ou **como?**, é circunstância e leva.",
            },
            {
              k: "tabela",
              cab: ["Frase", "Pergunta que ela responde", "Sentido"],
              lin: [
                ["_Chegou {p:a} noite._", "Quem chegou? A noite.", "Anoiteceu."],
                ["_Chegou {p:à} noite._", "Quando [[alguém]] chegou? À noite.", "Alguém chegou no período da noite."],
                ["_Saiu {p:a} francesa._", "Quem saiu? A francesa.", "A mulher francesa saiu."],
                ["_Saiu {p:à} francesa._", "Como saiu? À francesa.", "Saiu sem se despedir, [[à moda]] francesa."],
              ],
            },
            {
              k: "duvida",
              q: "Se as duas grafias existem, a crase não é facultativa?",
              x: "Não. Cada sentido tem uma grafia só. Facultativo seria trocar sem mudar nada, como no possessivo ({r:possessivo}).",
            },
          ],
          n: [
            {
              tipo: "erro",
              a: "CRASE FACULTATIVA: MUDANÇA DE SENTIDO",
              d: "Se muda o sentido, não é facultativa. É obrigatória para um sentido e proibida para o outro.",
            },
          ],
        },
        {
          id: "ate-e-apos",
          t: "Depois de ATÉ e de APÓS",
          o: [[570, 585]],
          b: [
            { k: "regra", x: "**Até** + palavra feminina: crase facultativa. **Após** + palavra feminina: crase proibida." },
            {
              k: "ex",
              j: "duas",
              x: "Foi {g:até} {p:a} sala. Foi {g:até} {p:à} sala.",
              partes: [
                ["até a", "_Até_ sozinha como preposição + artigo _a_."],
                ["até à", "_Até a_ como locução + artigo _a_. O sentido é o mesmo."],
              ],
            },
            { k: "ex", j: "duas", x: "Vou {g:até} {p:a} farmácia. Vou {g:até} {p:à} farmácia." },
            {
              k: "ex",
              j: "certo",
              x: "Volto {g:após} {p:a} aula.",
              partes: [["após", "Preposição que não aceita outro _a_ junto. Depois dela só sobra o artigo."]],
            },
            { k: "ex", j: "errado", x: "Volto {g:após} {p:à} aula." },
            {
              k: "duvida",
              q: "Todo “até” permite as duas formas?",
              x: "Não. Em _Até {p:a} professora riu_, _até_ quer dizer **inclusive**. Não é preposição, e _a professora_ é o sujeito. Sem acento.",
            },
          ],
          n: [
            {
              tipo: "contradicao",
              a: "DEPOIS DA PREPOSIÇÃO “ATÉ” ou “APÓS”: É facultativo",
              d: "Só com **até**. Logo abaixo, o próprio caderno marca _após à aula_ como errado, e está certo ao fazer isso.",
            },
          ],
        },
        {
          id: "nome-proprio-feminino",
          t: "Antes de nome próprio feminino",
          o: [[588, 601]],
          b: [
            {
              k: "regra",
              x: "O artigo antes de nome de pessoa é opcional e soa familiar: _Ana chegou_, _a Ana chegou_. Se a segunda chave é opcional, a crase também é.",
            },
            { k: "ex", j: "duas", x: "{g:Refiro-me} {p:a} {a:Ana}. {g:Refiro-me} {p:à} {a:Ana}." },
            { k: "caso", x: "Quando a frase dá uma pista da relação" },
            {
              k: "ex",
              x: "{g:Refiro-me} {p:à} {a:Ana}, minha melhor amiga.",
              partes: [["minha melhor amiga", "Pista de intimidade. O artigo, e com ele a crase, combina com o tom."]],
            },
            {
              k: "ex",
              x: "{g:Refiro-me} {p:a} {a:Ana}, uma moradora de rua.",
              partes: [["uma moradora de rua", "Pista de distância: apresento alguém que não conheço. Sem artigo combina melhor."]],
            },
            { k: "caso", x: "Com nome completo" },
            {
              k: "ex",
              j: "certo",
              x: "{g:Refiro-me} {p:a} {a:Rachel de Queiroz}.",
              partes: [["Rachel de Queiroz", "Nome e sobrenome, em tratamento formal. O uso padrão é sem artigo, portanto sem crase."]],
            },
            {
              k: "duvida",
              q: "Então sobrenome proíbe sempre?",
              x: "É a regra geral. Mas, se o nome vier especificado, o artigo pode voltar: _Refiro-me {p:à} Elis Regina dos festivais_. É o mesmo efeito de _Brasília das discussões_.",
            },
          ],
          n: [
            {
              tipo: "faltava",
              a: "de intimidade será com crase, de distanciamento, sem crase",
              d: "É tendência de estilo, não obrigação. A gramática trata o artigo com nome de pessoa como opcional.",
              q: "Cegalla; Cunha & Cintra",
            },
            {
              tipo: "faltava",
              a: "Se tiver sobrenome, será proibido",
              d: "Vale para o nome completo em tom formal. Com especificador, o artigo reaparece.",
            },
          ],
        },
      ],
    },
  ],
};
