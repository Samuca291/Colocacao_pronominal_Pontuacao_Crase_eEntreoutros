import type { Capitulo } from "./tipos";

export const pontuacao: Capitulo = {
  id: "pontuacao",
  t: "Pontuação",
  curto: "Pontuação",
  pergunta: "A vírgula vai isolar alguma coisa, ou vai cortar o que devia ficar junto?",
  o: [[728, 728]],
  abre: [
    {
      k: "fig",
      f: {
        tipo: "decisao",
        passos: [
          { q: "Ela cairia sozinha entre sujeito e verbo, ou entre verbo e complemento?", r: "proibida", n: "tire a vírgula" },
          { q: "Há termo fora do lugar, encaixado, explicativo ou chamando alguém?", r: "isole", n: "uma na ponta, duas no meio" },
          { q: "Há itens com a mesma função, sem “e” entre eles?", r: "separe", n: "uma entre os itens" },
        ],
        fim: { q: "Frase na ordem direta, sem nada disso", r: "sem", n: "não ponha vírgula" },
      },
      leg: "Pergunto pela função do trecho. Pausa de respiração não serve de critério.",
    },
  ],
  grupos: [
    {
      topicos: [
        {
          id: "svc",
          t: "SVC: onde a vírgula não entra",
          o: [[733, 741]],
          b: [
            {
              k: "regra",
              x: "Uma vírgula sozinha não separa o sujeito do verbo, nem o verbo do complemento. SVC é **s**ujeito, **v**erbo, **c**omplemento.",
            },
            {
              k: "ex",
              j: "errado",
              x: "{a:Isso}, {a:passou} diante dos meus olhos.",
              partes: [
                ["Isso", "Sujeito: é o que passou."],
                ["passou", "Verbo. Entre ele e o sujeito só há a vírgula, portanto ela corta o que devia ficar junto."],
              ],
            },
            {
              k: "ex",
              j: "certo",
              x: "{a:Isso} {a:passou} diante dos meus olhos.",
              partes: [["diante dos meus olhos", "Diz **onde** passou. É adjunto adverbial no fim da frase, sem vírgula."]],
            },
            {
              k: "fig",
              f: {
                tipo: "filas",
                linhas: [
                  {
                    titulo: "Uma vírgula: corta",
                    itens: [
                      { f: "a", t: "Isso", r: "sujeito" },
                      { f: "v", e: "nao" },
                      { f: "a", t: "passou", r: "verbo" },
                      { f: "n", t: "diante dos meus olhos" },
                    ],
                  },
                  {
                    titulo: "Um par: isola o que está encaixado",
                    itens: [
                      { f: "a", t: "Isso", r: "sujeito" },
                      { f: "v" },
                      { f: "g", t: "de repente", r: "encaixe" },
                      { f: "v" },
                      { f: "a", t: "passou", r: "verbo" },
                    ],
                  },
                ],
              },
              leg: "Tiro o que está entre as duas vírgulas: sobra “Isso passou”, inteiro.",
            },
            {
              k: "duvida",
              q: "Já vi vírgula entre sujeito e verbo em texto bom. Como pode?",
              x: "Conto as vírgulas. Se forem duas, elas isolam um encaixe e a frase se refaz quando eu o tiro. Se for uma só, é erro.",
            },
            {
              k: "prova",
              p: "TJ-SP 2021, questão 16",
              x: "Em três das quatro alternativas erradas, o defeito era este. O sujeito às vezes é uma oração inteira.",
              itens: [
                ["errado", "A outra mão do homem, está ao alcance dela…", "Sujeito separado do verbo."],
                ["errado", "Poder ter, é exatamente o que ela precisa…", "O sujeito é a oração _Poder ter_."],
                ["errado", "Ela sabe que o que sente, pode nunca mais voltar…", "O sujeito de _pode_ é _o que sente_."],
                ["certo", "O homem, como não era donzela, que cumprisse, então, a sua missão de cuidar do fogo.", "Cada encaixe tem seu par de vírgulas."],
              ],
            },
          ],
          n: [
            { tipo: "grafia", a: "Não se separe sujeito de verbo · que não no caso é “passou”", d: "Não se **separa** sujeito de verbo · que **no caso** é _passou_" },
            {
              tipo: "faltava",
              a: "proibição sem exceção",
              d: "Faltava o caso do **par de vírgulas**, que é permitido e aparece muito em prova.",
              q: "Cunha & Cintra: termos essenciais e integrantes não se separam por vírgula.",
            },
          ],
        },
        {
          id: "enumeracao",
          t: "Palavras de mesma função sintática (enumeração)",
          o: [[743, 747]],
          b: [
            {
              k: "regra",
              x: "Itens que respondem à **mesma pergunta** têm a mesma função e se separam por vírgula. Antes do _e_ que fecha a lista, ela não entra.",
            },
            {
              k: "ex",
              j: "certo",
              x: "Fiz um banquete de {a:macarrão}, {a:carne}, {a:fígado}.",
              partes: [["macarrão, carne, fígado", "Os três respondem **banquete de quê?** São núcleos do mesmo adjunto adnominal, que é o termo que caracteriza o nome _banquete_."]],
              fecho: "Com _e_, fica _macarrão, carne **e** fígado_: a última vírgula dá lugar à conjunção.",
            },
            {
              k: "troca",
              t: "Se um item respondesse a outra pergunta",
              de: "Fiz um banquete de macarrão, carne, fígado.",
              para: "Fiz um banquete de macarrão no domingo.",
              x: "_No domingo_ responde **quando?** e não entra na lista. No fim da frase, dispensa vírgula.",
            },
          ],
          n: [{ tipo: "grafia", a: "uma adjunto adnominal", d: "**um** adjunto adnominal" }],
        },
        {
          id: "omissao-do-verbo",
          t: "Omissão do verbo: elipse, zeugma, vírgula vicária",
          o: [[751, 759]],
          b: [
            {
              k: "p",
              x: "**Elipse** é deixar de escrever um termo que se entende. **Zeugma** é a elipse de um termo que já apareceu na frase. **Vírgula vicária** é o apelido da vírgula que fica no lugar do verbo omitido.",
            },
            {
              k: "ex",
              j: "certo",
              x: "Eu {a:como} carne; meu irmão{p:,} [[come]] peixe.",
              partes: [
                ["como", "O verbo aparece aqui."],
                [",", "Marca o ponto em que o mesmo verbo sumiu."],
                [";", "Separa as duas orações, já que a segunda tem vírgula por dentro."],
              ],
            },
            {
              k: "ex",
              j: "certo",
              x: "Eu {a:como} carne; meu irmão{p:,} não [[come carne]].",
              partes: [["não", "Sobrou a negação. O que sumiu foi o verbo com o complemento."]],
              fecho: "Era a frase do caderno. Está certa; só mostra menos o verbo que falta.",
            },
            {
              k: "duvida",
              q: "Toda omissão de verbo pede vírgula?",
              x: "Costuma pedir, mas não sempre. Bechara diz que a vírgula entra **às vezes** para indicar a elipse. Quando a frase é curta e clara, ela pode faltar.",
            },
            {
              k: "prova",
              p: "Vestibular Unesp 2017 (prova da VUNESP), citando Bechara no enunciado",
              itens: [["certo", "… em certas condições, o espaço pode encurtar, e o tempo{p:,} dilatar.", "[[pode]] dilatar. A vírgula ocupa o lugar de _pode_."]],
            },
          ],
          n: [
            {
              tipo: "faltava",
              a: "utilizaremos sempre a vírgula",
              d: "“Sempre” é forte demais. A formulação de Bechara é “às vezes”.",
              q: "Bechara, citado em prova da VUNESP",
            },
            { tipo: "grafia", a: "um VERBOS ou EXPRESSÃO VERBAL", d: "um **verbo** ou uma expressão verbal" },
          ],
        },
        {
          id: "aposto",
          t: "Aposto",
          o: [[761, 777]],
          b: [
            {
              k: "p",
              x: "Aposto é um termo com núcleo substantivo que explica, resume ou identifica outro substantivo ou pronome. O explicativo fica isolado por vírgulas.",
            },
            {
              k: "ex",
              j: "certo",
              x: "{a:Carlos}, {p:meu amigo}, foi à feira comprar batatas.",
              partes: [
                ["meu amigo", "Explica quem é _Carlos_. O núcleo é _amigo_, um substantivo."],
                ["teste", "Tiro o aposto e a frase segue de pé: _Carlos foi à feira comprar batatas_."],
              ],
            },
            {
              k: "ex",
              j: "certo",
              x: "{a:Itaperuna}, {p:linda cidade que se encontra ao norte de Miracema}, {p:cidade pequena}, foi descoberta em 3 de março de 1534.",
              partes: [
                ["linda cidade…", "Primeiro aposto. O núcleo é _cidade_ e explica _Itaperuna_."],
                ["cidade pequena", "Segundo aposto. O núcleo também é _cidade_, mas explica **Miracema**, o nome mais próximo."],
                ["foi descoberta", "Verbo de _Itaperuna_. Por isso as vírgulas vêm em pares."],
              ],
              fecho: "A frase é exemplo de estrutura. Não tome a data como fato histórico.",
            },
            {
              k: "fig",
              f: {
                tipo: "fila",
                itens: [
                  { f: "a", t: "Itaperuna" },
                  { f: "p", t: "linda cidade…" },
                  { f: "a", t: "Miracema" },
                  { f: "p", t: "cidade pequena" },
                ],
                arcos: [
                  { de: 1, para: 0, t: "explica", c: "p" },
                  { de: 3, para: 2, t: "explica", c: "p" },
                ],
              },
              leg: "Cada aposto explica o nome que está logo antes dele.",
            },
            {
              k: "ex",
              j: "certo",
              x: "Não é assim que {a:vocês} fazem, {p:você e a mamãe}, quando leem a capa molhada!",
              partes: [["você e a mamãe", "Um aposto só, com dois núcleos. Explica quem são _vocês_."]],
            },
            {
              k: "troca",
              t: "Se o aposto identificasse, em vez de explicar",
              de: "Drummond, {p:poeta mineiro}, nasceu em Itabira.",
              para: "O poeta {p:Drummond} nasceu em Itabira.",
              x: "Agora _Drummond_ diz **qual** poeta. Sem ele, a frase perde o alvo. É aposto **especificativo**, e não leva vírgula.",
            },
          ],
          n: [
            {
              tipo: "faltava",
              a: "É um termo que explica um substantivo",
              d: "Faltava o aposto **especificativo**, que não leva vírgula: _o poeta Drummond_, _a cidade de Itaperuna_.",
            },
            {
              tipo: "exemplo",
              a: "(você/mamãe) são apostos",
              d: "É **um** aposto com dois núcleos ligados por _e_.",
            },
          ],
        },
        {
          id: "vocativo",
          t: "Vocativo",
          o: [[779, 785]],
          b: [
            {
              k: "regra",
              x: "Vocativo é o nome de quem eu chamo na frase. Fica sempre isolado: uma vírgula se estiver na ponta, duas se estiver no meio.",
            },
            {
              k: "ex",
              j: "certo",
              x: "{p:Maria}, vou ao cinema com a sua irmã.",
              partes: [
                ["Maria", "É com quem falo. Não faz nada na frase."],
                ["vou", "O sujeito é [[eu]]. Isso prova que _Maria_ não é o sujeito."],
              ],
            },
            {
              k: "troca",
              t: "Se Maria fosse quem vai",
              de: "{p:Maria}, vou ao cinema com a sua irmã.",
              para: "{a:Maria} vai ao cinema com a sua irmã.",
              x: "Agora _Maria_ é o sujeito de _vai_. A vírgula sai, pois separaria sujeito e verbo ({r:svc}).",
            },
          ],
          n: [
            {
              tipo: "faltava",
              a: "tem a intenção de dar ênfase ao nome",
              d: "A função é **chamar** o interlocutor. Ênfase é outra coisa e não ajuda a reconhecer.",
            },
          ],
        },
        {
          id: "adjunto-adverbial",
          t: "Adjunto adverbial fora do lugar",
          o: [[787, 795]],
          b: [
            {
              k: "p",
              x: "Adjunto adverbial é a palavra ou expressão que dá a circunstância: tempo, modo, intensidade, lugar. O lugar dele é o fim da oração. Isso é a **ordem direta**.",
            },
            {
              k: "regra",
              x: "No fim, sem vírgula. Se ele vai para o começo ou para o meio, a vírgula marca a mudança.",
            },
            {
              k: "ex",
              j: "certo",
              x: "Minha amiga brincou {g:no parque}.",
              partes: [["no parque", "Responde **onde?** Está no fim: ordem direta, sem vírgula."]],
            },
            {
              k: "ex",
              j: "certo",
              x: "{g:No parque}, minha amiga brincou.",
              partes: [["No parque", "O mesmo trecho, agora na frente: ordem indireta."]],
            },
            {
              k: "fig",
              f: {
                tipo: "fila",
                itens: [
                  { f: "g", t: "No parque" },
                  { f: "v" },
                  { f: "n", t: "minha amiga brincou" },
                  { f: "s", r: "vaga de origem" },
                ],
                arcos: [{ de: 3, para: 0, t: "saiu do fim e foi para a frente" }],
              },
              leg: "A vírgula avisa que há um trecho fora da vaga de origem.",
            },
            {
              k: "p",
              x: "Se o adjunto é curto, a vírgula pode faltar ({r:adverbio-curto}). Se é longo ou está no meio da frase, ela é necessária.",
            },
            {
              k: "prova",
              p: "TJ-SP 2023, questão 12",
              itens: [["certo", "{g:Debaixo da chuva}, Coldplay recebe Seu Jorge em show que abre maratona no Brasil.", "Adjunto na frente, uma vírgula, e nada entre sujeito e verbo."]],
            },
          ],
        },
        {
          id: "oracao-adverbial",
          t: "Oração adverbial: vírgula conforme a posição",
          o: [[797, 823]],
          b: [
            {
              k: "p",
              x: "É um adjunto adverbial que tem **verbo**. As ideias possíveis são as nove da tabela de {r:oracao-subordinada}.",
            },
            {
              k: "mnemo",
              s: "6C + FTP",
              partes: [
                ["6C", "**c**ausal, **c**omparativa, **c**oncessiva, **c**ondicional, **c**onformativa, **c**onsecutiva"],
                ["F", "**f**inal"],
                ["T", "**t**emporal"],
                ["P", "**p**roporcional"],
              ],
              falha: "Dá só os nomes. O que identifica cada uma é a conjunção e o sentido.",
            },
            { k: "caso", x: "Ordem indireta: vírgula obrigatória" },
            {
              k: "p",
              x: "Se a oração adverbial vem antes da principal, a vírgula é obrigatória. Se vem encaixada no meio, são duas.",
            },
            {
              k: "tabela",
              cab: ["Frase", "Ideia"],
              lin: [
                ["_{g:Para conseguir uma bala}, voltei a trabalhar._", "finalidade"],
                ["_{g:A fim de conseguir uma bala}, voltei a trabalhar._", "finalidade"],
                ["_{g:Porque perdeu o jogo}, ele chorou._", "causa"],
                ["_{g:Se você me ajudar}, estudarei mais._", "condição"],
                ["_{g:Embora estivesse cansado}, ele continuou trabalhando._", "concessão"],
              ],
            },
            {
              k: "ex",
              j: "errado",
              x: "{g:Para conseguir uma bala} voltei a trabalhar.",
              partes: [["bala | voltei", "Falta a vírgula nessa emenda, onde a subordinada acaba e a principal começa."]],
            },
            { k: "caso", x: "Ordem direta: quase sempre facultativa" },
            {
              k: "ex",
              j: "certo",
              x: "Voltei a trabalhar {g:a fim de conseguir uma bala}.",
              partes: [["a fim de conseguir uma bala", "Oração de finalidade, no lugar dela. Sem vírgula é a forma mais segura."]],
            },
            {
              k: "limite",
              x: "Cunha & Cintra mandam separar a oração adverbial “principalmente quando anteposta”, ou seja, depois da principal a vírgula é opcional. O curso de vírgula do STF, com base em Piacentini, abre exceção para três tipos que ficam **sem** vírgula no fim: comparativa, consecutiva e final.",
            },
            {
              k: "duvida",
              q: "O caderno diz que a VUNESP considera errada a vírgula na ordem direta. Procede?",
              x: "Não encontrei documento da banca que diga isso, e achei o contrário em uso: um texto da prova do TJ-SP 2021 traz _… repositor de novos consumidores**,** já que o consumo de tabaco mata…_, com vírgula antes da causal no fim. Portanto não elimino uma alternativa só por essa vírgula. Procuro primeiro um erro certo.",
            },
          ],
          n: [
            {
              tipo: "erro",
              a: "a banca VUNESP e outras consideram errado esse uso. Opte por considerar incorreto",
              d: "Não é regra documentada, e um texto de prova da própria VUNESP usa essa vírgula. Trate como **facultativa**.",
              q: "Cunha & Cintra; TJ-SP 2021, questão 21",
            },
            { tipo: "faltava", a: "5C + FTP", d: "São **6C**: faltava a **c**omparativa." },
            { tipo: "grafia", a: "ordens: direita e indireta", d: "ordem **direta** e indireta" },
          ],
        },
        {
          id: "adverbio-curto",
          t: "Advérbio curto na frente da oração",
          o: [[827, 834]],
          b: [
            {
              k: "regra",
              x: "Se o que foi para a frente é **curto**, como um advérbio só, a vírgula é facultativa. Quanto mais extenso, mais necessária ela fica.",
            },
            {
              k: "ex",
              j: "duas",
              x: "{g:Ontem} comi a melhor sopa da minha vida. {g:Ontem}, comi a melhor sopa da minha vida.",
              partes: [["Ontem", "Uma palavra. Com vírgula, ganha realce; sem ela, corre junto. O sentido e a análise não mudam."]],
            },
            {
              k: "troca",
              t: "Se a circunstância fosse longa",
              de: "{g:Ontem} comi a melhor sopa da minha vida.",
              para: "{g:Ontem à noite, na casa da minha avó}, comi a melhor sopa da minha vida.",
              x: "São duas circunstâncias, tempo e lugar. A vírgula separa uma da outra e as duas do resto.",
            },
            {
              k: "duvida",
              q: "A vírgula facultativa mexe em alguma outra regra?",
              x: "Mexe na colocação do pronome. _Ontem {p:me} serviram sopa_, mas _Ontem, serviram-{p:me} sopa_. A pausa corta a atração ({r:negativas-e-adverbios}).",
            },
          ],
          n: [
            {
              tipo: "faltava",
              a: "caso tenha menos que 2 deles […] mais de um advérbio a vírgula é obrigatória",
              d: "O critério das gramáticas é a **extensão**, não a contagem de advérbios.",
              q: "Cunha & Cintra: “de pequeno corpo (um advérbio, por exemplo)”",
            },
            { tipo: "grafia", a: "“Ontem fui comi a melhor sopa”", d: "“Ontem **comi** a melhor sopa”" },
          ],
        },
        {
          id: "oracao-adjetiva",
          t: "Oração adjetiva: restritiva e explicativa",
          o: [[836, 858]],
          b: [
            {
              k: "p",
              x: "A oração subordinada adjetiva (O.S.A.) caracteriza um nome. Na forma desenvolvida, começa com pronome relativo.",
            },
            {
              k: "regra",
              x: "**Sem vírgulas**, ela recorta uma parte do grupo: restritiva. **Com vírgulas**, ela informa algo sobre todo o grupo: explicativa.",
            },
            {
              k: "ex",
              x: "Minha mulher {p:que mora em São Paulo} é atleta.",
              partes: [["que mora em São Paulo", "Sem vírgulas. Serve para dizer **qual** mulher, então a frase dá a entender que tenho mais de uma."]],
            },
            {
              k: "ex",
              x: "Minha mulher, {p:que mora em São Paulo}, é atleta.",
              partes: [["que mora em São Paulo", "Com vírgulas. É informação extra sobre a única mulher que tenho."]],
              fecho: "As duas frases são corretas. O que muda é o que elas afirmam.",
            },
            {
              k: "fig",
              f: { tipo: "conjuntos" },
              leg: "Os candidatos que enviaram recurso foram atendidos × Os candidatos, que enviaram recurso, foram atendidos.",
            },
            { k: "caso", x: "Quando não aparece o relativo" },
            {
              k: "ex",
              x: "O aluno {a:esperto de malandragem} fala muito baixo.",
              partes: [["esperto de malandragem", "Não tem verbo. Sem verbo não há oração. É adjunto adnominal, um adjetivo com seu complemento."]],
            },
            {
              k: "troca",
              t: "Se o verbo aparecesse",
              de: "O aluno {a:esperto de malandragem} fala muito baixo.",
              para: "O aluno {p:que é esperto de malandragem} fala muito baixo.",
              x: "Agora há _é_, um verbo, e _que_, um relativo. Nasceu a oração adjetiva. O sentido é o mesmo, mas a análise mudou.",
            },
            {
              k: "p",
              x: "A adjetiva sem relativo existe, sim: é a **reduzida**. Em _O aluno {p:vindo de Minas} fala muito baixo_, _vindo_ é particípio de _vir_. Há verbo, então há oração: [[que veio]] de Minas.",
            },
          ],
          n: [
            {
              tipo: "erro",
              a: "Está implícito o “que é” antes do “esperto”",
              d: "Sem verbo escrito, não é oração: é **adjunto adnominal**. A adjetiva sem relativo é a reduzida, com verbo no particípio, gerúndio ou infinitivo.",
            },
            {
              tipo: "grafia",
              a: "Nem sempre, a O.S.A virá · as vezes pode estar",
              d: "Nem sempre a O.S.A. virá (sem vírgula) · **às** vezes (locução feminina, com crase)",
            },
          ],
        },
        {
          id: "conjuncao-coordenativa",
          t: "Vírgula antes de conjunção coordenativa",
          o: [[861, 881]],
          b: [
            {
              k: "p",
              x: "São as cinco do mnemônico 3A CE: aditivas, adversativas, alternativas, conclusivas e explicativas ({r:oracao-coordenada}). A regra do “mesmo sujeito” vale só para o **e**.",
            },
            { k: "caso", x: "Com E, mesmo sujeito: sem vírgula" },
            {
              k: "ex",
              j: "certo",
              x: "{a:Casei} {g:e} {a:fui} à festa.",
              partes: [["Casei / fui", "Quem casou? [[eu]]. Quem foi? [[eu]]. Um sujeito só para os dois verbos, e o _e_ já faz a ligação."]],
              fecho: "A exceção é o _e_ repetido por ênfase, que Cunha & Cintra mostram com Bilac: _Trabalha, e teima, e lima, e sofre, e sua!_",
            },
            { k: "caso", x: "Com E, sujeitos diferentes: facultativa" },
            {
              k: "ex",
              j: "duas",
              x: "Fui à padaria, {g:e} Vagner ficou em casa. Fui à padaria {g:e} Vagner ficou em casa.",
              partes: [
                ["Fui", "Sujeito [[eu]]."],
                ["ficou", "Sujeito _Vagner_. A vírgula ajuda o leitor a ver a troca."],
              ],
            },
            {
              k: "fig",
              f: {
                tipo: "filas",
                linhas: [
                  {
                    titulo: "Um sujeito só",
                    itens: [
                      { f: "a", t: "Casei", r: "eu" },
                      { f: "g", t: "e" },
                      { f: "a", t: "fui à festa", r: "eu" },
                    ],
                  },
                  {
                    titulo: "Dois sujeitos",
                    itens: [
                      { f: "a", t: "Fui à padaria", r: "eu" },
                      { f: "v", e: "pode" },
                      { f: "g", t: "e" },
                      { f: "a", t: "Vagner ficou", r: "Vagner" },
                    ],
                  },
                ],
              },
              leg: "Pergunto quem faz cada ação. Só quando a resposta muda é que a vírgula antes do E pode entrar.",
            },
            { k: "caso", x: "Com MAS, PORÉM, LOGO, POIS: com vírgula, mesmo com sujeito igual" },
            {
              k: "ex",
              j: "certo",
              x: "Estudei, {g:mas} não passei.",
              partes: [["mas", "O sujeito é [[eu]] nas duas. Ainda assim há vírgula, porque a conjunção é adversativa."]],
            },
            { k: "caso", x: "A frase do caderno" },
            {
              k: "ex",
              j: "errado",
              x: "Indo a padaria percebi, e Vagner comendo também.",
              partes: [
                ["Indo a padaria", "Ir **a** + **a** padaria: falta a crase. E a oração reduzida veio na frente: falta a vírgula depois dela."],
                ["Vagner comendo", "É o que eu percebi, ou seja, o objeto de _percebi_. Não cabem _e_ nem vírgula entre verbo e complemento."],
              ],
              fecho: "Fica: _Indo {p:à} padaria, percebi Vagner comendo também._",
            },
            {
              k: "limite",
              x: "Sobre sujeitos diferentes, Cunha & Cintra dizem que se separam **geralmente** por vírgula. Gramáticos atuais, como Fernando Pestana, a tratam como facultativa. Nenhum dos dois manda eliminar a frase sem ela.",
            },
          ],
          n: [
            {
              tipo: "erro",
              a: "Quando a conjunção estiver interligando orações de mesmo sujeito, vírgula proibida!",
              d: "Só com **e** (e _nem_). _Estudei, mas não passei_ tem o mesmo sujeito e leva vírgula.",
              q: "Cunha & Cintra: separam-se as sindéticas, “salvo as introduzidas pela conjunção e”",
            },
            {
              tipo: "erro",
              a: "Os dois exemplos estão corretos! (Indo a padaria percebi…)",
              d: "Nenhum dos dois está. Faltam a crase e a vírgula da oração reduzida, e sobra o _e_.",
            },
            {
              tipo: "faltava",
              a: "portanto não posso separar o SVC",
              d: "O motivo não é o SVC. É que o _e_ já liga duas ações do mesmo sujeito.",
            },
          ],
        },
      ],
    },
  ],
};
