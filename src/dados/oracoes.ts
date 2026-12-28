import type { Capitulo } from "./tipos";

export const oracoes: Capitulo = {
  id: "oracoes",
  t: "Orações coordenadas e subordinadas",
  curto: "Orações",
  pergunta: "Uma oração ocupa um lugar dentro da outra, ou as duas estão só lado a lado?",
  o: [[673, 673]],
  abre: [
    {
      k: "p",
      x: "Oração é o trecho organizado em torno de um **verbo**. Sem verbo, não há oração. Conto os verbos, vejo quantas orações existem e só então pergunto como elas se ligam.",
    },
  ],
  grupos: [
    {
      topicos: [
        {
          id: "oracao-coordenada",
          t: "Oração coordenada",
          o: [[675, 689]],
          b: [
            {
              k: "regra",
              x: "São coordenadas as orações em que **nenhuma funciona como termo da outra**. Nenhuma é o sujeito, o objeto ou a circunstância da vizinha.",
            },
            {
              k: "ex",
              j: "certo",
              x: "{a:Falei tudo}, {g:mas} {a:ela não ouviu}.",
              partes: [
                ["Falei tudo", "Falei o quê? Tudo. A oração está completa por dentro."],
                ["ela não ouviu", "Não responde a nenhuma pergunta feita ao verbo _falei_. Está ao lado, em contraste."],
                ["mas", "Conjunção que liga as duas. Como ela existe, a segunda oração é **sindética**."],
              ],
            },
            {
              k: "p",
              x: "**Sindética** tem conjunção. **Assindética** não tem: _Cheguei, vi, venci._ Ali são três orações separadas só por vírgula.",
            },
            {
              k: "tabela",
              cab: ["Tipo", "Ideia", "Conjunções comuns"],
              lin: [
                ["Aditiva", "soma", "_e, nem_"],
                ["Adversativa", "contraste", "_mas, porém, contudo, todavia_"],
                ["Alternativa", "escolha ou revezamento", "_ou, ora… ora_"],
                ["Conclusiva", "resultado", "_logo, portanto, por isso, pois_ (depois do verbo)"],
                ["Explicativa", "justificativa", "_porque, que, pois_ (antes do verbo)"],
              ],
            },
            {
              k: "mnemo",
              s: "3A CE LOKO",
              partes: [
                ["3A", "**a**ditiva, **a**dversativa, **a**lternativa"],
                ["CE", "**c**onclusiva, **e**xplicativa"],
                ["LOKO", "não codifica nada, serve só para a frase grudar"],
              ],
              falha: "Dá os nomes, mas não as conjunções. E _pois_ cai em dois tipos, conforme a posição ({r:pois}).",
            },
            { k: "caso", x: "A frase do caderno" },
            {
              k: "ex",
              x: "Falei tudo o que eu precisava, ela é dançarina.",
              partes: [
                ["Falei tudo", "Primeira oração."],
                ["o que eu precisava [[falar]]", "Tem outro verbo, e o _que_ troca por _o qual_. É subordinada, encaixada em _tudo o_."],
                ["ela é dançarina", "Sem conjunção e sem depender da anterior: coordenada assindética."],
              ],
              fecho: "A classificação do caderno serve para o último bloco. Mas o primeiro bloco já esconde uma subordinação, e as duas ideias não conversam. Por isso troquei o exemplo principal.",
            },
          ],
          n: [
            {
              tipo: "erro",
              a: "devem possuir sentido completo quando pronunciadas separadamente",
              d: "O critério é **sintático**: nenhuma é termo da outra. “Sentido completo” engana, pois _mas ela não ouviu_ soa incompleta e é coordenada.",
            },
            {
              tipo: "exemplo",
              a: "“Falei tudo o que eu precisava, ela é dançarina”",
              d: "O primeiro trecho já contém uma oração relativa. Mantive a frase, com a análise inteira.",
            },
            { tipo: "grafia", a: "3ª CE LOKO", d: "**3A** (três letras A), e não _3ª_, que se lê “terceira”." },
          ],
        },
        {
          id: "oracao-subordinada",
          t: "Oração subordinada",
          o: [[691, 697]],
          b: [
            {
              k: "regra",
              x: "É subordinada a oração que **ocupa um lugar dentro de outra**: faz papel de sujeito, objeto, qualificação ou circunstância. A outra é a principal.",
            },
            {
              k: "fig",
              f: {
                tipo: "encaixe",
                principal: "Carlos foi ao mercado",
                conj: "enquanto",
                sub: "era cedo",
                pergunta: "quando?",
              },
              leg: "A subordinada fica dentro da principal e responde a uma pergunta feita a ela.",
            },
            { k: "caso", x: "Desenvolvida ou reduzida" },
            {
              k: "tabela",
              cab: ["Forma", "Como reconheço", "Exemplo"],
              lin: [
                ["Desenvolvida", "tem conectivo e verbo conjugado", "_{g:Quando} saí, chovia._"],
                ["Reduzida de infinitivo", "sem conectivo, verbo em _-r_", "_Ao sair, vi a chuva._"],
                ["Reduzida de gerúndio", "sem conectivo, verbo em _-ndo_", "_Saindo, vi a chuva._"],
                ["Reduzida de particípio", "sem conectivo, verbo em _-ado, -ido_", "_Terminada a aula, saí._"],
              ],
            },
            { k: "caso", x: "Os tipos de circunstância" },
            {
              k: "tabela",
              cab: ["Tipo", "Ideia", "Exemplo"],
              lin: [
                ["Causal", "motivo", "_Fiquei {g:porque} chovia._"],
                ["Consecutiva", "efeito", "_Choveu tanto {g:que} alagou._"],
                ["Concessiva", "obstáculo que não impede", "_Saí {g:embora} chovesse._"],
                ["Condicional", "hipótese", "_Saio {g:se} parar._"],
                ["Comparativa", "comparação", "_Chove mais {g:do que} ontem._"],
                ["Conformativa", "acordo com algo", "_Choveu, {g:conforme} previram._"],
                ["Final", "objetivo", "_Corri {g:para que} me vissem._"],
                ["Temporal", "tempo", "_Saí {g:quando} parou._"],
                ["Proporcional", "ritmo conjunto", "_{g:À medida que} chovia, alagava._"],
              ],
            },
            {
              k: "p",
              x: "Além dessas, há as **integrantes** _que_ e _se_, que abrem a oração trocável por _isso_ ({r:conjuncao-integrante}).",
            },
          ],
          n: [
            {
              tipo: "erro",
              a: "oração subordinada sindética (tem conjunção) e assindética (não tem)",
              d: "Esses nomes são das **coordenadas**. A subordinada se divide em **desenvolvida** e **reduzida**.",
              q: "Cunha & Cintra; Bechara",
            },
            {
              tipo: "faltava",
              a: "Causal, consecutiva, concessiva, temporal, proporcional, comparativa, condicional e finalidade",
              d: "Faltavam a **conformativa** e as **integrantes**. São nove tipos de circunstância, não oito.",
            },
          ],
        },
        {
          id: "oracao-principal",
          t: "Oração principal",
          o: [[702, 711]],
          b: [
            {
              k: "regra",
              x: "Principal é a oração que tem **um de seus lugares ocupado por outra oração**. Ela pode ou não fazer sentido sozinha.",
            },
            {
              k: "ex",
              x: "{a:Carlos foi ao mercado} {g:enquanto} {p:era cedo}.",
              partes: [
                ["Carlos foi ao mercado", "Oração principal. Aqui ela faz sentido sozinha, porque a outra só acrescenta o tempo."],
                ["enquanto", "Conjunção de tempo. Marca onde começa a subordinada."],
                ["era cedo", "Com _enquanto_, forma a subordinada adverbial temporal. Responde **quando?**"],
              ],
            },
            {
              k: "troca",
              t: "Se a subordinada fosse o objeto",
              de: "{a:Carlos foi ao mercado} {g:enquanto} {p:era cedo}.",
              para: "{a:Carlos espera} {g:que} {p:seja cedo}.",
              x: "_Carlos espera_ é a principal e não se sustenta sozinha: espera **o quê?** Falta o objeto, que é a própria subordinada. Portanto “sentido completo” não define a principal.",
            },
            {
              k: "duvida",
              q: "Então como acho a principal com segurança?",
              x: "Procuro o conectivo (_que, se, quando, enquanto, já que_). A oração que ele abre é a subordinada. A que sobra é a principal.",
            },
          ],
          n: [
            {
              tipo: "erro",
              a: "É aquela oração que terá sentido completo",
              d: "Só acontece quando a subordinada é circunstância. Em _Espero que venhas_, a principal _Espero_ fica incompleta.",
            },
            {
              tipo: "erro",
              a: "Oração principal assindética / subordinada sindética",
              d: "Basta **principal** e **subordinada adverbial temporal** (desenvolvida). _Sindética_ e _assindética_ não se usam aqui.",
            },
          ],
        },
        {
          id: "tres-subordinadas",
          t: "Substantiva, adjetiva e adverbial",
          o: [[715, 724]],
          b: [
            {
              k: "p",
              x: "Toda subordinada é de um destes três tipos. O que muda é o papel que ela ocupa na principal, e cada papel tem um teste.",
            },
            {
              k: "tabela",
              cab: ["Tipo", "Teste", "Exemplo"],
              lin: [
                ["Substantiva", "troca por **isso**", "_Espero {p:que venhas}._ → Espero isso."],
                ["Adjetiva", "responde **qual?**; se desenvolvida, tem pronome relativo", "_O livro {p:que li} é bom._ → Qual livro?"],
                ["Adverbial", "dá uma circunstância", "_Comecei a ler, {p:já que não poderia andar}._ → Por quê?"],
              ],
            },
            {
              k: "ex",
              x: "{a:Comecei a ler}, {g:já que} {p:não poderia andar}.",
              partes: [
                ["Comecei a ler", "Oração principal. É a consequência."],
                ["já que", "Locução conjuntiva de causa. Troco por _porque_ e o sentido fica."],
                ["não poderia andar", "O motivo. Com _já que_, forma a subordinada adverbial causal."],
              ],
            },
            {
              k: "troca",
              t: "Se a oração viesse reduzida",
              de: "Comecei a ler, {g:já que} {p:não poderia andar}.",
              para: "{p:Não podendo andar}, comecei a ler.",
              x: "Sumiu o conectivo e o verbo foi para o gerúndio. Continua sendo o motivo, portanto continua causal. Mudou só a forma, de desenvolvida para reduzida.",
            },
          ],
          n: [
            { tipo: "grafia", a: "“Comei a ler” Consequência", d: "**Comecei** a ler." },
            {
              tipo: "erro",
              a: "Pode ser sindética (com conjunção) ou assindética (sem conjunção)",
              d: "**Desenvolvida** (com conectivo) ou **reduzida** (sem conectivo, com infinitivo, gerúndio ou particípio).",
            },
          ],
        },
      ],
    },
  ],
};
