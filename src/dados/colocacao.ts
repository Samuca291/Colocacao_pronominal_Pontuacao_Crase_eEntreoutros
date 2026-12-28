import type { Capitulo } from "./tipos";

export const colocacao: Capitulo = {
  id: "colocacao",
  t: "Colocação pronominal",
  curto: "Colocação pronominal",
  pergunta: "O pronome vai antes, no meio ou depois do verbo?",
  o: [[45, 45]],
  abre: [
    {
      k: "fig",
      f: {
        tipo: "decisao",
        passos: [
          { q: "Há palavra atrativa antes do verbo, sem vírgula no meio?", r: "próclise", n: "pronome antes" },
          { q: "O verbo está no futuro do presente ou do pretérito?", r: "mesóclise", n: "pronome no meio" },
          { q: "O verbo abre a oração?", r: "ênclise", n: "pronome depois" },
        ],
        fim: { q: "Sobrou um sujeito comum antes do verbo", r: "livre", n: "antes ou depois" },
      },
      leg: "Pergunto nesta ordem e paro no primeiro sim. No futuro com sujeito antes do verbo, a próclise também vale.",
    },
  ],
  grupos: [
    {
      topicos: [
        {
          id: "o-que-e-colocacao",
          t: "O que é colocação pronominal",
          o: [[47, 48]],
          b: [
            {
              k: "p",
              x: "É o estudo do lugar que o pronome oblíquo átono ocupa em relação ao **verbo**: antes, no meio ou depois. Ela decide a posição de um pronome que já está na frase. Não decide se a frase precisa dele.",
            },
            {
              k: "p",
              x: "Para isso, preciso reconhecer os átonos: {p:me}, {p:te}, {p:se}, {p:o(s)}, {p:a(s)}, {p:lhe(s)}, {p:nos}, {p:vos}. Átono quer dizer sem força própria na fala, ou seja, ele se apoia no verbo.",
            },
            {
              k: "ex",
              x: "Ela {p:me} {a:viu} e sorriu para mim.",
              partes: [
                ["me", "Átono. Está apoiado em _viu_, então a pergunta do capítulo vale para ele."],
                ["mim", "Tônico, preso à preposição _para_. Próclise, mesóclise e ênclise não se aplicam."],
              ],
            },
          ],
          n: [
            {
              tipo: "faltava",
              a: "posição adequada do pronome oblíquo átono em uma oração",
              d: "Posição em relação ao **verbo**. Sem dizer isso, não sei o que olhar primeiro.",
            },
          ],
        },
        {
          id: "ordem-de-decisao",
          t: "Próclise, mesóclise, ênclise: em que ordem decidir",
          o: [[50, 51]],
          b: [
            {
              k: "p",
              x: "**Próclise** é o pronome antes do verbo. **Mesóclise** é o pronome no meio do verbo. **Ênclise** é o pronome depois do verbo.",
            },
            {
              k: "regra",
              x: "A próclise tem prioridade quando existe algo que a obrigue. A decisão segue três passos:",
              passos: [
                "Procuro uma palavra atrativa antes do verbo, sem pausa entre os dois. Achei: próclise.",
                "Não achei: olho o tempo do verbo. Futuro do presente ou do pretérito: mesóclise.",
                "Nenhum dos dois casos: ênclise.",
              ],
            },
            {
              k: "p",
              x: "A particularidade da ênclise é dupla. Ela é a posição de base: Cunha & Cintra a chamam de posição lógica, normal, já que o pronome é complemento e complemento vem depois do verbo. Mas ela tem duas portas fechadas, o **futuro** e o **particípio**.",
            },
            {
              k: "duvida",
              q: "Posso decidir pela posição que “encaixa bem” no ouvido?",
              x: "Não em prova. O ouvido brasileiro prefere próclise em quase tudo, inclusive onde a norma a recusa, como em _Me falaram_. O que decide é verificável: atrativo, tempo do verbo, início de oração.",
            },
          ],
          n: [
            {
              tipo: "faltava",
              a: "caso não se encaixar bem na frase virá a mesóclise e assim por diante",
              d: "O critério é ter ou não palavra atrativa, e depois o tempo do verbo. “Encaixar bem” não dá para conferir.",
            },
            {
              tipo: "faltava",
              a: "a ênclise tem uma particularidade",
              d: "O caderno não dizia qual: é a posição de base, e é proibida no futuro e no particípio.",
              q: "Cunha & Cintra; Bechara",
            },
          ],
        },
        {
          id: "posicao-livre",
          t: "Quando o pronome pode ficar antes ou depois",
          o: [[55, 60]],
          b: [
            {
              k: "regra",
              x: "A posição é facultativa quando nada atrai o pronome e nada proíbe a ênclise. Confiro três ausências:",
              passos: [
                "Não há palavra atrativa antes do verbo.",
                "O verbo não abre a oração: existe um sujeito antes dele.",
                "O verbo não está no futuro nem no particípio.",
              ],
            },
            {
              k: "ex",
              j: "duas",
              x: "As unidades habitacionais {p:se} {a:tornaram} mais compactas.",
              partes: [
                ["As unidades habitacionais", "Sujeito com substantivo. Vem antes do verbo, mas não atrai pronome."],
                ["se", "Pronome átono, apoiado em _tornaram_."],
                ["tornaram", "Verbo da oração, no pretérito perfeito. Não é futuro nem particípio, então aceita pronome depois."],
              ],
              fecho: "Portanto também está certo _As unidades habitacionais {a:tornaram}-{p:se} mais compactas_. O sentido não muda.",
            },
            {
              k: "fig",
              f: {
                tipo: "fila",
                itens: [
                  { f: "n", t: "As unidades…", r: "sujeito, não atrai" },
                  { f: "p", t: "se", r: "antes" },
                  { f: "a", t: "tornaram", r: "verbo" },
                  { f: "p", t: "se", r: "depois", e: "pode" },
                ],
                arcos: [{ de: 1, para: 3, dupla: true, t: "vai e volta sem mudar o sentido", c: "p" }],
              },
              leg: "Sem gatilho na frase, a peça circula entre as duas vagas.",
            },
            {
              k: "troca",
              t: "Se a questão trocasse só o sujeito",
              de: "As unidades {p:se} tornaram mais compactas.",
              para: "{g:Todas} {p:se} tornaram mais compactas.",
              x: "_Todas_ é pronome indefinido e atrai. O verbo e o pronome continuam iguais; mudou quem está na frente. Em prova, agora só cabe a próclise.",
            },
            {
              k: "duvida",
              q: "Por mais que eu veja um pronome antes do verbo, ele sempre atrai?",
              x: "Depende do tipo. _Ele {p:se} calou_ e _Ele calou-{p:se}_ convivem, pois pronome pessoal reto não atrai. Atraem o relativo, o indefinido, o interrogativo e _isto, isso, aquilo_.",
            },
            {
              k: "prova",
              p: "TJ-SP 2021, questão 15",
              itens: [
                ["certo", "… o seu homem dedica-{p:se} a essa missão.", "Sujeito com substantivo e nenhum atrativo: a ênclise foi a resposta."],
              ],
            },
          ],
          n: [
            {
              tipo: "erro",
              a: "não deve ter nenhum pronome, adjetivo, palavras negativas que atraem",
              d: "Quem atrai é o **advérbio**. Adjetivo não atrai pronome.",
              q: "Cunha & Cintra e Bechara falam em advérbios e palavras negativas.",
            },
            {
              tipo: "erro",
              a: "nenhum pronome",
              d: "Só alguns tipos atraem. _Ele_, _ela_, _nós_ deixam a posição livre.",
            },
            {
              tipo: "faltava",
              a: "Não é precedido nem de preposição ou de pronomes que atraem",
              d: "Faltavam as condições que pesam mais: o verbo não abre a oração e não está no futuro nem no particípio.",
            },
          ],
        },
        {
          id: "nao-abre-oracao",
          t: "Pronome átono não abre oração",
          o: [[64, 70]],
          b: [
            {
              k: "regra",
              x: "O pronome átono se apoia no verbo. No começo da frase não há nada antes dele em que se apoiar, então a norma o manda para depois.",
            },
            {
              k: "ex",
              j: "errado",
              x: "{p:Me} {a:falaram} que isso estava assim.",
              partes: [["Me", "Primeira palavra da frase e pronome átono: é essa combinação que a norma recusa."]],
            },
            {
              k: "ex",
              j: "certo",
              x: "{a:Falaram}-{p:me} que isso estava assim.",
              partes: [
                ["Falaram", "Verbo no passado, abre a oração. Aceita pronome depois."],
                ["me", "O mesmo pronome, com o mesmo sentido. Mudou só o lugar."],
              ],
            },
            {
              k: "troca",
              t: "Se a questão pusesse uma palavra na frente",
              de: "{a:Falaram}-{p:me} que isso estava assim.",
              para: "{g:Ontem} {p:me} {a:falaram} que isso estava assim.",
              x: "O pronome deixou de ser o primeiro, e _ontem_ é advérbio, ou seja, atrai. O que era proibido na abertura passou a ser a forma pedida.",
            },
            {
              k: "limite",
              x: "Bechara formula a regra para o início de **período**. Quem adota o critério de **oração** estende a proibição ao que vem depois de uma pausa. Em prova, uso o critério mais rígido, que satisfaz os dois. Ver {r:depois-da-virgula}.",
            },
          ],
          n: [
            {
              tipo: "exemplo",
              a: "“me falaram que isso estava assim” / “Falaram-me que já estava assim”",
              d: "As duas frases tinham finais diferentes. Igualei o final para sobrar uma diferença só: a posição do _me_.",
            },
          ],
        },
        {
          id: "palavras-atrativas",
          t: "Palavras que atraem o pronome (lista e mnemônicos)",
          o: [[29, 41], [145, 145]],
          b: [
            {
              k: "p",
              x: "Atrair é puxar para antes do verbo um pronome que ficaria depois. Estas são as palavras que fazem isso:",
            },
            {
              k: "tabela",
              cab: ["Quem atrai", "Exemplo", "O que conferir"],
              lin: [
                ["Palavra negativa", "_{g:Nada} {p:me} faz sair_", "Sem vírgula antes do verbo"],
                ["Advérbio e locução adverbial", "_{g:Às vezes} {p:nos} deixa_", "Sem vírgula antes do verbo"],
                ["Pronome indefinido", "_{g:Todos} {p:se} comoveram_", "_todos, alguém, tudo, outro_"],
                ["Pronome relativo", "_o homem {g:que} {p:me} viu_", "Troca por _o qual_"],
                ["Pronome demonstrativo", "_{g:Isso} {p:me} alegra_", "_isto, isso, aquilo_"],
                ["Palavra interrogativa", "_{g:Quem} {p:me} chamou?_", "Abre a pergunta"],
                ["Conjunção subordinativa", "_{g:conforme} {p:lhe} avisaram_", "Inclui a integrante _que_"],
                ["EM + gerúndio", "_{g:Em} {p:se} tratando_", "Só a preposição _em_"],
                ["Frase exclamativa ou de desejo", "_{g:Deus} {p:nos} dê forças_", "Algo antes do verbo"],
              ],
            },
            {
              k: "mnemo",
              s: "Advérbio · Pronome INREDE · PREGE · COSU",
              partes: [
                ["IN RE DE", "pronome **in**definido, **re**lativo, **de**monstrativo"],
                ["PRE GE", "**pre**posição _em_ + **ge**rúndio"],
                ["CO SU", "**co**njunção **su**bordinativa"],
              ],
              falha: "Não lembra palavras negativas, interrogativas nem frases de desejo.",
            },
            {
              k: "mnemo",
              s: "SUCO · LA · PRID · PN · PG",
              partes: [
                ["SU CO", "**su**bordinativa, **co**njunção"],
                ["LA", "**l**ocução **a**dverbial (e o advérbio sozinho)"],
                ["PR I D", "**p**ronome **r**elativo, **i**ndefinido, **d**emonstrativo"],
                ["PN", "**p**alavra **n**egativa"],
                ["PG", "**p**reposição _em_ + **g**erúndio"],
              ],
              falha: "Também deixa de fora interrogativas e frases de desejo. PG engana: com qualquer preposição que não seja _em_, não funciona.",
            },
          ],
          n: [
            {
              tipo: "faltava",
              a: "Preposição + gerúndio",
              d: "Só a preposição **em**. Dizer “preposição” no geral abre a porta para casos que não atraem.",
              q: "Cunha & Cintra; Bechara",
            },
            {
              tipo: "faltava",
              a: "lista de atrativas sem palavras negativas nem interrogativas",
              d: "Entraram as duas. São das mais cobradas.",
            },
            {
              tipo: "faltava",
              a: "SUCO - LA – PRIDPNPG",
              d: "O caderno não decodificava as letras. A leitura ao lado é a que fecha com a lista dele.",
            },
            {
              tipo: "grafia",
              a: "Conjunção subordinada",
              d: "Conjunção **subordinativa**. Subordinada é a oração que ela abre.",
            },
          ],
        },
      ],
    },
    {
      t: "Próclise",
      sub: "O pronome fica antes do verbo.",
      o: [[74, 75]],
      topicos: [
        {
          id: "negativas-e-adverbios",
          t: "Palavra negativa ou advérbio antes do verbo",
          o: [[77, 95]],
          b: [
            {
              k: "regra",
              x: "Palavra negativa ou advérbio que venha **antes** do verbo, **sem pausa**, puxa o pronome para antes do verbo. Confiro três coisas:",
              passos: ["Existe pronome átono na frase?", "A palavra negativa ou o advérbio vem antes do verbo?", "Não há vírgula entre os dois?"],
            },
            {
              k: "ex",
              j: "certo",
              x: "{g:Nada} {p:me} {a:faz} querer sair dessa cama.",
              partes: [
                ["Nada", "Palavra negativa (pronome indefinido, na classe). Vem antes do verbo e sem vírgula."],
                ["me", "Pronome átono. Ficaria depois do verbo; a atração o traz para antes."],
                ["faz", "Verbo da oração. É ele que pede o _me_; _nada_ só define o lugar."],
              ],
              fecho: "_Nada faz-me querer sair_ sai da norma, pois ignora a palavra que atrai.",
            },
            {
              k: "fig",
              f: {
                tipo: "fila",
                itens: [
                  { f: "g", t: "Nada", r: "atrai" },
                  { f: "p", t: "me", r: "próclise" },
                  { f: "a", t: "faz", r: "verbo" },
                  { f: "s", e: "nao", r: "vaga de base" },
                ],
                arcos: [{ de: 3, para: 1, t: "a atração traz para antes" }],
              },
              leg: "A ênclise é a vaga de base. O gatilho tira a peça de lá e a põe antes do verbo.",
            },
            {
              k: "ex",
              j: "certo",
              x: "Ele {g:sempre} {p:me} {a:ajuda} em casa.",
              partes: [
                ["sempre", "Advérbio de tempo, logo antes do verbo."],
                ["me", "Complemento de _ajuda_ (quem ajuda, ajuda alguém). Fica antes por causa de _sempre_: é próclise."],
                ["ajuda", "Verbo da oração."],
              ],
            },
            {
              k: "ex",
              j: "certo",
              x: "{g:Ontem} {p:me} {a:disseram} que havia greve hoje.",
              partes: [["Ontem", "Advérbio de tempo sem vírgula: atrai."]],
            },
            {
              k: "ex",
              j: "certo",
              x: "{g:Às vezes} {p:nos} {a:deixa} falando sozinhos.",
              partes: [
                ["Às vezes", "Duas palavras com valor de um advérbio, ou seja, locução adverbial. Atrai do mesmo jeito. Leva acento grave por ser locução feminina ({r:locucoes-femininas})."],
                ["deixa", "O sujeito está escondido: [[ele]] nos deixa."],
              ],
            },
            {
              k: "troca",
              t: "Se a questão pusesse só uma vírgula",
              de: "{g:Ontem} {p:me} {a:disseram} que havia greve hoje.",
              para: "Ontem, {a:disseram}-{p:me} que havia greve hoje.",
              x: "A pausa corta a atração. Depois dela, o verbo passa a abrir o trecho e o pronome vai para depois. O sentido não muda.",
            },
            {
              k: "duvida",
              q: "Todo advérbio exige um pronome átono?",
              x: "Não. _Ele sempre ajuda em casa_ está completa sem pronome. O advérbio só decide o lugar quando o pronome existe.",
            },
          ],
          n: [
            {
              tipo: "erro",
              a: "todos os advérbios necessitam de pronome oblíquo átono",
              d: "Advérbio não exige pronome. Ele atrai o pronome que o verbo já pediu.",
            },
            {
              tipo: "erro",
              a: "a palavra negativa (nada) necessitava do pronome",
              d: "Quem pede o _me_ é o verbo _faz_. _Nada_ só o coloca antes.",
            },
            {
              tipo: "faltava",
              a: "Qualquer advérbio […] que estiver antes do verbo",
              d: "Antes do verbo **e sem pausa**. Com vírgula, a atração se perde.",
              q: "Cunha & Cintra; Bechara",
            },
            {
              tipo: "grafia",
              a: "adverbios · expressão negação · por contado · ante do verbo",
              d: "advérbios · **expressam** negação · **por conta do** · **antes** do verbo",
            },
          ],
        },
        {
          id: "desejo-e-exclamacao",
          t: "Frases de desejo (optativas) e exclamações",
          o: [[98, 101], [202, 208]],
          b: [
            {
              k: "p",
              x: "**Optativa** é a frase que exprime desejo. **Exclamativa** é a que exprime espanto ou ênfase com palavra como _quanto_ ou _como_.",
            },
            {
              k: "regra",
              x: "Nas duas, o pronome vem **antes** do verbo. Na frase de desejo, isso vale enquanto houver algo antes do verbo: o sujeito, _que_ ou _oxalá_.",
            },
            {
              k: "ex",
              j: "certo",
              x: "{g:Que} bons ventos {p:o} {a:levem}.",
              partes: [
                ["Que", "Abre a frase de desejo e atrai."],
                ["bons ventos", "Sujeito de _levem_, também antes do verbo."],
                ["o", "Pronome átono: levem você, ou ele."],
                ["levem", "Verbo no subjuntivo, que aqui exprime desejo."],
              ],
              fecho: "Não poderia ser _Que bons ventos levem-no_. A frase é optativa e já tem _que_ na frente.",
            },
            { k: "ex", j: "certo", x: "{g:Oxalá} {p:me} {a:dês} a boa notícia." },
            {
              k: "ex",
              j: "certo",
              x: "{g:Deus} {p:nos} {a:dê} forças.",
              partes: [["Deus", "Sujeito antes do verbo. Sozinho, um sujeito comum não obriga a próclise; quem obriga é o valor de desejo da frase."]],
            },
            {
              k: "ex",
              j: "certo",
              x: "{g:Quanto} {p:se} {a:arrisca} por tão pouco!",
              partes: [["Quanto", "Palavra exclamativa. Exemplo acrescentado, pois o caderno citava as exclamativas sem mostrar nenhuma."]],
            },
            {
              k: "troca",
              t: "Se a frase de desejo começasse pelo verbo",
              de: "{g:Deus} {p:me} {a:valha}!",
              para: "{a:Valha}-{p:me} Deus!",
              x: "Continua sendo desejo. Só que o verbo abriu a frase, e pronome átono não abre oração. Fica depois. Por isso “optativa sempre tem próclise” também falha se eu não olhar o que vem antes do verbo.",
            },
          ],
          n: [
            {
              tipo: "contradicao",
              a: "ORAÇÃO OPTATIVA: […] Sempre terá ênclise.",
              d: "É **próclise**. O próprio exemplo do caderno mostra o pronome antes: _o levem_.",
              q: "Cunha & Cintra; Bechara (verbo no subjuntivo e sujeito antes dele)",
            },
          ],
        },
        {
          id: "conjuncao-integrante",
          t: "Conjunção integrante",
          o: [[103, 105]],
          b: [
            {
              k: "p",
              x: "Conjunção integrante é o _que_ ou o _se_ que abre uma oração trocável por **isso**. É um tipo de conjunção subordinativa, portanto atrai o pronome.",
            },
            {
              k: "ex",
              j: "certo",
              x: "É fato {g:que} {p:se} {a:dedicam} minutos dos telejornais do mundo, quando a academia sueca anuncia os vencedores do Nobel.",
              partes: [
                ["que", "Troco a oração inteira por _isso_: É fato [[isso]]. Deu certo, então é integrante."],
                ["se", "Pronome que marca a voz passiva: minutos **são dedicados**."],
                ["dedicam", "Está no plural porque o sujeito é _minutos_."],
              ],
              fecho: "Aqui o _se_ fica antes de _dedicam_ porque _que_ abre a oração e atrai.",
            },
            {
              k: "troca",
              t: "Se a questão tirasse só “É fato que”",
              de: "É fato {g:que} {p:se} {a:dedicam} minutos dos telejornais.",
              para: "{a:Dedicam}-{p:se} minutos dos telejornais.",
              x: "Sem o _que_, o verbo abre a frase. O _se_ continua o mesmo pronome, com a mesma função, mas agora só cabe depois.",
            },
            {
              k: "duvida",
              q: "Preciso saber se o “que” é integrante ou relativo?",
              x: "Para colocar o pronome, não: os dois atraem. Para analisar a oração, sim. O relativo troca por _o qual_; o integrante, junto com a oração, troca por _isso_.",
            },
          ],
          n: [
            {
              tipo: "faltava",
              a: "“Conjunção integrante:” seguida só da frase",
              d: "A frase estava certa, mas sem explicação. Entraram a definição, o teste do _isso_ e o motivo do plural.",
            },
          ],
        },
        {
          id: "pronome-indefinido-atrai",
          t: "Pronome indefinido antes do verbo",
          o: [[108, 114]],
          b: [
            {
              k: "p",
              x: "Pronome indefinido fala de alguém ou de algo sem precisar quem ou quanto: _todos, alguém, ninguém, tudo, nada, outro, cada_.",
            },
            {
              k: "ex",
              j: "certo",
              x: "{g:Todos} {p:se} {a:comoveram}.",
              partes: [
                ["Todos", "Pronome indefinido e sujeito. Está antes do verbo e atrai."],
                ["se", "Pronome átono. O verbo _comover-se_ já o traz; _todos_ só o põe antes."],
                ["comoveram", "Verbo da oração."],
              ],
            },
            {
              k: "troca",
              t: "Se a questão trocasse o indefinido por um substantivo",
              de: "{g:Todos} {p:se} {a:comoveram}.",
              para: "Os alunos {a:comoveram}-{p:se}.",
              x: "_Os alunos_ não atrai. Agora valem as duas: _Os alunos {p:se} comoveram_ e _Os alunos comoveram-{p:se}_.",
            },
            {
              k: "limite",
              x: "Cunha & Cintra descrevem aqui uma **tendência** à próclise. Bechara não a trata como obrigação com indefinidos. As listas de concurso tratam. Em prova, marco próclise.",
            },
          ],
          n: [
            {
              tipo: "faltava",
              a: "toda a vez que tiver um pronome indefinido […] será atraído",
              d: "É assim que as listas de concurso cobram, mas as gramáticas falam em tendência. Vale saber a diferença.",
              q: "Cunha & Cintra; Bechara",
            },
          ],
        },
        {
          id: "pronome-relativo-atrai",
          t: "Pronome relativo antes do verbo",
          o: [[116, 122]],
          b: [
            {
              k: "p",
              x: "Pronome relativo retoma um nome que veio antes e abre uma nova oração sobre ele. O _que_ relativo troca por _o qual_.",
            },
            {
              k: "ex",
              j: "certo",
              x: "O cartógrafo {g:que} {p:me} {a:mostrou} o mapa-múndi chegou cedo.",
              partes: [
                ["que", "Retoma _o cartógrafo_: o cartógrafo **o qual** me mostrou. É relativo e atrai."],
                ["me", "Pronome átono: mostrou **a mim**."],
                ["mostrou", "Verbo da oração aberta pelo _que_."],
                ["chegou cedo", "É o que se diz do cartógrafo. Sem isso, a frase ficaria só no sujeito."],
              ],
            },
            {
              k: "troca",
              t: "Se a questão tirasse o relativo",
              de: "O cartógrafo {g:que} {p:me} {a:mostrou} o mapa-múndi chegou cedo.",
              para: "O cartógrafo {a:mostrou}-{p:me} o mapa-múndi.",
              x: "Saiu quem atraía. Sobrou sujeito comum + verbo no passado, ou seja, posição livre: _{p:me} mostrou_ também serve.",
            },
            {
              k: "prova",
              p: "TJ-SP 2024 e 2021",
              itens: [
                ["certo", "Imaginou os filhos {g:que} {p:a} aguardavam…", "2024, questão 16: o relativo puxa o _a_."],
                ["errado", "Não é ao fogo {g:que} refere-{p:se}…", "2021, questão 15: o _que_ atrai, então seria _que se refere_."],
              ],
            },
          ],
          n: [
            {
              tipo: "exemplo",
              a: "“O cartógrafo que me mostrou o mapa mundial.”",
              d: "Era só o sujeito da frase, sem o verbo principal. Completei com _chegou cedo_. O nome usual do mapa é _mapa-múndi_.",
            },
          ],
        },
        {
          id: "demonstrativo-atrai",
          t: "Pronome demonstrativo antes do verbo",
          o: [[125, 130]],
          b: [
            {
              k: "regra",
              x: "_Isto, isso, aquilo_ antes do verbo, sem pausa, atraem o pronome.",
            },
            {
              k: "ex",
              j: "certo",
              x: "{g:Isso} {p:me} {a:deixa} muito feliz.",
              partes: [
                ["Isso", "Demonstrativo que vale sozinho, sem acompanhar substantivo. É o sujeito e atrai."],
                ["me", "Pronome átono, complemento de _deixa_."],
                ["deixa", "Verbo da oração."],
              ],
            },
            {
              k: "troca",
              t: "Se o demonstrativo acompanhasse um substantivo",
              de: "{g:Isso} {p:me} {a:deixa} feliz.",
              para: "Este livro {a:deixa}-{p:me} feliz.",
              x: "Agora quem está antes do verbo é _este livro_, um sujeito com substantivo. Volta a posição livre: _Este livro {p:me} deixa feliz_ também vale.",
            },
            {
              k: "limite",
              x: "Cunha & Cintra e Bechara não listam o demonstrativo entre os casos de próclise. A regra vem dos manuais de concurso, que dão exemplo com _isto, isso, aquilo_. Em prova, sigo os manuais.",
            },
          ],
          n: [
            {
              tipo: "faltava",
              a: "PRONOMES DEMONSTRATIVO: quando ele está antes do verbo",
              d: "O caso seguro é _isto, isso, aquilo_. Com _este livro_, _aquela aluna_, a posição é livre.",
            },
            { tipo: "grafia", a: "pronome oblíquo te acompanhando", d: "pronome oblíquo **o** acompanhando" },
          ],
        },
        {
          id: "em-gerundio",
          t: "EM + gerúndio",
          o: [[132, 139]],
          b: [
            {
              k: "p",
              x: "Gerúndio é a forma do verbo terminada em _-ndo_. Quando a preposição **em** vem antes dele, o pronome fica entre os dois.",
            },
            {
              k: "ex",
              j: "certo",
              x: "{g:Em} {p:se} {a:tratando} de facilidade, eu gosto.",
              partes: [
                ["Em", "Preposição. É a condição da regra: sem ela, a próclise cai."],
                ["se", "Pronome átono. Fica **antes** do verbo, logo depois de _em_."],
                ["tratando", "Verbo no gerúndio."],
              ],
              fecho: "A vírgula entra porque a oração de circunstância veio antes da principal ({r:oracao-adverbial}).",
            },
            {
              k: "troca",
              t: "Se a questão tirasse só o “em”",
              de: "{g:Em} {p:se} {a:tratando} de facilidade, eu gosto.",
              para: "{a:Tratando}-{p:se} de facilidade, eu gosto.",
              x: "O gerúndio passou a abrir a frase e não há mais quem atraia. O pronome vai para depois, com o mesmo sentido.",
            },
          ],
          n: [
            {
              tipo: "faltava",
              a: "pronome oblíquo átono que vai para trás do verbo",
              d: "“Para trás” e “para frente” confundem. Uso só **antes** e **depois**.",
            },
            {
              tipo: "grafia",
              a: "Em se tratando de facilidade eu gosto.",
              d: "Faltava a vírgula: _Em se tratando de facilidade**,** eu gosto._",
            },
          ],
        },
        {
          id: "conjuncao-subordinativa-atrai",
          t: "Conjunção subordinativa antes do verbo",
          o: [[141, 142]],
          b: [
            {
              k: "p",
              x: "Conjunção subordinativa abre uma oração que depende de outra: _que, se, quando, porque, embora, conforme, para que_. Se o pronome está nessa oração, ele fica antes do verbo dela.",
            },
            {
              k: "ex",
              j: "certo",
              x: "Vamos estabelecer critérios, {g:conforme} {p:lhe} {a:avisaram}.",
              partes: [
                ["conforme", "Abre a oração subordinada e indica acordo com algo: avisaram, e assim será."],
                ["lhe", "A você, ou a ele: avisaram [[isso]] **a alguém**."],
                ["avisaram", "Verbo da oração aberta por _conforme_."],
              ],
            },
            {
              k: "troca",
              t: "Se a conjunção fosse “e”",
              de: "… {g:conforme} {p:lhe} {a:avisaram}.",
              para: "Estabeleceram critérios e {a:avisaram}-{p:lhe}.",
              x: "_E_ é coordenativa: junta orações sem fazer uma depender da outra, e não atrai. _E {p:lhe} avisaram_ também cabe, pois o pronome não é a primeira palavra.",
            },
            {
              k: "duvida",
              q: "E se a conjunção estiver escondida?",
              x: "Continua atraindo. Em _Peço [[que]] {p:me} avisem_, reponho o _que_ entre colchetes e a próclise se explica. Cunha & Cintra dizem isso com todas as letras: ainda quando a conjunção esteja oculta.",
            },
          ],
          n: [
            {
              tipo: "grafia",
              a: "CONJUNÇÃO SUBORDINADA",
              d: "Conjunção **subordinativa**.",
            },
          ],
        },
      ],
    },
    {
      t: "Mesóclise",
      sub: "O pronome fica no meio do verbo.",
      topicos: [
        {
          id: "mesoclise",
          t: "Mesóclise: só no futuro",
          o: [[147, 156]],
          b: [
            {
              k: "regra",
              x: "O pronome entra no meio do verbo quando duas condições aparecem juntas:",
              passos: [
                "O verbo está no futuro do presente (_realizará_) ou no futuro do pretérito (_realizaria_).",
                "Não há palavra atrativa antes dele. Se houver, a próclise vence, mesmo no futuro.",
              ],
            },
            {
              k: "ex",
              j: "certo",
              x: "A prova {a:realizar}-{p:se}-{a:á} amanhã.",
              partes: [
                ["realizar", "O verbo no infinitivo, inteiro."],
                ["se", "Pronome átono encaixado no meio."],
                ["á", "Terminação do futuro. Vem do verbo _haver_: realizar + **há** virou _realizará_. O pronome entra justamente nessa emenda antiga."],
              ],
            },
            {
              k: "ex",
              j: "certo",
              x: "A prova {p:se} {a:realizará} amanhã.",
              partes: [
                ["A prova", "Sujeito antes do verbo. Graças a ele, o pronome não abre a oração."],
                ["se", "Antes do verbo. No futuro, a norma aceita antes ou no meio."],
              ],
              fecho: "O caderno marcava esta frase como errada. Ela está certa. Cunha & Cintra põem _Eu me calarei_ ao lado de _Calar-me-ei_.",
            },
            {
              k: "ex",
              j: "errado",
              x: "A prova {a:realizará}-{p:se} amanhã.",
              partes: [["realizará-se", "Ênclise no futuro. É esta a forma que a norma recusa."]],
            },
            {
              k: "fig",
              f: {
                tipo: "filas",
                linhas: [
                  {
                    titulo: "No meio: certo",
                    itens: [
                      { f: "n", t: "A prova" },
                      { f: "a", t: "realizar", r: "infinitivo" },
                      { f: "p", t: "se" },
                      { f: "a", t: "á", r: "futuro" },
                    ],
                  },
                  {
                    titulo: "Antes: certo, pois há sujeito na frente",
                    itens: [
                      { f: "n", t: "A prova" },
                      { f: "p", t: "se" },
                      { f: "a", t: "realizará" },
                    ],
                  },
                  {
                    titulo: "Depois: errado",
                    itens: [
                      { f: "n", t: "A prova" },
                      { f: "a", t: "realizará" },
                      { f: "p", t: "se", e: "nao" },
                    ],
                  },
                ],
              },
              leg: "Mesma frase, três posições. No futuro, só a vaga de depois está fechada.",
            },
            {
              k: "troca",
              t: "Se a questão pusesse uma negação",
              de: "A prova {a:realizar}-{p:se}-{a:á} amanhã.",
              para: "A prova {g:não} {p:se} {a:realizará} amanhã.",
              x: "_Não_ atrai, e a atração vem primeiro na ordem de decisão. O futuro continua ali, mas a mesóclise deixa de caber.",
            },
            {
              k: "duvida",
              q: "Por mais que eu veja um verbo no futuro, já posso marcar mesóclise?",
              x: "Ainda não. Primeiro confiro se há atrativo antes. Depois, se existe sujeito na frente, sei que há duas formas certas, e a questão precisa ter outro erro para eliminar uma delas.",
            },
            {
              k: "prova",
              p: "TJ-SP 2025, Escrevente",
              itens: [
                ["certo", "A universidade e o mundo todo lembrar-{p:se}-ão de Stephen Hawking, o que é coerente com o seu perfil inspirador.", "Mesóclise com sujeito antes: foi a resposta."],
                ["errado", "{p:Se} lembrará a universidade…", "O pronome abre a frase."],
                ["errado", "Lembrarão-{p:se} de Stephen Hawking…", "Ênclise no futuro."],
              ],
            },
          ],
          n: [
            {
              tipo: "erro",
              a: "FORMA ERRADA: A prova se realizará amanhã.",
              d: "Está **certa**. No futuro cabem próclise e mesóclise. Errado é _realizará-se_ ou começar por _Se realizará_.",
              q: "Cunha & Cintra (“tão somente a próclise ou a mesóclise”); Bechara",
            },
            {
              tipo: "contradicao",
              a: "“Esses doutores a teriam” dado como certo adiante",
              d: "É a mesma estrutura: sujeito + pronome + futuro. Se uma vale, a outra também vale.",
            },
            {
              tipo: "erro",
              a: "(Se) […] está entre um verbo e um artigo",
              d: "O _á_ final não é artigo. É a terminação do futuro, que veio do verbo _haver_.",
            },
          ],
        },
      ],
    },
    {
      t: "Ênclise",
      sub: "O pronome fica depois do verbo.",
      o: [[157, 157]],
      topicos: [
        {
          id: "verbo-abre-oracao",
          t: "Verbo que abre a oração",
          o: [[159, 163]],
          b: [
            {
              k: "regra",
              x: "Se o verbo é a primeira palavra da oração, o pronome vai para depois dele. Só confiro se o verbo não está no futuro.",
            },
            {
              k: "ex",
              j: "certo",
              x: "{a:Avisaram}-{p:me} que todos gostaram do bolo.",
              partes: [
                ["Avisaram", "Verbo que abre a oração, no passado. Traz o pronome para depois dele."],
                ["me", "Pronome átono: avisaram **a mim**. Antes do verbo, abriria a frase."],
              ],
            },
            {
              k: "troca",
              t: "Se o verbo inicial estivesse no futuro",
              de: "{a:Avisaram}-{p:me} que todos gostaram do bolo.",
              para: "{a:Avisar}-{p:me}-{a:ão} que todos gostaram do bolo.",
              x: "O verbo ainda abre a oração, então a próclise segue proibida. Só que o futuro não aceita pronome depois. Sobra o meio.",
            },
            {
              k: "prova",
              p: "TJ-SP 2023 e 2024",
              itens: [
                ["certo", "Escolheu-{p:se} Branca de Neve para ser o primeiro longa-metragem de animação da Disney…", "2023, questão 22."],
                ["certo", "Odiava-{p:os}! / Tratava-{p:a} bem.", "2024, questão 16: verbo na abertura, pronome depois."],
              ],
            },
          ],
          n: [
            {
              tipo: "faltava",
              a: "automaticamente o pronome ficará após o verbo",
              d: "Menos no futuro, que pede mesóclise quando abre a frase.",
            },
            { tipo: "grafia", a: "logo trás o pronome", d: "logo **traz** o pronome. _Trás_ é lugar (para trás); _traz_ é do verbo trazer." },
          ],
        },
        {
          id: "depois-da-virgula",
          t: "Oração nova depois da vírgula",
          o: [[165, 170]],
          b: [
            {
              k: "regra",
              x: "Se depois da vírgula começa outra oração e ela começa **pelo verbo**, o pronome fica depois dele. A vírgula sozinha não prova que começou outra oração: preciso ver o verbo.",
            },
            {
              k: "ex",
              j: "certo",
              x: "Se passar no vestibular em outra cidade, {a:mudo}-{p:me} no mesmo instante.",
              partes: [
                ["Se passar no vestibular em outra cidade", "Oração de condição, posta antes da principal. A vírgula fecha esse bloco."],
                ["mudo", "Verbo que abre a segunda oração do período. Entre a vírgula e ele, não há nada que atraia."],
                ["me", "Pronome átono, portanto depois do verbo."],
              ],
            },
            {
              k: "duvida",
              q: "O “Se” do começo é conjunção subordinativa. Ele não atrai o “me”?",
              x: "Ele atrai dentro da oração dele: _{g:Se} {p:me} mudar de cidade…_. Não alcança _mudo_, que é o verbo da outra oração.",
            },
            {
              k: "troca",
              t: "Se a vírgula só fechasse uma explicação",
              de: "…, {a:mudo}-{p:me} no mesmo instante.",
              para: "O padeiro, seu José, {p:se} {a:queixou} do barulho.",
              x: "Aqui a vírgula fecha _seu José_, e o sujeito _O padeiro_ continua valendo antes do verbo. Não começou oração nova. A posição é livre: _queixou-{p:se}_ também serve.",
            },
            {
              k: "duvida",
              q: "E se as vírgulas separarem a palavra atrativa do verbo?",
              x: "Um **par** de vírgulas só encaixa um trecho e não desfaz a ligação. Em _Ele disse {g:que}, se puder, {p:me} {a:ajuda}_, tiro o encaixe e vejo _que me ajuda_. O _que_ continua abrindo a oração de _ajuda_, então a próclise fica.",
            },
          ],
          n: [
            {
              tipo: "erro",
              a: "Quando temos vírgula dentro de um período temos diferentes orações",
              d: "Nem sempre. Vírgula também separa itens de lista, aposto e vocativo. O que conta é haver um **verbo** abrindo oração depois dela.",
            },
          ],
        },
        {
          id: "gerundio-sem-em",
          t: "Gerúndio sem EM",
          o: [[175, 179]],
          b: [
            {
              k: "regra",
              x: "Gerúndio que não vem depois de _em_ nem de palavra atrativa leva o pronome depois.",
            },
            {
              k: "ex",
              j: "certo",
              x: "Não quis saber o que aconteceu, {a:fazendo}-{p:se} de despreocupada.",
              partes: [
                ["fazendo", "Gerúndio sem _em_ antes. Abre a oração que explica o modo como ela agiu."],
                ["se", "Pronome oblíquo átono, depois do verbo."],
                ["Não", "Está na outra oração, com o verbo _quis_. Não alcança _fazendo_."],
              ],
            },
            {
              k: "troca",
              t: "Se a negação estivesse junto do gerúndio",
              de: "… {a:fazendo}-{p:se} de despreocupada.",
              para: "{g:Não} {p:se} {a:fazendo} de despreocupada, admitiu o medo.",
              x: "Agora _não_ está colado no gerúndio e atrai. A palavra atrativa vence também aqui.",
            },
          ],
          n: [
            {
              tipo: "faltava",
              a: "VERBO NO GERÚNDIO NÃO PREPOSICIONADO […] trará o pronome para frente",
              d: "Faltava a segunda condição: também não pode haver palavra atrativa antes do gerúndio.",
            },
            {
              tipo: "grafia",
              a: "o que aconteceu fazendo-se de despreocupada",
              d: "Com vírgula: _o que aconteceu**,** fazendo-se…_ Sem ela, parece que o acontecimento é que se fazia de despreocupado.",
            },
          ],
        },
      ],
    },
    {
      t: "Proibições e casos-limite",
      sub: "Onde a regra geral deixa de bastar.",
      o: [[191, 191]],
      topicos: [
        {
          id: "tres-proibicoes",
          t: "As três posições proibidas",
          o: [[193, 199]],
          b: [
            {
              k: "tabela",
              cab: ["Nunca", "Forma recusada", "Como fica"],
              lin: [
                ["Pronome átono abrindo oração", "_{p:Se} apercebendo de que chovia…_", "_Apercebendo-{p:se} de que chovia…_"],
                ["Pronome depois de particípio", "_já tinha notado-{p:a}_", "_já {p:a} tinha notado_"],
                ["Pronome depois de verbo no futuro", "_teriam-{p:na}_", "_{p:a} teriam_ ou _tê-{p:la}-iam_"],
              ],
            },
            {
              k: "ex",
              j: "certo",
              x: "Esses doutores {p:a} {a:teriam}, atuando na interface.",
              partes: [
                ["Esses doutores", "Sujeito antes do verbo. O pronome não fica na abertura."],
                ["a", "Pronome átono em próclise."],
                ["teriam", "Futuro do pretérito. Aceita pronome antes ou no meio; depois, nunca."],
              ],
              fecho: "A outra forma certa é _Esses doutores tê-{p:la}-iam_.",
            },
            {
              k: "prova",
              p: "TJ-SP 2021, questão 15: uma questão, cinco regras deste capítulo",
              itens: [
                ["errado", "{p:Se} apercebendo de que chovia nas árvores, ela não pôde acreditar…", "Pronome abre a frase ({r:nao-abre-oracao})."],
                ["certo", "Como ela esquece de atiçar o fogo, pois não é seu papel, o seu homem dedica-{p:se} a essa missão.", "Sujeito comum, posição livre ({r:posicao-livre})."],
                ["errado", "… ele por ele mesmo já tinha notado-{p:a}…", "Ênclise em particípio."],
                ["errado", "… você {g:não} atiçou-{p:a}.", "Palavra negativa atrai ({r:negativas-e-adverbios})."],
                ["errado", "Não é ao fogo {g:que} refere-{p:se}…", "Relativo atrai ({r:pronome-relativo-atrai})."],
              ],
            },
            {
              k: "duvida",
              q: "E se o particípio estiver sozinho, sem auxiliar?",
              x: "Aí o pronome átono não entra em lugar nenhum. Uso a forma com preposição: _Dada **a mim** a explicação, saiu_. O exemplo é de Cunha & Cintra.",
            },
          ],
          n: [
            {
              tipo: "faltava",
              a: "Nunca se deve usar ênclise em verbo no particípio / no futuro",
              d: "As proibições estavam certas, mas sem a saída. Agora cada uma mostra a forma recusada e a forma aceita.",
            },
          ],
        },
        {
          id: "infinitivo",
          t: "Infinitivo: quase sempre livre",
          o: [[210, 222]],
          b: [
            {
              k: "p",
              x: "Infinitivo é a forma do verbo que está no dicionário: _dizer, casar, ler_. Preciso separar o **impessoal**, que não varia, do **flexionado**, que concorda com alguém: _para eles saír**em**_.",
            },
            {
              k: "tabela",
              cab: ["Situação", "Onde o pronome fica", "Exemplo"],
              lin: [
                ["Impessoal, com ou sem preposição", "Antes ou depois", "_Vim para {p:te} dizer_ ou _para dizer-{p:te}_"],
                ["Impessoal com _não_", "Antes ou depois", "_para não {p:o} fitar_ ou _para não fitá-{p:lo}_"],
                ["Preposição **a** + infinitivo + _o, a_", "Depois", "_Começou a lê-{p:lo}_"],
                ["Flexionado, com preposição", "Antes, de preferência", "_Ao {p:se} reunirem, decidiram_"],
              ],
            },
            {
              k: "caso",
              x: "As frases do caderno",
            },
            {
              k: "ex",
              j: "duas",
              x: "Fui {a:dizer}-{p:te} a história.",
              partes: [
                ["Fui dizer", "Verbo _ir_ + infinitivo: funciona como locução verbal."],
                ["te", "Pode ficar depois de _dizer_, ou solto antes dele: _Fui {p:te} dizer a história_."],
                ["a", "É **artigo** de _história_. Não é preposição e não rege _dizer_."],
              ],
              fecho: "As duas ordens são aceitas, mas não por causa desse _a_. É o infinitivo que dá a liberdade.",
            },
            {
              k: "ex",
              j: "certo",
              x: "Queria {a:casar}-{p:me} com você.",
              partes: [
                ["com", "Preposição pedida por _casar_: casar **com** alguém. Vem depois do infinitivo e introduz _você_; não rege _casar_."],
                ["me", "Depois do infinitivo é sempre uma posição segura."],
              ],
            },
            {
              k: "duvida",
              q: "“Não” atrai. Então “para não fitá-lo” está errado?",
              x: "Não está. Com infinitivo impessoal, a ênclise resiste até à palavra negativa. É a exceção mais útil do capítulo, porque contraria o que eu acabei de aprender.",
            },
          ],
          n: [
            {
              tipo: "erro",
              a: "facultado […] quando a preposição que estiver regendo o verbo for “A” / obrigatória a ênclise com outra preposição",
              d: "Estava **invertido**. Com _para, de, sem, por_, tanto faz. Com **a** e pronome _o, a_, a ênclise é a forma de rigor.",
              q: "Cunha & Cintra; Rocha Lima",
            },
            {
              tipo: "exemplo",
              a: "“Fui dizer-te a história” como prova da regra do A",
              d: "O _a_ da frase é artigo. O exemplo não testava a regra.",
            },
            {
              tipo: "grafia",
              a: "INFINITIVO PESSOAL + GERÚNDIO",
              d: "Os exemplos são de infinitivo **impessoal**, e não há gerúndio em nenhum deles.",
            },
          ],
        },
        {
          id: "locucao-infinitivo-gerundio",
          t: "Locução verbal com infinitivo ou gerúndio",
          o: [[224, 240]],
          b: [
            {
              k: "p",
              x: "Locução verbal são dois verbos que valem por um: o **auxiliar** (_deve_) e o **principal** (_dizer_). Com dois verbos, há três vagas para o pronome.",
            },
            {
              k: "fig",
              f: {
                tipo: "filas",
                linhas: [
                  {
                    titulo: "Sem palavra atrativa",
                    itens: [
                      { f: "n", t: "Ele" },
                      { f: "p", t: "me", r: "antes", e: "pode" },
                      { f: "a", t: "deve" },
                      { f: "p", t: "me", r: "no meio", e: "pode" },
                      { f: "a", t: "dizer" },
                      { f: "p", t: "me", r: "depois", e: "pode" },
                    ],
                  },
                  {
                    titulo: "Com palavra atrativa",
                    itens: [
                      { f: "g", t: "Não" },
                      { f: "p", t: "me", r: "antes", e: "pode" },
                      { f: "a", t: "deve" },
                      { f: "s", e: "nao", r: "com hífen" },
                      { f: "a", t: "dizer" },
                      { f: "p", t: "me", r: "depois", e: "pode" },
                    ],
                  },
                ],
              },
              leg: "Contorno com sinal de certo é vaga possível; uso uma só. O atrativo fecha a que prende o pronome ao auxiliar por hífen.",
            },
            {
              k: "tabela",
              cab: ["Vaga", "Sem atrativo", "Com atrativo"],
              lin: [
                ["Antes do auxiliar", "_Ele {p:me} deve dizer isso_ (precisa de algo na frente)", "_{g:Não} {p:me} deve dizer isso_"],
                ["Depois do auxiliar, com hífen", "_Ele deve-{p:me} dizer isso_", "~~Não deve-me dizer isso~~ (recusado)"],
                ["Solto entre os dois", "_Ele deve {p:me} dizer isso_ (uso brasileiro)", "_Não deve {p:me} dizer isso_ (uso brasileiro)"],
                ["Depois do principal", "_Ele deve dizer-{p:me} isso_", "_{g:Não} deve dizer-{p:me} isso_"],
              ],
            },
            {
              k: "p",
              x: "O hífen não é enfeite. **Com** hífen, o pronome se apoia no auxiliar. **Sem** hífen, ele se apoia no verbo seguinte. São duas posições diferentes que parecem a mesma.",
            },
            { k: "caso", x: "As frases do caderno, com “se”" },
            {
              k: "ex",
              j: "certo",
              x: "Deve-{p:se} fazer isso. Deve {p:se} fazer isso. Deve fazer-{p:se} isso.",
              partes: [
                ["isso", "É o sujeito: isso **deve ser feito**. O _se_ marca a voz passiva."],
                ["Ele se deve fazer isso", "Não fecha. Com _ele_ de sujeito, o _se_ fica sem função. Para mostrar a vaga da frente, troco por _Isso {p:se} deve fazer_."],
              ],
            },
            {
              k: "ex",
              j: "certo",
              x: "{g:Não} {p:se} deve fazer isso. {g:Não} deve fazer-{p:se} isso.",
              partes: [["Não", "Atrai o _se_ para antes do auxiliar. O infinitivo no fim continua aceitando ênclise."]],
            },
            {
              k: "limite",
              x: "Sobre o pronome solto no meio, há divergência. Bechara registra _Eu quero lhe falar_ como uso brasileiro. O manual de revisão da FUNAG não o recomenda na norma culta. Um texto da prova do TJ-SP 2021 usa essa forma (_para que possam {p:se} tornar_), mas como texto de leitura, não como gabarito. Em prova, prefiro as pontas: antes do auxiliar ou depois do principal.",
            },
            {
              k: "prova",
              p: "VUNESP, provas da área policial, 2018",
              itens: [["errado", "{g:Não} pode-{p:se} dizer…", "Atrativo antes e pronome preso ao auxiliar. O certo é _Não se pode dizer_."]],
            },
          ],
          n: [
            {
              tipo: "exemplo",
              a: "“Ele se Deve fazer isso”",
              d: "A frase não fecha: sobra um _se_ sem função. Usei _Ele me deve dizer isso_ para mostrar as três vagas.",
            },
            {
              tipo: "erro",
              a: "sendo facultado o hífen",
              d: "O hífen muda a posição do pronome. Com hífen, a forma é aceita por todos quando não há atrativo; solto, é uso brasileiro.",
              q: "Bechara; Cunha & Cintra",
            },
            {
              tipo: "faltava",
              a: "nunca no meio",
              d: "O que o atrativo proíbe de forma pacífica é o meio **com hífen**. O meio solto é discutido.",
            },
            { tipo: "grafia", a: "Só pode por ao lado", d: "Só pode **pôr**. O verbo leva acento; a preposição _por_, não." },
          ],
        },
        {
          id: "locucao-participio",
          t: "Locução verbal com particípio",
          o: [[242, 252]],
          b: [
            {
              k: "p",
              x: "Particípio é a forma em _-ado, -ido_ e as irregulares, como _dito_. Ele **nunca** recebe pronome depois. Das três vagas da locução, uma já nasce fechada.",
            },
            {
              k: "ex",
              j: "certo",
              x: "Ele {p:me} {a:havia dito} isso. Ele {a:havia}-{p:me} {a:dito} isso.",
              partes: [
                ["Ele", "Sujeito comum, não atrai. Deixa as duas vagas do auxiliar abertas."],
                ["havia", "Auxiliar. O pronome pode ficar antes dele ou depois, com hífen."],
                ["dito", "Particípio. _Ele havia dito-me isso_ não existe na norma."],
              ],
              fecho: "Solto no meio, _Ele havia {p:me} dito isso_, é uso brasileiro, com a mesma divergência do tópico anterior.",
            },
            {
              k: "ex",
              j: "certo",
              x: "{g:Não} {p:se} {a:havia usado} isso.",
              partes: [
                ["Não", "Atrai o pronome para antes do auxiliar. Com particípio e atrativo, sobra uma vaga só."],
                ["isso", "Sujeito: isso **não havia sido usado**."],
              ],
            },
            {
              k: "fig",
              f: {
                tipo: "filas",
                linhas: [
                  {
                    titulo: "Sem palavra atrativa",
                    itens: [
                      { f: "n", t: "Ele" },
                      { f: "p", t: "me", r: "antes", e: "pode" },
                      { f: "a", t: "havia" },
                      { f: "p", t: "me", r: "no meio", e: "pode" },
                      { f: "a", t: "dito" },
                      { f: "s", e: "nao", r: "nunca" },
                    ],
                  },
                  {
                    titulo: "Com palavra atrativa",
                    itens: [
                      { f: "g", t: "Não" },
                      { f: "p", t: "me", r: "antes", e: "pode" },
                      { f: "a", t: "havia" },
                      { f: "s", e: "nao", r: "com hífen" },
                      { f: "a", t: "dito" },
                      { f: "s", e: "nao", r: "nunca" },
                    ],
                  },
                ],
              },
              leg: "Compare com a figura anterior: o que mudou foi a última vaga, fechada pelo particípio.",
            },
            {
              k: "troca",
              t: "Se o verbo principal fosse infinitivo",
              de: "Ele {a:havia dito} isso.",
              para: "Ele {a:devia dizer}-{p:me} isso.",
              x: "Mudou só a forma do verbo principal. O infinitivo aceita pronome depois; o particípio, não.",
            },
          ],
          n: [
            {
              tipo: "contradicao",
              a: "Só poderá pôr o pronome no meio / “Ele se havia usado isso”",
              d: "O primeiro exemplo do próprio caderno traz o pronome **antes** do auxiliar. As duas posições valem.",
              q: "Bechara: antes ou depois do auxiliar",
            },
            {
              tipo: "exemplo",
              a: "“Ele se havia usado isso”",
              d: "Mesmo problema do tópico anterior: _ele_ e _se_ não cabem juntos. Fica _Isso {p:se} havia usado_ ou _Havia-{p:se} usado isso_.",
            },
          ],
        },
      ],
    },
    {
      t: "Substituição por pronome",
      sub: "Trocar o complemento inteiro por um pronome átono.",
      o: [[256, 256]],
      topicos: [
        {
          id: "lhe",
          t: "LHE(S): no lugar de quem recebe",
          o: [[260, 269]],
          b: [
            {
              k: "regra",
              x: "_Lhe_ substitui o complemento que o verbo liga com a preposição **a** (ou _para_) e que nomeia pessoa. A preposição some junto, pois _lhe_ já quer dizer **a ele, a ela, a você**.",
            },
            {
              k: "ex",
              x: "Margarete {a:deu} o livro {g:ao porteiro}.",
              partes: [
                ["deu", "Quem dá, dá alguma coisa **a** alguém. São dois complementos: verbo transitivo direto e indireto."],
                ["o livro", "A coisa. Sem preposição: objeto direto."],
                ["ao porteiro", "Quem recebe. Preposição _a_ + artigo _o_: objeto indireto."],
              ],
              fecho: "Troco _ao porteiro_ por _lhe_: _Margarete {a:deu}-{p:lhe} o livro._",
            },
            {
              k: "fig",
              f: {
                tipo: "ponte",
                linhas: [
                  { sentido: "deu o quê? sem ponte: vira “o”", v: "deu", prep: null, c: "o livro" },
                  { sentido: "deu a quem? com ponte: vira “lhe”", v: "deu", prep: "a", c: "o porteiro" },
                ],
              },
              leg: "Quem decide entre “o” e “lhe” é a ponte. Com preposição a, “lhe”; sem ela, “o” ou “a”.",
            },
            {
              k: "troca",
              t: "Se a questão quisesse só a parte direta",
              de: "Margarete deu {g:o livro} ao porteiro.",
              para: "Margarete {a:deu}-{p:o} ao porteiro.",
              x: "_O livro_ é objeto direto, masculino e singular: vira _o_. _Ao porteiro_ não foi pedido, então fica como estava.",
            },
            {
              k: "duvida",
              q: "Todo complemento com “a” vira “lhe”?",
              x: "Não. _Assistir_ (ver), _aspirar_ e _visar_ (desejar), _referir-se_ e _aludir_ pedem _a ele, a ela_: _Assisti ao filme_ vira _Assisti **a ele**_.",
            },
          ],
          n: [
            {
              tipo: "faltava",
              a: "Só é possível quando o verbo é regido pela preposição:",
              d: "A frase parava nos dois-pontos. A preposição é **a** (ou _para_).",
            },
            {
              tipo: "erro",
              a: "o verbo é regido pela preposição",
              d: "É o contrário: o verbo **rege**, ou seja, pede a preposição.",
            },
            { tipo: "grafia", a: "deu o livrou · transitivo direito", d: "deu o **livro** · transitivo **direto**" },
          ],
        },
        {
          id: "lo-la",
          t: "LO(S), LA(S): verbo terminado em R, S ou Z",
          o: [[272, 276]],
          b: [
            {
              k: "regra",
              x: "O complemento direto _o, a_ ganha um L quando vem depois de verbo terminado em R, S ou Z.",
              passos: ["Corto o R, o S ou o Z do fim.", "Ponho _-lo, -la, -los, -las_.", "Confiro o acento da forma que sobrou."],
            },
            {
              k: "ex",
              x: "Carlinhos queria {a:comprar} {g:um presente} para Maria.",
              partes: [
                ["comprar", "Termina em R. Corto: _compra_. Como a força fica no fim, ganha acento: _comprá_."],
                ["um presente", "Objeto direto, masculino, singular: _o_, que vira _lo_."],
                ["para Maria", "Outro complemento. Não foi pedido, fica."],
              ],
              fecho: "Resultado: _Carlinhos queria {a:comprá}-{p:lo} para Maria._",
            },
            {
              k: "tabela",
              cab: ["Verbo + o", "Corte", "Resultado"],
              lin: [
                ["vender + o", "vende", "_vendê-{p:lo}_ (acento em E)"],
                ["compor + o", "compo", "_compô-{p:lo}_ (acento em O)"],
                ["partir + o", "parti", "_parti-{p:lo}_ (I não leva acento)"],
                ["fizemos + o", "fizemo", "_fizemo-{p:lo}_"],
                ["fez + o", "fe", "_fê-{p:lo}_"],
              ],
            },
            {
              k: "duvida",
              q: "Se o pronome vier antes do verbo, também corto o R?",
              x: "Não. _Saiu para {p:o} comprar_: o verbo fica inteiro e o pronome fica _o_. A troca de forma só acontece quando os dois se encostam, com o pronome depois.",
            },
          ],
          n: [
            { tipo: "grafia", a: "LO(s) ou LÁ(s)", d: "**LA(s)**, sem acento. _Lá_ é advérbio de lugar." },
            { tipo: "faltava", a: "retirar a última consoante", d: "Faltava o passo do acento: _comprá-lo_, _vendê-lo_, _compô-lo_, mas _parti-lo_." },
          ],
        },
        {
          id: "no-na",
          t: "NO(S), NA(S): verbo terminado em som nasal",
          o: [[279, 282]],
          b: [
            {
              k: "regra",
              x: "Se o verbo termina em _-am, -em, -ão_ ou _-õe_, o pronome depois dele ganha um N. Aqui não corto nada.",
            },
            {
              k: "ex",
              j: "certo",
              x: "Eles {a:acharam}-{p:na} atraente.",
              partes: [
                ["acharam", "Termina em _-am_, som nasal. Fica inteiro."],
                ["na", "É o pronome _a_ com N de apoio: acharam **ela**, a moça."],
                ["atraente", "Qualidade que eles viram nela. Não entra na troca."],
              ],
              fecho: "_Eles acharam ela atraente_ é da fala. Na norma, _ela_ não serve de objeto direto, e é por isso que a questão pede a troca.",
            },
            {
              k: "troca",
              t: "Se a questão pusesse “não”",
              de: "Eles {a:acharam}-{p:na} atraente.",
              para: "Eles {g:não} {p:a} {a:acharam} atraente.",
              x: "O pronome foi para antes do verbo e perdeu o N. A forma _na_ só existe depois de som nasal.",
            },
          ],
          n: [
            {
              tipo: "erro",
              a: "sons nasais (ão, am, em, ões, om, um…)",
              d: "Verbo em **-ões** termina em S e segue a regra do corte: _pões + o = põe-lo_. Já _-om_ e _-um_ não são terminações de verbo.",
            },
          ],
        },
        {
          id: "o-a",
          t: "O(S), A(S): nos demais casos",
          o: [[284, 287]],
          b: [
            {
              k: "regra",
              x: "Uso _o, a, os, as_ quando o verbo termina em vogal ou quando o pronome vem antes dele. O pronome substitui o objeto direto **inteiro**.",
            },
            {
              k: "ex",
              x: "Ele {a:disse} à polícia {g:as histórias que havia ouvido}.",
              partes: [
                ["as histórias que havia ouvido", "Objeto direto completo. A oração _que havia ouvido_ fala das histórias e sai junto com elas."],
                ["à polícia", "Quem recebe a informação: objeto indireto. Não foi pedido, fica."],
              ],
              fecho: "Resultado: _Ele {p:as} {a:disse} à polícia._ O _as_ concorda com _histórias_.",
            },
            {
              k: "troca",
              t: "Se o pronome fosse para depois do verbo",
              de: "Ele {p:as} {a:disse} à polícia.",
              para: "Ele {a:disse}-{p:as} à polícia.",
              x: "_Ele_ não atrai, então a posição é livre. _Disse_ termina em vogal: não há corte nem N.",
            },
          ],
          n: [
            {
              tipo: "exemplo",
              a: "“Ele disse as histórias que havia ouvido à polícia”",
              d: "Nessa ordem, dá para entender que ele ouviu a polícia. Levei _à polícia_ para perto de _disse_.",
            },
          ],
        },
        {
          id: "adjunto-nao-vira-pronome",
          t: "Adjunto adverbial não vira pronome átono",
          o: [[292, 297]],
          b: [
            {
              k: "p",
              x: "Adjunto adverbial informa a circunstância: onde, quando, como, por quê. O verbo não o pede como objeto, e pronome átono só substitui complemento.",
            },
            {
              k: "ex",
              x: "Pelé bebia {a:no carro}, porque estava calor.",
              partes: [
                ["no carro", "Pergunto **onde?** e ele responde. É adjunto adverbial de lugar."],
                ["bebia", "Está sem objeto: a frase não diz o que ele bebia."],
              ],
              fecho: "Portanto _bebia-o_ não retoma o carro. Diria que Pelé bebia o carro.",
            },
            {
              k: "troca",
              t: "Se houvesse um objeto na frase",
              de: "Pelé bebia {a:no carro}.",
              para: "Pelé bebia água no carro. → Pelé bebia-{p:a} no carro.",
              x: "_Água_ responde a **o quê?** e pode virar _a_. _No carro_ continua do mesmo jeito.",
            },
            {
              k: "duvida",
              q: "Então não consigo retomar o lugar com pronome nenhum?",
              x: "Consigo, mas com forma tônica ou com advérbio: _Pelé bebia **nele**_, _Pelé bebia **lá**_. O que não cabe é o átono.",
            },
          ],
          n: [
            {
              tipo: "faltava",
              a: "nem faria sentido a troca",
              d: "Faltava o porquê: pronome átono substitui complemento, e o adjunto não é complemento.",
            },
          ],
        },
      ],
    },
  ],
};
