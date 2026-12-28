import type { Capitulo } from "./tipos";

export const regencia: Capitulo = {
  id: "regencia",
  t: "Regência verbal",
  curto: "Regência verbal",
  pergunta: "O verbo chega ao complemento direto ou por uma ponte? Que ponte?",
  o: [[604, 604]],
  abre: [
    {
      k: "p",
      x: "Regência é a relação entre o verbo e o complemento dele. O verbo **transitivo direto** encosta no complemento, sem preposição. O **transitivo indireto** precisa de preposição. O **transitivo direto e indireto** tem os dois. O **intransitivo** dispensa complemento.",
    },
    {
      k: "p",
      x: "Descubro perguntando ao verbo: quem _faz isso_, faz **o quê?**, ou **a quê?**, **de quê?** A preposição que aparece na pergunta é a que ele rege.",
    },
  ],
  grupos: [
    {
      topicos: [
        {
          id: "assistir",
          t: "Assistir",
          o: [[607, 611]],
          b: [
            {
              k: "regra",
              x: "No sentido de **ver**, é transitivo indireto e exige _a_. No sentido de **ajudar**, é transitivo direto.",
            },
            {
              k: "ex",
              j: "certo",
              x: "{g:Assisti} {p:àquele} {a:filme}.",
              partes: [
                ["Assisti", "Vi. Quem assiste, assiste **a** alguma coisa."],
                ["àquele", "a + aquele: as duas letras se fundem ({r:aquele-aquela})."],
              ],
            },
            {
              k: "troca",
              t: "Se o sentido fosse ajudar",
              de: "{g:Assisti} {p:ao} filme.",
              para: "O médico {g:assistiu} {a:o paciente}.",
              x: "O médico cuidou do paciente. O verbo é o mesmo, mas agora encosta direto no complemento.",
            },
            {
              k: "fig",
              f: {
                tipo: "ponte",
                linhas: [
                  { sentido: "ver: com ponte", v: "assisti", prep: "a", c: "o filme" },
                  { sentido: "ajudar: encosta direto", v: "assistiu", prep: null, c: "o paciente" },
                ],
              },
              leg: "Primeiro decido o sentido. Ele é que diz se há ponte.",
            },
            {
              k: "duvida",
              q: "Posso trocar “ao filme” por “lhe”?",
              x: "Não. Com _assistir_ no sentido de ver, uso **a ele**: _Assisti a ele_.",
            },
          ],
          n: [
            {
              tipo: "faltava",
              a: "No sentido de olhar, cabe preposição",
              d: "Não é que “cabe”: a norma **exige** a preposição _a_. E faltava o outro sentido, em que ela some.",
            },
          ],
        },
        {
          id: "disponibilizar",
          t: "Disponibilizar",
          o: [[613, 617]],
          b: [
            { k: "regra", x: "É transitivo direto e indireto: disponibilizar algo **a** alguém." },
            {
              k: "ex",
              j: "certo",
              x: "Quero que {g:disponibilize} {a:essas caixas de pinheiro} {p:à} {a:loja} de José.",
              partes: [
                ["disponibilize", "Pede dois complementos, um de cada tipo."],
                ["essas caixas de pinheiro", "O quê? Objeto direto, sem preposição."],
                ["à loja de José", "A quem? Objeto indireto: preposição _a_ + _a loja_."],
              ],
            },
          ],
          n: [{ tipo: "grafia", a: "verbo transitivo direito e indireto", d: "transitivo **direto** e indireto" }],
        },
        {
          id: "preferir",
          t: "Preferir",
          o: [[619, 625]],
          b: [
            {
              k: "regra",
              x: "É transitivo direto e indireto: prefiro uma coisa **a** outra. Sem _mais_ e sem _do que_, pois a ideia de “mais” já está no verbo.",
            },
            {
              k: "ex",
              j: "duas",
              x: "Prefiro feijão {p:a} picanha. Prefiro o feijão {p:à} picanha.",
              partes: [
                ["feijão a picanha", "Nenhum dos dois tem artigo. Só preposição."],
                ["o feijão à picanha", "Os dois têm artigo: **o** feijão, a + **a** picanha."],
              ],
              fecho: "As duas são certas porque mantêm o paralelismo ({r:paralelismo}).",
            },
            {
              k: "ex",
              j: "certo",
              x: "Prefiro {a:dormir} {p:a} {a:andar}.",
              partes: [["andar", "Verbo: não aceita artigo, portanto sem acento."]],
            },
            {
              k: "ex",
              j: "certo",
              x: "{p:A} {a:andar}, prefiro {a:dormir}.",
              partes: [["A andar", "O complemento indireto foi para a frente e levou a preposição junto. A ordem mudou; a regência, não."]],
            },
            {
              k: "prova",
              p: "TJ-SP 2024, questão 15",
              itens: [["certo", "… que preferia manter bem areada {p:a} nutrir a raiva…", "Preferir uma ação **a** outra."]],
            },
          ],
          n: [
            {
              tipo: "erro",
              a: "“Prefiro feijão à picanha”",
              d: "Quebra o paralelismo: _feijão_ sem artigo, _picanha_ com. Fica _feijão **a** picanha_ ou _**o** feijão **à** picanha_.",
            },
          ],
        },
        {
          id: "agradecer-perdoar-pagar",
          t: "Agradecer, perdoar, pagar",
          o: [[627, 633]],
          b: [
            {
              k: "regra",
              x: "**Coisa** é objeto direto, sem preposição. **Pessoa** é objeto indireto, com _a_. Os dois podem vir juntos: _paguei a conta ao dono_.",
            },
            {
              k: "fig",
              f: {
                tipo: "ponte",
                linhas: [
                  { sentido: "coisa: encosta direto", v: "pague", prep: null, c: "as suas contas" },
                  { sentido: "pessoa: pede a", v: "pague", prep: "a", c: "os credores" },
                ],
              },
              leg: "O verbo é o mesmo. Quem define a ponte é a natureza do complemento.",
            },
            {
              k: "ex",
              j: "certo",
              x: "{g:Agradeço} {p:a} {a:todos} aqui presentes.",
              partes: [["todos", "Pessoas: preposição. É indefinido, sem artigo, então não há crase."]],
            },
            {
              k: "ex",
              j: "certo",
              x: "{g:Perdoo} {p:a ti} {a:as maldades} que fizeste comigo.",
              partes: [
                ["a ti", "Pessoa: com _a_. Também cabe _Perdoo-{p:te}_."],
                ["as maldades", "Coisa: direto, sem _de_."],
              ],
            },
            {
              k: "ex",
              j: "certo",
              x: "Quero que {g:pague} {a:as suas contas}.",
              partes: [["as suas contas", "Coisa: direto. Existe só o artigo _as_. Sem preposição, sem acento."]],
            },
            {
              k: "troca",
              t: "Se quem recebe fosse uma pessoa",
              de: "Quero que {g:pague} {a:as suas contas}.",
              para: "Quero que {g:pague} {p:às} {a:suas credoras}.",
              x: "Agora o complemento é pessoa e pede _a_. A preposição encontra o artigo _as_ e a crase aparece.",
            },
            {
              k: "limite",
              x: "Os dicionários de regência de Luft e de Borba registram também _pagar o João_, sem preposição. A tradição, que as provas seguem, pede _pagar **ao** João_.",
            },
          ],
          n: [
            {
              tipo: "contradicao",
              a: "“Quero que pague às suas contas”",
              d: "Contradiz a regra do próprio caderno: _contas_ é coisa. Fica _pague **as** suas contas_, sem acento.",
              q: "Cunha & Cintra; Bechara; Luft",
            },
            {
              tipo: "erro",
              a: "“Perdoo a ti de suas maldades para comigo”",
              d: "Maldades é coisa: entra direto, sem _de_. E _ti_ combina com _tuas_ ou _que fizeste_, não com _suas_.",
            },
          ],
        },
        {
          id: "chegar",
          t: "Chegar",
          o: [[635, 640]],
          b: [
            {
              k: "regra",
              x: "O lugar de destino vem com **a**. Na fala usamos _em_, mas a norma pede _chegar **a** casa_, _chegar **ao** trabalho_.",
            },
            {
              k: "ex",
              j: "certo",
              x: "Quero saber {p:aonde} devemos {g:chegar}.",
              partes: [["aonde", "a + onde. O _a_ é o que _chegar_ pede. _Onde_ sozinho serve para verbo parado: _onde estamos_."]],
            },
            {
              k: "ex",
              j: "certo",
              x: "José, {g:chegando} {p:à} {a:terra natal}, deparou-se com um mar de pessoas.",
              partes: [
                ["à terra natal", "chegar **a** + **a** terra natal. _Natal_ especifica ({r:casa-terra-distancia})."],
                ["duas vírgulas", "_Chegando à terra natal_ está encaixado entre o sujeito _José_ e o verbo _deparou-se_. O par isola o encaixe."],
              ],
            },
            {
              k: "duvida",
              q: "Só existe a preposição “a” com chegar?",
              x: "Para **destino**, sim. Outras preposições marcam outras coisas: _chegou **de** Minas_ (origem), _chegou **em** maio_ (tempo).",
            },
            {
              k: "limite",
              x: "A tradição classifica _chegar_ como intransitivo, e o lugar como adjunto adverbial. Rocha Lima fala em complemento circunstancial; Luft, em transitivo circunstancial. A preposição não muda com o rótulo.",
            },
          ],
          n: [
            {
              tipo: "erro",
              a: "É um verbo transitivo indireto e aceita apenas a preposição “a”",
              d: "Na classificação tradicional é **intransitivo** com adjunto de lugar. E o _a_ é para destino: há _de_ para origem e _em_ para tempo.",
              q: "Tradição gramatical; Rocha Lima; Luft",
            },
            {
              tipo: "grafia",
              a: "“José chegando à terra natal, deparou-se”",
              d: "Faltava a primeira vírgula. Com uma só, ela separa o sujeito do verbo ({r:svc}).",
            },
          ],
        },
        {
          id: "enviar",
          t: "Enviar",
          o: [[642, 646]],
          b: [
            { k: "regra", x: "É transitivo direto e indireto: enviar algo **a** alguém." },
            {
              k: "ex",
              j: "certo",
              x: "{g:Enviei} {a:a carta} {p:à} {a:Emília}.",
              partes: [
                ["a carta", "O quê? Objeto direto. Esse _a_ é só artigo."],
                ["à Emília", "A quem? Objeto indireto. Preposição + artigo do nome próprio."],
              ],
              fecho: "Como é nome de pessoa, _Enviei a carta {p:a} Emília_ também está certo ({r:nome-proprio-feminino}). E _para Emília_ é possível.",
            },
          ],
          n: [
            {
              tipo: "grafia",
              a: "“Enviei a carta á Emília”",
              d: "O acento da crase é o **grave**: _à_. O agudo (_á_) marca sílaba forte, como em _sofá_.",
            },
          ],
        },
        {
          id: "aspirar",
          t: "Aspirar",
          o: [[648, 651]],
          b: [
            {
              k: "regra",
              x: "No sentido de **desejar**, é transitivo indireto e pede _a_. No sentido de **inalar**, é transitivo direto.",
            },
            {
              k: "ex",
              j: "certo",
              x: "{g:Aspiro} {p:ao} {a:cargo} de oficial de justiça.",
              partes: [["ao cargo", "Desejo o cargo: aspirar **a** + **o** cargo. No feminino: _Aspiro {p:à} carreira de oficial de justiça_."]],
            },
            {
              k: "duvida",
              q: "E “Aspiro à oficial de justiça”?",
              x: "Com acento, _a oficial_ seria uma mulher: eu desejaria a pessoa. Se a ideia é o posto, _oficial_ vem sem artigo e sem crase: _Aspiro {p:a} oficial de justiça_.",
            },
            {
              k: "troca",
              t: "Se o sentido fosse inalar",
              de: "{g:Aspiro} {p:ao} cargo.",
              para: "{g:Aspirei} {a:o pó} da estante.",
              x: "O pó entrou pelo nariz, sem ponte nenhuma. A preposição só existe no sentido de desejar.",
            },
            {
              k: "fig",
              f: {
                tipo: "ponte",
                linhas: [
                  { sentido: "desejar: com ponte", v: "aspiro", prep: "a", c: "o cargo" },
                  { sentido: "inalar: encosta direto", v: "aspirei", prep: null, c: "o pó" },
                ],
              },
              leg: "O mesmo desenho de “assistir”: um sentido com ponte, outro sem.",
            },
          ],
          n: [
            {
              tipo: "erro",
              a: "“Aspiro à oficial de justiça”",
              d: "Sem acento, ou com o nome que faltava: _ao **cargo** de oficial_, _à **carreira** de oficial_.",
            },
          ],
        },
        {
          id: "visar",
          t: "Visar",
          o: [[653, 657]],
          b: [
            {
              k: "regra",
              x: "No sentido de **ter como objetivo**, a tradição o trata como transitivo indireto, com _a_. No sentido de **mirar** ou de **pôr visto**, é transitivo direto.",
            },
            {
              k: "ex",
              j: "certo",
              x: "{g:Viso} {p:à} {a:carreira} de bombeiro.",
              partes: [["à carreira", "Objetivo: visar **a** + **a** carreira. No masculino: _Viso **ao** posto de bombeiro_."]],
            },
            {
              k: "troca",
              t: "Se o sentido fosse pôr visto",
              de: "{g:Viso} {p:à} carreira.",
              para: "O cônsul {g:visou} {a:o passaporte}.",
              x: "Ele carimbou o documento. Sem preposição.",
            },
            {
              k: "fig",
              f: {
                tipo: "ponte",
                linhas: [
                  { sentido: "ter como objetivo: com ponte", v: "viso", prep: "a", c: "a carreira" },
                  { sentido: "mirar: encosta direto", v: "visou", prep: null, c: "o alvo" },
                  { sentido: "pôr visto: encosta direto", v: "visou", prep: null, c: "o passaporte" },
                ],
              },
              leg: "Três sentidos, uma ponte só.",
            },
            {
              k: "limite",
              x: "Luft e Borba registram _visar_ sem preposição também no sentido de objetivo. Antes de infinitivo, o _a_ cai com frequência: _visa (a) reduzir custos_. Em prova, uso com _a_.",
            },
          ],
          n: [
            {
              tipo: "faltava",
              a: "Quando tiver o sentido de almejar",
              d: "Faltavam os outros sentidos, em que a preposição some.",
            },
          ],
        },
        {
          id: "ir",
          t: "Ir",
          o: [[659, 670]],
          b: [
            {
              k: "regra",
              x: "O destino vem com **a** ou com **para**. _A_ sugere ida com volta; _para_ sugere permanência.",
            },
            {
              k: "ex",
              j: "certo",
              x: "{g:Fui} {p:a} {a:Belo Horizonte}.",
              partes: [["a", "Fui e volto logo. _Belo Horizonte_ não usa artigo, então não há crase ({r:nomes-de-lugar})."]],
            },
            {
              k: "ex",
              j: "certo",
              x: "{g:Vou} {p:para} {a:Belo Horizonte}.",
              partes: [["para", "Vou morar lá ou ficar por um bom tempo. A intenção é permanecer."]],
            },
            {
              k: "duvida",
              q: "Posso garantir que quem foi “para” se mudou?",
              x: "Não. É tendência, e o contexto corrige: _Vou para casa almoçar_ não é mudança. Uso a diferença quando a questão contrasta as duas.",
            },
          ],
          n: [
            { tipo: "grafia", a: "É sempre rege preposição · Belo horizonte", d: "**Sempre** rege preposição · Belo **Horizonte**" },
            {
              tipo: "faltava",
              a: "estou indo a passeio",
              d: "O que _a_ sugere é ida com volta. Pode ser passeio, trabalho ou consulta.",
            },
          ],
        },
      ],
    },
  ],
};
