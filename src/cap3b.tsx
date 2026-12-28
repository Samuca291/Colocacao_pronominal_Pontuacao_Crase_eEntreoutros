import type { GrupoT } from "./nucleo";
import { FigLugares, FigToponimos, FigSentidos } from "./figuras2";
import { FigFalta, FigOpcional } from "./figuras4";

/* ================================================================== */
export const grupoProibida: GrupoT = {
  id: "crase-proibida",
  titulo: "Crase proibida: falta uma das peças",
  curto: "Crase proibida",
  intro:
    "Em todos estes casos a explicação é a mesma: a palavra seguinte não aceita artigo feminino, ou a preposição já é outra. Por isso não preciso decorar uma lista para cada caso. Pergunto qual peça está faltando.",
  figura: <FigFalta />,
  casos: [
    {
      id: "antes-masculino",
      titulo: "Antes de palavra masculina",
      oque: "Masculino não tem artigo “a”. Falta a peça amarela, e sobra só a preposição.",
      regra: [
        "**Duas exceções já vistas:** “à moda de” subentendida (“gol à Pelé”) e “àquele” (“àquele lugar”).",
      ],
      ex: [
        {
          f: [
            ["no", "Os catadores andam [à|e|“pé” é masculino] pé."],
            ["ok", "Os catadores andam [a|r|preposição] [pé|n|masculino]."],
          ],
          fonte: "Distrator da VUNESP, TJ-SP, Escrevente, 2011 (reduzido)",
          p: [["pé", "“O pé”. Locução com núcleo masculino não leva acento."]],
        },
        {
          f: [
            ["no", "O sentido está relacionado [à|e|“seu” é masculino] seu real significado."],
            ["ok", "O sentido está [relacionado|a|pede “a”|1] [a|r|preposição] seu real [significado|n|masculino]."],
          ],
          fonte: "Distrator da VUNESP, TJ-SP, Oficial de Justiça, 2023 (reduzido)",
          p: [
            ["seu real significado", "O núcleo é “significado”. A palavra que decide pode não estar encostada no “a”."],
          ],
          m: "“relacionado **ao** seu real significado” também vale. Com artigo, a forma masculina é “ao”.",
        },
        {
          f: [
            ["no", "O cronista faz alusão [à|e|nome masculino] Fernando Pessoa."],
            ["ok", "O cronista faz [alusão|a|pede “a”|1] [a|r|preposição] Fernando Pessoa."],
          ],
          fonte: "Distrator da VUNESP",
          p: [
            ["alusão", "Fazer alusão **a** alguém. Há preposição e falta o artigo."],
          ],
          m: "“escreve à Fernando Pessoa”, no sentido de estilo, teria crase.",
        },
        {
          f: "O pagamento será [a|r|preposição] [prazo|n|masculino], e a entrega, [a|r|preposição] [bordo|n|masculino] do navio.",
          p: [
            ["a prazo", "Núcleo masculino."],
            ["a bordo", "Idem."],
          ],
        },
        {
          f: "Preencha a ficha [a|r|preposição] [lápis|n|masculino] e assine [à|c|núcleo feminino] mão.",
          p: [
            ["a lápis", "“O lápis”."],
            ["à mão", "“A mão”. Locução feminina, com acento."],
          ],
          mt: "Perceba:",
          m: "as duas dizem como se escreve. O gênero do núcleo separa uma da outra.",
        },
      ],
    },
    {
      id: "antes-verbo",
      titulo: "Antes de verbo",
      oque: "Verbo no infinitivo não aceita artigo feminino. O “a” que vem antes dele é só preposição.",
      ex: [
        {
          f: "Ele se [referia|v|pede “a”|1] [a|r|preposição] [fazer|v|infinitivo] maluquices.",
          p: [
            ["referia", "Pede a preposição “a”. É a isca."],
            ["fazer", "É verbo. Sem artigo, sem crase."],
          ],
          m: "“Ele se referia **às** maluquices” tem crase. Entrou um substantivo feminino.",
        },
        {
          f: [
            ["no", "Martha começou [à|e|antes de verbo] higienizar as frutas."],
            ["ok", "Martha [começou|v|pede “a”|1] [a|r|preposição] [higienizar|v|infinitivo] as frutas."],
          ],
          fonte: "Distrator da VUNESP, Sorocaba, 2020 (reduzido)",
          p: [["começou a", "“Começar a” + infinitivo forma locução verbal."]],
        },
        {
          f: [
            ["no", "A prefeitura tem muito [à|e|antes de verbo] fazer."],
            ["ok", "A prefeitura tem muito [a|r|preposição] [fazer|v|infinitivo]."],
          ],
          fonte: "Distrator da VUNESP, TJ-SP, Escrevente, 2011 (reduzido)",
          p: [["a fazer", "Equivale a “para fazer”, “por fazer”."]],
        },
        {
          f: [
            ["no", "Vendemos [à partir|e|“partir” é verbo] de R$ 10."],
            ["ok", "Vendemos [a|r|preposição] [partir|v|infinitivo] de R$ 10."],
          ],
          p: [["a partir de", "“Partir” é verbo, embora a expressão funcione como locução prepositiva."]],
        },
        {
          f: "O medo [leva|v|pede “a”|1] [a|r|preposição] [agir|v|infinitivo] sem pensar.",
          fonte: "Lacuna da VUNESP, TJ-SP, Escrevente, 2021 (adaptado)",
          p: [
            ["agir", "Verbo."],
          ],
          m: "“O medo leva **à** ação impensada” tem crase. “Ação” é o substantivo da mesma família.",
        },
        {
          f: [
            ["no", "A gravidez não levará o namoro [à|e|“se converter” é verbo] se converter em união estável."],
            ["ok", "A gravidez não levará o namoro [a|r|preposição] [se|p|pronome] [converter|v|infinitivo] em união estável."],
          ],
          fonte: "Distrator da VUNESP, TJM-SP, 2023",
          p: [["se converter", "Um pronome entrou entre o “a” e o verbo. A proibição continua."]],
        },
      ],
    },
    {
      id: "antes-uma",
      titulo: "Antes do artigo indefinido “uma”",
      oque:
        "“Uma” já é artigo. Um substantivo não recebe dois artigos, então o “a” anterior só pode ser preposição.",
      ex: [
        {
          f: "[Refiro-me|v|pede “a”|1] [a|r|preposição] [uma|n|artigo indefinido] bela garota.",
          p: [
            ["uma", "Ocupa o lugar do artigo. Não sobra espaço para “a” definido."],
          ],
          m: "“Refiro-me **à** bela garota” define qual garota, e a crase volta.",
        },
        {
          f: [
            ["no", "Chegou-se [à|e|antes de “uma”] uma melhora mais longa."],
            ["ok", "[Chegou-se|v|pede “a”|1] [a|r|preposição] [uma|n|indefinido] melhora mais longa."],
          ],
          fonte: "Distrator da VUNESP, TJ-SP, Escrevente, 2023 (reduzido)",
          p: [["Chegou-se", "Chegar **a**. A preposição existe, o artigo “a” não."]],
        },
        {
          f: [
            ["no", "O contrato pode dar legalidade [à|e|antes de “uma”] uma relação amorosa."],
            ["ok", "O contrato pode [dar|v|pede “a”|1] legalidade [a|r|preposição] [uma|n|indefinido] relação amorosa."],
          ],
          fonte: "Distrator da VUNESP, TJM-SP, 2023",
          p: [["dar", "Dar algo **a** algo."]],
        },
        {
          f: [
            ["no", "Devido [à|e|antes de “uma”] uma dieta balanceada, ela conserva a saúde."],
            ["ok", "[Devido|a|pede “a”|1] [a|r|preposição] [uma|n|indefinido] dieta balanceada, ela conserva a saúde."],
          ],
          fonte: "Distrator da VUNESP, Piracicaba, 2023 (adaptado)",
          p: [
            ["Devido", "“Devido a”. Diante de feminino definido, há crase: “devido **à** dieta”."],
          ],
        },
        {
          f: [
            ["ok", "Olhava-os [a|r|preposição] [uma|n|indefinido] distância de 10 metros."],
            ["ok", "Olhava-os [à|c|a + a] distância de 10 metros."],
          ],
          p: [
            ["a uma distância", "O “uma” bloqueia."],
            ["à distância", "Sem “uma” e com a medida definida, a crase aparece."],
          ],
        },
        {
          f: "A sessão termina [à|c|hora marcada] [uma|n|numeral] da tarde.",
          p: [
            ["uma", "Aqui é numeral: 13h. Não é artigo indefinido."],
          ],
          mt: "Perceba:",
          m: "a mesma palavra aparece e a conclusão falha. Troco por “duas”: se virar “**às** duas”, há crase.",
        },
      ],
    },
    {
      id: "antes-pessoal",
      titulo: "Antes de pronome pessoal",
      oque: "“Mim, ti, ele, ela, nós, vós, eles, elas, si” não aceitam artigo. O “a” é só preposição.",
      ex: [
        {
          f: "[Referi-me|v|pede “a”|1] [a|r|preposição] [ela|n|pessoal].",
          p: [["ela", "Não existe “a ela” com artigo, como em “a ela chegou”. Falta a segunda peça."]],
          m: "“Referi-me **à** diretora” tem crase. Substantivo aceita artigo, pronome não.",
        },
        {
          f: [
            ["no", "É preciso lembrar que coube [à|e|antes de “ela”] ela a deterioração dos empregos."],
            ["ok", "É preciso lembrar que [coube|v|pede “a”|1] [a|r|preposição] [ela|n|pessoal] a deterioração dos empregos."],
          ],
          fonte: "Distrator da VUNESP, TJ-SP, Escrevente, 2023 (reduzido)",
          p: [["coube", "Caber **a** alguém."]],
        },
        {
          f: "O barranco [dirigia|v|pede “a”|1] [a|r|preposição] [ela|n|pessoal] um sorriso irresistível.",
          fonte: "Lacuna da VUNESP, TJ-SP, Escrevente, 2024",
          p: [["a ela", "Objeto indireto. Equivale a “dirigia-lhe”."]],
        },
        {
          f: [
            ["no", "Tem chegado [à|e|antes de “mim”] mim todo tipo de frase."],
            ["ok", "Tem [chegado|v|pede “a”|1] [a|r|preposição] [mim|n|pessoal] todo tipo de frase."],
          ],
          fonte: "Distrator da VUNESP, 2019 (adaptado)",
          p: [["mim", "Tônico. Sem artigo."]],
        },
        {
          f: "Prefiro a minha casa [à|c|a + a] [casa|u] dela.",
          p: [
            ["à", "Não está antes de “ela”, e sim de “casa”, que ficou escondida: “à casa dela”."],
            ["dela", "É “de + ela”. Aqui “ela” não é a palavra que segue o “a”."],
          ],
          mt: "Perceba:",
          m: "por mais que “ela” apareça logo depois, preciso ver se há um substantivo subentendido.",
        },
      ],
    },
    {
      id: "antes-indefinido",
      titulo: "Antes de pronome indefinido",
      oque:
        "“Toda, todas, qualquer, cada, nenhuma, alguma, muitas, certa” não aceitam artigo antes. Algumas palavras parecidas aceitam, como “outra, demais, várias, poucas”.",
      corrige: [
        [
          "“Todas” já leva consigo o artigo “as”, por isso não há crase",
          "o artigo vem depois de “todas” (“todas **as** informações”), nunca antes",
          "Antes de “todas” só cabe a preposição. É a posição do artigo que explica, não uma ideia de artigo embutido.",
        ],
        [
          "Quem acessa, acessa “a”",
          "quem tem acesso, tem acesso “a”",
          "O verbo “acessar” é transitivo direto: “acessar as informações”. Quem pede preposição é o substantivo “acesso”.",
        ],
      ],
      ex: [
        {
          f: "O [acesso|a|pede “a”|1] [a|r|preposição] [todas|n|indefinido] as informações é fundamental.",
          p: [
            ["acesso", "Acesso **a** algo."],
            ["todas", "Pronome indefinido. O artigo “as” está depois dele."],
          ],
          m: "“O acesso **às** informações” tem crase. Tirei “todas” e o artigo encostou na preposição.",
        },
        {
          f: "A rota não [equivale|v|pede “a”|1] [a|r|preposição] [nenhuma|n|indefinido] daquelas percorridas em outros países.",
          p: [
            ["nenhuma", "Não se diz “a nenhuma chegou”. Falta artigo."],
          ],
        },
        {
          f: [
            ["no", "O desemprego atinge [à|e|sobra] todos os segmentos."],
            ["ok", "O desemprego [atinge|v|sem preposição] [todos|n|indefinido] os segmentos."],
          ],
          fonte: "Distrator da VUNESP, TJ-SP, Escrevente, 2023 (reduzido)",
          p: [
            ["atinge", "Atingir algo. Nem preposição havia."],
            ["todos", "Indefinido e masculino. Três motivos para eliminar a mesma alternativa."],
          ],
        },
        {
          f: "Esperava que [a|r|preposição] [qualquer|n|indefinido] hora o coração lhe perfurasse o peito.",
          fonte: "Lacuna da VUNESP, TJ-SP, Escrevente, 2024 (adaptado)",
          p: [["a qualquer hora", "A palavra “hora” engana, porque lembra “às horas”. Quem segue o “a” é “qualquer”."]],
        },
        {
          f: [
            ["no", "Os caminhos deram origem [à|e|“a” singular + plural] muitas organizações."],
            ["ok", "Os caminhos deram [origem|a|pede “a”|1] [a|r|preposição] [muitas|n|indefinido] organizações."],
          ],
          fonte: "Distrator da VUNESP, TJ-SP, Oficial de Justiça, 2023 (reduzido)",
          p: [["muitas", "Indefinido, e no plural. Um “à” singular jamais combinaria com ele."]],
        },
        {
          f: "Entregou os convites [à|c|a + a] outra moça e [às|c|a + as] demais colegas.",
          p: [
            ["outra", "Aceita artigo: “**a** outra moça chegou”."],
            ["demais", "Também: “**as** demais colegas vieram”."],
          ],
          mt: "Perceba:",
          m: "o teste é simples. Ponho a expressão como sujeito. Se couber artigo antes, a crase é possível.",
        },
      ],
    },
    {
      id: "antes-tratamento",
      titulo: "Antes de pronome de tratamento",
      oque:
        "“Você, Vossa Senhoria, Vossa Excelência” não aceitam artigo. “Senhora, senhorita” aceitam, e por isso podem ter crase.",
      ex: [
        {
          f: "[Dirigi-me|v|pede “a”|1] [a|r|preposição] [você|n|tratamento].",
          p: [["você", "Não se diz “a você chegou”. Sem artigo."]],
        },
        {
          f: "[Dirigi-me|v|pede “a”|1] [à|c|a + a] [senhora|n|aceita artigo].",
          p: [["senhora", "“**A** senhora chegou”. Aceita artigo, então há fusão."]],
          mt: "Perceba:",
          m: "mesma regência, mesma função, dois pronomes de tratamento. O que muda é aceitar ou não o artigo.",
        },
        {
          f: [
            ["no", "A notícia chegou [à|e|antes de “Vossa”] Vossa Excelência pelo jornal."],
            ["ok", "A notícia [chegou|v|pede “a”|1] [a|r|preposição] [Vossa Excelência|n|tratamento] pelo jornal."],
          ],
          fonte: "Distrator da VUNESP, TJ-SP, Escrevente, 2011 (reduzido)",
          p: [["Vossa Excelência", "Parece possessivo feminino, mas é uma forma fixa sem artigo."]],
        },
        {
          f: "[Esclareço|v|pede “a”|1] [a|r|preposição] [Vossa Senhoria|n|tratamento] que o prazo venceu.",
          fonte: "Lacuna da VUNESP, 2018 (adaptado)",
          p: [["Esclareço", "Esclarecer algo **a** alguém."]],
        },
        {
          f: "Entregue a carta [à|c|a + a] [senhorita|n|aceita artigo] da recepção.",
          p: [["senhorita", "“**A** senhorita da recepção”. Mesmo grupo de “senhora”."]],
          m: "com “dona” seguido de nome (“a/à dona Margarida”), Bechara registra as duas formas.",
        },
      ],
    },
    {
      id: "antes-demonstrativo",
      titulo: "Antes de esta, essa, isto, isso",
      oque:
        "Os demonstrativos que não começam por “a” não têm com que fundir a preposição e também recusam artigo. “Mesma” e “própria” aceitam.",
      ex: [
        {
          f: [
            ["no", "É necessário que as lojas se adaptem [à|e|antes de “esse”] esse novo grupo."],
            ["ok", "É necessário que as lojas se [adaptem|v|pede “a”|1] [a|r|preposição] [esse|n|demonstrativo] novo grupo."],
          ],
          fonte: "Distrator da VUNESP, 2015 (reduzido)",
          p: [["esse", "Começa por “e” e não aceita artigo."]],
        },
        {
          f: "[Dedicou-se|v|pede “a”|1] [a|r|preposição] [essa|n|demonstrativo] causa a vida toda.",
          p: [["essa", "Feminino, mas sem artigo antes."]],
          m: "“Dedicou-se **àquela** causa” tem crase, pois “aquela” começa por “a”.",
        },
        {
          f: "Não dê importância [a|r|preposição] [isso|n|demonstrativo].",
          p: [["isso", "Neutro. Compare com “**àquilo**”, que tem acento."]],
        },
        {
          f: "Chegamos [à|c|a + a] [mesma|n|aceita artigo] conclusão.",
          p: [["mesma", "“**A** mesma conclusão”. Aceita artigo."]],
        },
        {
          f: "Ela se referia [à|c|a + a] [própria|n|aceita artigo] história.",
          p: [["própria", "“**A** própria história”. Aceita artigo."]],
        },
      ],
    },
    {
      id: "relativos-crase",
      titulo: "Diante dos relativos: à qual sim; a que, a quem, a cuja não",
      curto: "Diante dos relativos",
      oque:
        "“A qual, as quais” trazem um “a” próprio e podem ter crase. “Que, quem, cujo, cuja” não trazem, e o “a” antes deles é só preposição.",
      passos: [
        "**Acho o verbo da oração do relativo.** É ele quem pede ou não a preposição.",
        "**Pergunto se ele pede “a”.** Se pedir, “à qual, às quais, a que, a quem, a cuja”. Se não pedir, “a qual, as quais, que”.",
      ],
      corrige: [
        [
          "Só haverá crase se o termo consequente exigir crase",
          "só haverá crase se o verbo ou nome da oração do relativo exigir a preposição “a”",
          "Nenhum termo exige crase. O que ele exige é preposição. A crase é a consequência.",
        ],
      ],
      ex: [
        {
          f: "A questão [à qual|c|a + a qual|1] me [refiro|v|pede “a”] é relevante.",
          p: [
            ["refiro", "Referir-se **a** algo."],
            ["à qual", "Preposição + “a qual”. No masculino: “o assunto **ao qual** me refiro”."],
          ],
        },
        {
          f: "As pessoas [as quais|t|só o relativo] [amamos|v|sem preposição] merecem respeito.",
          p: [
            ["amamos", "Amar alguém. Sem preposição."],
            ["as quais", "No masculino: “os amigos **os quais** amamos”. Não deu “aos”."],
          ],
          m: "“As pessoas **às quais** devemos respeito” tem crase: dever respeito **a** alguém.",
        },
        {
          f: "A universidade [à qual|c|a + a qual|1] Hawking [dedicou|v|pede “a”] boa parte de suas contribuições ficou famosa.",
          fonte: "Lacuna da VUNESP, TJ-SP, Escrevente, 2025 (adaptado)",
          p: [
            ["dedicou", "Dedicar algo **a** algo. “Boa parte de suas contribuições” é o objeto direto."],
          ],
          m: "“A universidade **onde** Hawking trabalhou” indica lugar e dispensa a discussão.",
        },
        {
          f: "A peça [a que|r|preposição + que|1] [assistimos|v|pede “a”] durou duas horas.",
          p: [
            ["a que", "“Que” não tem “a” próprio. Fica só a preposição, sem acento."],
          ],
          m: "“A peça **à qual** assistimos” tem crase. O verbo é o mesmo, o relativo é que trouxe a segunda peça.",
        },
        {
          f: "É a autora [a cuja|r|preposição + cuja|1] obra me [referi|v|pede “a”].",
          p: [
            ["a cuja", "“Cuja” não aceita artigo, nem antes nem depois. “Cuja a obra” é erro."],
          ],
        },
        {
          f: "O cronista era o único [a quem|r|preposição + quem|1] ele não [escreveu|v|pede “a”].",
          fonte: "Adaptado de distrator da VUNESP, que trazia “à quem”",
          p: [
            ["a quem", "Escrever **a** alguém. “Quem” não aceita artigo."],
          ],
        },
        {
          f: "Esta blusa é [igual|a|pede “a”|1] [à|c|a + a (= aquela)] que comprei ontem.",
          p: [
            ["à que", "Aqui o “a” não é preposição do “que”. É “aquela”: “igual **àquela** que comprei”."],
            ["igual", "Igual **a** algo. Preposição + demonstrativo “a”."],
          ],
          mt: "Perceba:",
          m: "“a que” e “à que” existem. No primeiro, “que” é tudo o que vem depois da preposição. No segundo, há um substantivo escondido (“à blusa que comprei”).",
        },
      ],
    },
    {
      id: "palavras-repetidas",
      titulo: "Entre palavras repetidas",
      oque: "“Cara a cara, frente a frente, dia a dia, gota a gota” são expressões fixas sem artigo. Só preposição.",
      corrige: [
        [
          "“Isso depende de caso a caso”",
          "“Isso se analisa caso a caso”",
          "“Caso” é masculino e já não aceitaria crase, então não provava a regra. Troquei por exemplos femininos.",
        ],
      ],
      ex: [
        {
          f: "Os fatos nos põem [frente|n|repetida] [a|r|preposição] [frente|n|repetida] com o exaurimento do planeta.",
          fonte: "Lacuna da VUNESP, TJ-SP, Escrevente, 2024",
          p: [["frente a frente", "“Frente” é feminino, mas a expressão não tem artigo de nenhum lado."]],
        },
        {
          f: "O remédio pinga [gota|n|repetida] [a|r|preposição] [gota|n|repetida].",
          p: [["gota a gota", "Modo: pouco a pouco."]],
        },
        {
          f: [
            ["no", "De ano [à|e|repetida e masculina] ano, calcula-se a taxa de desocupação."],
            ["ok", "De [ano|n|repetida] [a|r|preposição] [ano|n|repetida], calcula-se a taxa de desocupação."],
          ],
          fonte: "Distrator da VUNESP, TJ-SP, Escrevente, 2023 (reduzido)",
          p: [["ano a ano", "Repetida e, ainda por cima, masculina."]],
        },
        {
          f: [
            ["no", "De parte [à|e|repetida] parte, o texto precisa ser coeso."],
            ["ok", "De [parte|n|repetida] [a|r|preposição] [parte|n|repetida], o texto precisa ser coeso."],
          ],
          fonte: "Distrator da VUNESP, IPSM, 2018 (reduzido)",
          p: [["parte a parte", "Feminina. Se eu olhasse só o gênero, erraria."]],
        },
        {
          f: "Os rivais ficaram [cara|n|repetida] [a|r|preposição] [cara|n|repetida].",
          p: [["cara a cara", "Expressão adverbial fixa."]],
        },
        {
          f: "O deputado [declarou|v|pede “a”|2] [guerra|o|direto] [à|c|a + a] guerra.",
          p: [
            ["à guerra", "A palavra se repete, mas não forma expressão fixa. Declarar algo **a** algo."],
            ["guerra", "A primeira é objeto direto. A segunda é o alvo, com artigo."],
          ],
          mt: "Perceba:",
          m: "repetição é só pista. Se cada palavra tem sua função na frase, volta a regra comum. O mesmo vale para “dar mais vida **à** vida”.",
        },
      ],
    },
    {
      id: "singular-plural",
      titulo: "“A” no singular antes de palavra no plural",
      curto: "“A” singular + plural",
      oque:
        "Se o “a” está no singular e o substantivo está no plural, esse “a” não pode ser artigo. É só preposição. As saídas são “a” sem acento ou “às” com “s”.",
      ex: [
        {
          f: [
            ["no", "Os motoristas estarão sujeitos [à|e|singular + plural] punições mais severas."],
            ["ok", "Os motoristas estarão [sujeitos|a|pede “a”|1] [a|r|preposição] punições mais severas."],
            ["ok", "Os motoristas estarão [sujeitos|a|pede “a”|1] [às|c|a + as] punições mais severas."],
          ],
          fonte: "Distrator da VUNESP, PC-SP, 2013 (adaptado)",
          p: [
            ["a punições", "Punições em geral."],
            ["às punições", "As punições previstas, já conhecidas."],
          ],
        },
        {
          f: [
            ["no", "O lixo é destinado [à|e|plural e masculino] aterros sanitários."],
            ["ok", "O lixo é [destinado|a|pede “a”|1] [a|r|preposição] aterros sanitários."],
          ],
          fonte: "Distrator da VUNESP, TJ-SP, Escrevente, 2011 (reduzido)",
          p: [["aterros", "Plural e masculino. “Aos aterros” também serviria."]],
        },
        {
          f: [
            ["no", "No que tange [à|e|singular + plural] pesquisas do IBGE, a situação preocupa."],
            ["ok", "No que [tange|v|pede “a”|1] [às|c|a + as] pesquisas do IBGE, a situação preocupa."],
          ],
          fonte: "Distrator da VUNESP (adaptado)",
          p: [["às pesquisas do IBGE", "São pesquisas definidas (“do IBGE”). O melhor conserto é “às”."]],
        },
        {
          f: [
            ["no", "O cronista tinha horror [à|e|singular + plural] explicações sentimentais."],
            ["ok", "O cronista tinha [horror|a|pede “a”|1] [a|r|preposição] explicações sentimentais."],
          ],
          fonte: "Distrator da VUNESP (reduzido)",
          p: [["horror", "Horror **a** algo. Substantivo que pede preposição."]],
        },
        {
          f: [
            ["no", "Não se associa ousadia [à|e|singular + plural] pessoas tímidas."],
            ["ok", "Não se [associa|v|pede “a”|1] ousadia [a|r|preposição] pessoas tímidas."],
          ],
          fonte: "Distrator da VUNESP (reduzido)",
          p: [["associa", "Associar uma coisa **a** outra."]],
        },
      ],
      duvida: [
        "Como não errar em uma leitura rápida?",
        "Antes de pensar em regência, comparo o “à” com a palavra seguinte. Se um está no singular e a outra no plural, a alternativa está eliminada. A única saída é a expressão “à moda de” escondida, como em “cabelo à Beatles”, que não aparece em frase comum de prova.",
      ],
    },
    {
      id: "depois-preposicao",
      titulo: "Depois de outra preposição",
      oque:
        "“Para, com, sobre, contra, desde, entre, perante, após, ante, mediante” já ocupam o lugar da preposição. O “a” que sobra é só artigo.",
      ex: [
        {
          f: "Falou [sobre|r|preposição] [as|t|artigo] coisas que viu.",
          p: [["as", "Artigo. A peça azul é “sobre”, que não se funde com nada."]],
        },
        {
          f: [
            ["no", "É a qualificação para [à|e|já havia “para”] construção do conhecimento."],
            ["ok", "É a qualificação [para|r|preposição] [a|t|artigo] construção do conhecimento."],
          ],
          fonte: "Distrator da VUNESP, TJ-SP, Oficial de Justiça, 2023 (reduzido)",
          p: [["para", "Já é preposição. Não cabe outra."]],
        },
        {
          f: "Depôs [perante|r|preposição] [a|t|artigo] juíza.",
          p: [["perante", "“Perante a”, sem mais nada. “Perante à” e “perante a uma” são erros de prova."]],
        },
        {
          f: [
            ["ok", "Volto [após|r|preposição] [a|t|artigo] aula."],
            ["no", "Volto após [à|e|já havia “após”] aula."],
          ],
          p: [["após", "Mesmo grupo de “sobre” e “para”. Não confundir com “até”."]],
        },
        {
          f: "Encostou a bicicleta [contra|r|preposição] [a|t|artigo] parede.",
          p: [["contra", "Preposição simples."]],
        },
        {
          f: [
            ["fac", "Foi [até|r|preposição] [a|t|artigo] praia."],
            ["fac", "Foi [até|r|preposição] [à|c|a + a] praia."],
          ],
          p: [["até", "É a exceção da lista. Existem “até” e “até a”. Na segunda, a crase aparece."]],
        },
      ],
    },
    {
      id: "numeros",
      titulo: "Antes de números: cardinal quase nunca, ordinal pode",
      curto: "Antes de números",
      oque:
        "O cardinal (“dois, 7%, 200”) normalmente vem sem artigo, e não há crase. O ordinal feminino (“primeira, 5ª”) aceita artigo, e a crase é possível.",
      corrige: [
        [
          "Antes de números ordinais e cardinais não haverá crase",
          "antes de ordinal feminino pode haver crase; antes de cardinal, só se houver artigo",
          "“Chegou à segunda fase” está certo. A regra juntava dois casos que se comportam de modo diferente.",
        ],
        [
          "“Foi a 7% do que no anterior”",
          "“A taxa foi a 7%, contra 5% no ano anterior”",
          "A frase original estava incompleta.",
        ],
      ],
      ex: [
        {
          f: [
            ["no", "Em 2022, a taxa foi [à|e|antes de cardinal] 7,9% no quarto trimestre."],
            ["ok", "Em 2022, a taxa [foi|v|pede “a”|1] [a|r|preposição] 7,9% no quarto trimestre."],
          ],
          fonte: "Distrator da VUNESP, TJ-SP, Escrevente, 2023 (reduzido)",
          p: [["7,9%", "Porcentagem sem artigo."]],
        },
        {
          f: "Ele [chegou|v|pede “a”|1] [à|c|a + a] [segunda|n|ordinal] fase do concurso.",
          p: [["segunda", "“**A** segunda fase”. Ordinal feminino com artigo."]],
          m: "“Ele chegou **ao** segundo lugar” confirma pelo masculino.",
        },
        {
          f: [
            ["ok", "[Refiro-me|v|pede “a”|1] [a|r|preposição] duas alunas da turma."],
            ["ok", "[Refiro-me|v|pede “a”|1] [às|c|a + as] duas alunas que faltaram."],
          ],
          p: [
            ["a duas alunas", "Duas quaisquer. Sem artigo."],
            ["às duas alunas", "Aquelas duas, definidas pela oração “que faltaram”."],
          ],
          mt: "Perceba:",
          m: "o cardinal não proíbe a crase por si. O que decide é haver ou não artigo.",
        },
        {
          f: "O fórum fica [a|r|preposição] 200 metros da estação.",
          p: [["a 200 metros", "Distância medida, com numeral cardinal. Sem artigo."]],
        },
        {
          f: "O conteúdo vai da 1ª [à|c|a + a] 5ª série.",
          p: [
            ["da 1ª", "“De + a”. Tem artigo."],
            ["à 5ª", "“A + a”. Paralelismo com ordinal."],
          ],
        },
      ],
    },
  ],
};

/* ================================================================== */
export const grupoEspeciais: GrupoT = {
  id: "crase-especiais",
  titulo: "Casos especiais: a crase depende do sentido da palavra",
  curto: "Casos especiais",
  figura: <FigLugares />,
  casos: [
    {
      id: "casa",
      titulo: "Casa",
      oque:
        "“Casa” no sentido do próprio lar, sem nada que a especifique, não tem artigo. Com especificação, passa a ter.",
      regra: [
        "**Teste:** troque por “venho”. “Venho **de** casa”: sem artigo, sem crase. “Venho **da** casa dos meus pais”: com artigo, crase.",
        "Bechara admite oscilação quando há especificação. A forma com crase é a que os gabaritos esperam.",
      ],
      ex: [
        {
          f: "[Voltaram|v|pede “a”|1] [a|r|preposição] casa depois de anos.",
          p: [
            ["casa", "O lar deles. “Vieram **de** casa”."],
            ["depois de anos", "Indica tempo e se liga ao verbo. Não especifica a casa."],
          ],
        },
        {
          f: "[Voltaram|v|pede “a”|1] [à|c|a + a] casa [dos pais|n|especifica].",
          p: [
            ["dos pais", "Diz de quem é a casa. “Vieram **da** casa dos pais”."],
          ],
          mt: "Perceba:",
          m: "nos dois exemplos há algo depois de “casa”. Só conta o que se liga ao substantivo, não o que se liga ao verbo.",
        },
        {
          f: "[Chegou|v|pede “a”|1] [a|r|preposição] casa cansado.",
          p: [["cansado", "É característica de quem chegou, não da casa."]],
        },
        {
          f: "Ele [foi|v|pede “a”|1] [à|c|a + a] casa nova para medir a sala.",
          p: [["nova", "Adjetivo que especifica a casa."]],
        },
        {
          f: "O ministro se [dirigiu|v|pede “a”|1] [à|c|a + a] Casa Civil.",
          p: [["Casa Civil", "Nome de um órgão. Tem artigo: “**a** Casa Civil informou”."]],
        },
      ],
    },
    {
      id: "terra",
      titulo: "Terra",
      oque:
        "“Terra” como chão firme, em oposição a mar ou ar, não tem artigo. Como lugar de origem, solo ou planeta, tem.",
      ex: [
        {
          f: "Os marinheiros [voltaram|v|pede “a”|1] [a|r|preposição] terra.",
          p: [["terra", "O contrário de “a bordo”. “Vieram **de** terra firme”."]],
        },
        {
          f: "[Voltou|v|pede “a”|1] [à|c|a + a] terra [natal|n|especifica] no fim da vida.",
          p: [
            ["natal", "Especifica qual terra."],
            ["no fim da vida", "Tempo. Não interfere."],
          ],
        },
        {
          f: "A sonda [regressou|v|pede “a”|1] [à|c|a + a] Terra depois da missão.",
          p: [["Terra", "O planeta, com maiúscula. “**A** Terra gira”."]],
        },
        {
          f: "O agricultor tem [amor|a|pede “a”|1] [à|c|a + a] terra.",
          p: [["terra", "O solo que se cultiva. “**A** terra é fértil”."]],
        },
        {
          f: "[Chegaram|v|pede “a”|1] [à|c|a + a] terra [dos avós|n|especifica].",
          p: [["dos avós", "Especifica a terra. “Vieram **da** terra dos avós”."]],
          m: "“O barco chegou **a** terra”. Sem especificação e em oposição ao mar, sem crase.",
        },
      ],
    },
    {
      id: "distancia",
      titulo: "Distância",
      oque:
        "Com a medida definida, há crase: “à distância de 10 metros”. Sem medida, as gramáticas divergem.",
      regra: [
        "**A divergência:** Cegalla prefere “a distância” sem acento quando não há medida. Celso Cunha e Bechara aceitam “à distância”, por ser locução feminina.",
        "**Na prova:** não encontrei gabarito da VUNESP que decida entre “ensino a distância” e “ensino à distância”. Trato a forma sem acento como a tradicional e procuro primeiro um erro que ninguém discuta nas outras alternativas.",
      ],
      ex: [
        {
          f: "Ficou [à|c|a + a] distância [de cem metros|n|medida].",
          p: [["de cem metros", "Define a distância. Caso sem divergência."]],
        },
        {
          f: "Olhava-os [a|r|preposição] [uma|n|indefinido] distância de 10 metros.",
          p: [["uma", "Há medida, mas o artigo indefinido bloqueia a crase."]],
        },
        {
          f: "Educação [a|r|forma tradicional] distância é uma tendência.",
          p: [["a distância", "Sem medida. É a grafia usada em nomes oficiais de cursos no Brasil."]],
        },
        {
          f: "[A|t|artigo] distância entre as cidades é grande.",
          p: [["A distância", "É o sujeito. Só artigo, sem preposição nenhuma."]],
          m: "“Refiro-me **à** distância entre as cidades” tem crase, por causa do verbo.",
        },
        {
          f: "Mantenha-se [a|r|preposição] pequena distância do muro.",
          p: [["a pequena distância", "Expressão sem artigo. No masculino, “a pequeno intervalo”."]],
        },
      ],
    },
    {
      id: "toponimos",
      titulo: "Nomes de lugar: “volto da” ou “volto de”?",
      curto: "Nomes de lugar",
      oque:
        "Alguns nomes de lugar têm artigo (“a Bahia”), outros não (“Brasília”). O verso popular resolve: “Vou a, volto da, crase há. Vou a, volto de, crase para quê?”.",
      figura: <FigToponimos />,
      corrige: [
        [
          "Nosso verbo é intransitivo e não tem especificador",
          "“retornar” pede a preposição “a”; “Belo Horizonte” é que não aceita artigo",
          "A preposição existe. O que falta é a segunda peça.",
        ],
      ],
      ex: [
        {
          f: "[Voltou|v|pede “a”|1] [à|c|a + a] Bahia depois de anos.",
          p: [["Bahia", "“Volto **da** Bahia”. Tem artigo, há crase."]],
        },
        {
          f: "[Retornou|v|pede “a”|1] [a|r|preposição] Belo Horizonte no fim do dia.",
          p: [
            ["Belo Horizonte", "“Volto **de** Belo Horizonte”. Sem artigo."],
            ["no fim do dia", "Tempo. Não especifica a cidade."],
          ],
        },
        {
          f: "[Voltou|v|pede “a”|1] [à|c|a + a] Brasília [das discussões|n|especifica].",
          p: [
            ["das discussões", "Especifica qual Brasília. O nome ganha artigo: “**a** Brasília das discussões”."],
          ],
          m: "“Voltou **a** Brasília” sem o especificador perde o acento.",
        },
        {
          f: "[Amava|v|sem preposição] [a|t|artigo] Paris [das luzes|n|especifica].",
          p: [
            ["das luzes", "Há especificador e há artigo."],
            ["Amava", "Amar algo. Falta a preposição, e por isso não há crase."],
          ],
          mt: "Perceba:",
          m: "o verso popular só funciona com verbo que pede “a”. Aqui a segunda peça existe e a primeira não.",
        },
        {
          f: "[Fui|v|pede “a”|1] [à|c|a + a] Itália e [a|r|preposição] Portugal.",
          p: [
            ["Itália", "“Volto **da** Itália”."],
            ["Portugal", "“Volto **de** Portugal”. Masculino e sem artigo."],
          ],
        },
        {
          f: "[Vou|v|pede “a”|1] [a|r|preposição] São Paulo, mas ele [vai|v|pede “a”|3] [à|c|a + a] São Paulo [dos bandeirantes|n|especifica].",
          p: [
            ["São Paulo", "“Volto **de** São Paulo”. Sem artigo."],
            ["dos bandeirantes", "Com especificação, “volto **da** São Paulo dos bandeirantes”."],
          ],
        },
      ],
    },
    {
      id: "a-de-a-que",
      titulo: "“À de”, “à que”: quando “a” quer dizer “aquela”",
      curto: "À de, à que",
      oque:
        "Antes de “de” ou “que”, o “a” pode ser demonstrativo, com um substantivo feminino escondido. Se o termo anterior pedir preposição, há crase.",
      ex: [
        {
          f: "[Conhecia|v|sem preposição] [a|t|= aquela] que estava de branco.",
          p: [
            ["a", "= aquela. A segunda peça existe."],
            ["Conhecia", "Conhecer alguém. Não pede preposição, então não há crase."],
          ],
        },
        {
          f: "Fez [alusão|a|pede “a”|1] [à|c|a + a (= aquela)] de roupa verde.",
          p: [
            ["alusão", "Alusão **a** alguém."],
            ["à", "“**Àquela** de roupa verde”."],
          ],
        },
        {
          f: "Sua ideia é [semelhante|a|pede “a”|1] [à|c|a + a] [ideia|u] de outra moça.",
          p: [
            ["semelhante", "Semelhante **a** algo."],
            ["ideia", "Substantivo escondido. Reponho e o artigo aparece."],
          ],
        },
        {
          f: "A relação cultural não é [similar|a|pede “a”|1] [à|c|a + a] [relação|u] estabelecida no comércio.",
          fonte: "Lacuna da VUNESP, TJ-SP, Escrevente, 2024 (adaptado)",
          p: [
            ["à", "Vem antes de “estabelecida”, um particípio. Parece estranho até eu repor “relação”."],
          ],
          mt: "Perceba:",
          m: "o substantivo escondido também pode estar antes de adjetivo ou particípio, e não só antes de “de” e “que”.",
        },
        {
          f: "Não me [refiro|v|pede “a”|1] [à|c|a + a] casa da esquerda, mas [à|c|a + a] [casa|u] da direita.",
          p: [
            ["à da direita", "O verbo continua comandando depois do “mas”."],
          ],
          m: "“Não vi a casa da esquerda, mas **a** da direita” fica sem acento. Ver não pede preposição.",
        },
      ],
    },
    {
      id: "mopss",
      titulo: "Mesma, outra, própria, senhora, senhorita (MOPSS)",
      curto: "MOPSS",
      oque:
        "São cinco palavras que lembram pronomes proibidos, mas aceitam artigo. Por isso admitem crase quando há preposição.",
      ex: [
        {
          f: "Chegaram [à|c|a + a] [mesma|n|M] conclusão.",
          p: [["mesma", "“**A** mesma conclusão”."]],
        },
        {
          f: "Referiu-se ao outro rapaz e [à|c|a + a] [outra|n|O] moça.",
          p: [["outra", "“**A** outra moça”. O verbo comanda os dois complementos."]],
        },
        {
          f: "Ela deve satisfações só [à|c|a + a] [própria|n|P] consciência.",
          p: [["própria", "“**A** própria consciência”."]],
        },
        {
          f: "Entregue o documento [à|c|a + a] [senhora|n|S] do balcão.",
          p: [["senhora", "“**A** senhora do balcão”."]],
        },
        {
          f: "Fiz a pergunta [à|c|a + a] [senhorita|n|S] da portaria.",
          p: [["senhorita", "“**A** senhorita da portaria”."]],
          m: "o atalho não cria crase sozinho. “Encontrei **a** senhorita da portaria” não tem preposição e fica sem acento.",
        },
      ],
    },
  ],
};

/* ================================================================== */
export const grupoFacultativa: GrupoT = {
  id: "crase-facultativa",
  titulo: "Crase facultativa: o artigo é que é opcional",
  curto: "Crase facultativa",
  intro:
    "Nos três casos, a preposição está garantida. O que posso pôr ou tirar é o artigo, sem alterar o sentido. Se a preposição não existir, a liberdade desaparece.",
  figura: <FigOpcional />,
  casos: [
    {
      id: "possessivo",
      titulo: "Antes de possessivo feminino",
      curto: "Antes de possessivo",
      oque:
        "“Minha, tua, sua, nossa” aceitam artigo opcional quando acompanham um substantivo. Por isso “a sua ideia” e “à sua ideia” valem depois de termo que pede “a”.",
      regra: [
        "**Três situações para separar:** singular com substantivo (facultativa), plural (“a suas” ou “às suas”, nunca “à suas”) e substantivo escondido (obrigatória).",
      ],
      corrige: [
        [
          "“Referiu-se a sua ideia” (a ideia dele se referiu a algo)",
          "“Referiu-se a sua ideia” e “Referiu-se à sua ideia” têm o mesmo sentido",
          "O sujeito é quem se referiu, nas duas. Tirar um artigo opcional não troca o sujeito.",
        ],
        [
          "Possessivo no plural: “Referiu-se a sua ideia” é proibido",
          "“Referiu-se a suas ideias” e “Referiu-se às suas ideias” estão certas",
          "O exemplo estava no singular. No plural, errado é “à suas ideias”.",
        ],
      ],
      ex: [
        {
          f: [
            ["fac", "[Referiu-se|v|pede “a”|1] [à|c|com artigo] sua ideia."],
            ["fac", "[Referiu-se|v|pede “a”|1] [a|r|sem artigo] sua ideia."],
          ],
          p: [
            ["sua ideia", "O substantivo está escrito. O artigo é opcional: “sua ideia é boa” ou “a sua ideia é boa”."],
          ],
        },
        {
          f: [
            ["fac", "José Dias [dizia|v|pede “a”|1] [a|r|sem artigo] minha mãe ter conhecido meninos inteligentes."],
            ["fac", "José Dias [dizia|v|pede “a”|1] [à|c|com artigo] minha mãe ter conhecido meninos inteligentes."],
          ],
          fonte: "VUNESP, TJ-SP, Escrevente, 2023: onde o acento poderia ser empregado?",
          p: [
            ["dizia", "Dizer algo **a** alguém. A preposição está garantida."],
            ["minha mãe", "Possessivo com substantivo. O acento é opcional."],
          ],
          m: "outra alternativa era “para **a** minha idade”. Também há possessivo, mas a preposição é “para”, e a crase é impossível.",
        },
        {
          f: [
            ["ok", "[Referiu-se|v|pede “a”|1] [às|c|a + as] suas ideias."],
            ["ok", "[Referiu-se|v|pede “a”|1] [a|r|preposição] suas ideias."],
            ["no", "Referiu-se [à|e|singular + plural] suas ideias."],
          ],
          p: [
            ["às suas", "Com artigo, ele vai para o plural."],
            ["a suas", "Sem artigo, fica só a preposição."],
          ],
        },
        {
          f: "Minha atitude foi [semelhante|a|pede “a”|1] [à|c|a + a] sua [atitude|u].",
          p: [
            ["sua", "O substantivo ficou escondido. O possessivo passa a representar o nome e exige artigo."],
            ["semelhante", "Pede “a”. Com as duas peças, crase obrigatória."],
          ],
          m: "“foi semelhante **ao** seu gesto” e “foi semelhante **ao** seu”. No masculino o artigo também não pode sair no segundo caso.",
        },
        {
          f: [
            ["ok", "[Defendeu|v|sem preposição] [a|t|artigo] sua ideia."],
            ["no", "Defendeu [à|e|falta preposição] sua ideia."],
          ],
          p: [
            ["Defendeu", "Defender algo. Não pede preposição."],
          ],
          mt: "Perceba:",
          m: "“antes de possessivo é facultativo” só vale depois que a preposição foi confirmada. A pista sozinha não autoriza o acento.",
        },
      ],
      duvida: [
        "E o possessivo no plural, com substantivo: é obrigatório ou facultativo?",
        "Bechara trata o artigo como opcional também no plural, e aí “a suas” e “às suas” convivem. Materiais de concurso preferem ensinar só “às suas”. As duas estão bem formadas. A única que nunca está é “à suas”.",
      ],
    },
    {
      id: "nome-feminino",
      titulo: "Antes de nome próprio feminino de pessoa",
      curto: "Antes de nome feminino",
      oque:
        "O artigo antes de nome de pessoa é opcional, e costuma indicar proximidade. Por isso “a Ana” e “à Ana” valem depois de termo que pede “a”.",
      regra: [
        "**Nome completo ou de pessoa célebre** normalmente vem sem artigo, e então não há crase: “referiu-se a Cecília Meireles”. Se eu especificar (“a Cecília Meireles da juventude”), o artigo aparece.",
      ],
      corrige: [
        [
          "Se tiver sobrenome, será proibido",
          "com sobrenome ou nome célebre, em regra não há artigo nem crase; com especificação, há",
          "“Proibido” era forte demais. A especificação faz o artigo voltar.",
        ],
      ],
      ex: [
        {
          f: [
            ["fac", "[Refiro-me|v|pede “a”|1] [a|r|sem artigo] Ana."],
            ["fac", "[Refiro-me|v|pede “a”|1] [à|c|com artigo] Ana."],
          ],
          p: [["Ana", "Só o primeiro nome. Artigo opcional."]],
        },
        {
          f: "[Refiro-me|v|pede “a”|1] [à|c|com artigo] Ana, minha melhor amiga.",
          p: [["minha melhor amiga", "O aposto mostra intimidade. O artigo combina com essa proximidade."]],
        },
        {
          f: "[Refiro-me|v|pede “a”|1] [a|r|sem artigo] Ana, uma moradora do bairro que não conheço.",
          p: [["que não conheço", "Distanciamento. Sem artigo, a frase fica mais neutra."]],
          mt: "Perceba:",
          m: "é uma tendência de uso, não uma proibição. A gramática aceita as duas nos dois contextos.",
        },
        {
          f: "O professor se [referiu|v|pede “a”|1] [a|r|sem artigo] Cecília Meireles.",
          p: [["Cecília Meireles", "Nome completo de pessoa célebre. Em regra, sem artigo."]],
          m: "“referiu-se **à** Cecília Meireles da fase final” tem crase, porque especifiquei.",
        },
        {
          f: [
            ["ok", "[Enviei|v|pede “a”|1] a carta [à|c|com artigo] Emília."],
            ["no", "Enviei a carta [á|e|acento agudo] Emília."],
          ],
          p: [
            ["à", "O acento da crase é o grave, inclinado para a esquerda."],
            ["á", "Acento agudo nunca marca crase. “Á” sozinho nem é palavra em uso."],
          ],
        },
        {
          f: "[Conheço|v|sem preposição] [a|t|artigo] Ana desde criança.",
          p: [["Conheço", "Conhecer alguém. Sem preposição, não há o que discutir."]],
        },
      ],
    },
    {
      id: "ate",
      titulo: "Depois de “até”",
      oque:
        "Existem a preposição “até” e a locução “até a”. Diante de feminino com artigo, isso dá “até {t:a} sala” ou “até {c:à} sala”.",
      corrige: [
        [
          "Depois da preposição “até” ou “após”: é facultativo",
          "só depois de “até” é facultativo; depois de “após” não há crase",
          "O próprio caderno se corrigia adiante, com “Volto após à aula ❌”. Agora o título e os exemplos dizem a mesma coisa.",
        ],
      ],
      ex: [
        {
          f: [
            ["fac", "Foi [até|r|preposição] [a|t|artigo] sala."],
            ["fac", "Foi [até|r|locução “até a”] [à|c|a + a] sala."],
          ],
          p: [["até", "No masculino: “até **o** pátio” e “até **ao** pátio”. As duas formas aparecem."]],
        },
        {
          f: [
            ["fac", "Vou [até|r|preposição] [a|t|artigo] farmácia."],
            ["fac", "Vou [até|r|locução] [à|c|a + a] farmácia."],
          ],
          p: [["até a farmácia", "É a forma mais usada no Brasil."]],
        },
        {
          f: [
            ["fac", "O prazo vai [até|r|preposição] [as|t|artigo] 18h."],
            ["fac", "O prazo vai [até|r|locução] [às|c|a + as] 18h."],
          ],
          p: [["até as 18h", "Horas também entram na regra do “até”."]],
        },
        {
          f: [
            ["ok", "[Até|n|= inclusive] [a|t|artigo] professora se enganou."],
            ["no", "Até [à|e|“a professora” é sujeito] professora se enganou."],
          ],
          p: [
            ["Até", "Aqui quer dizer “inclusive”. Não indica limite e não forma “até a”."],
            ["a professora", "É o sujeito. Sujeito não tem preposição."],
          ],
          mt: "Perceba:",
          m: "a palavra é a mesma e a liberdade sumiu. Primeiro vejo se “até” marca ponto de chegada.",
        },
        {
          f: [
            ["ok", "Volto [após|r|preposição] [a|t|artigo] aula."],
            ["no", "Volto após [à|e|não existe “após a”] aula."],
          ],
          p: [["após", "Não há a locução “após a”. Por isso não há crase."]],
        },
      ],
    },
  ],
};

/* ================================================================== */
export const grupoSentido: GrupoT = {
  id: "crase-sentido",
  titulo: "Quando o acento muda o sentido",
  curto: "Muda o sentido",
  casos: [
    {
      id: "muda-sentido",
      titulo: "“Chegou a noite” e “chegou à noite” não são a mesma frase",
      curto: "Pares que mudam de sentido",
      oque:
        "No caderno, estes pares estavam dentro de “crase facultativa”. Não são. As duas formas estão corretas, mas dizem coisas diferentes.",
      figura: <FigSentidos />,
      regra: [
        "**Como decidir:** sem acento, o termo é sujeito ou objeto. Com acento, é circunstância (quando, como, onde). Pergunto o que ele faz na frase.",
      ],
      corrige: [
        [
          "Crase facultativa: mudança de sentido",
          "crase que muda o sentido (não é facultativa)",
          "Facultativo é o que não altera o sentido. Se altera, a escolha depende do que a frase quer dizer.",
        ],
      ],
      ex: [
        {
          f: [
            ["sen", "[Chegou|v|verbo] [a noite|s|sujeito]."],
            ["sen", "Ele [chegou|v|verbo] [à noite|c|quando]."],
          ],
          p: [
            ["a noite", "Quem chegou? A noite. Anoiteceu."],
            ["à noite", "Quando ele chegou? No período da noite."],
          ],
        },
        {
          f: [
            ["sen", "[Saiu|v|verbo] [a francesa|s|sujeito]."],
            ["sen", "Ele [saiu|v|verbo] [à francesa|c|como]."],
          ],
          p: [
            ["a francesa", "Uma mulher da França saiu."],
            ["à francesa", "Saiu sem se despedir, à moda francesa."],
          ],
        },
        {
          f: [
            ["sen", "Ela [bateu|v|verbo] [a porta|o|objeto]."],
            ["sen", "Ela [bateu|v|verbo] [à porta|c|onde]."],
          ],
          p: [
            ["a porta", "Fechou com força."],
            ["à porta", "Chamou, deu batidas para que abrissem."],
          ],
        },
        {
          f: [
            ["sen", "A artista [pintou|v|verbo] [a mão|o|objeto]."],
            ["sen", "A artista [pintou|v|verbo] o vaso [à mão|c|como]."],
          ],
          p: [
            ["a mão", "A mão recebeu tinta."],
            ["à mão", "Pintou manualmente."],
          ],
        },
        {
          f: [
            ["sen", "Ele [vendeu|v|verbo] [a vista|o|objeto]."],
            ["sen", "Ele [vendeu|v|verbo] o carro [à vista|c|como]."],
          ],
          p: [
            ["a vista", "Leitura quase absurda: vendeu os olhos, ou a paisagem."],
            ["à vista", "Recebeu na hora."],
          ],
          mt: "Perceba:",
          m: "é para evitar essa ambiguidade que as locuções adverbiais femininas levam acento, mesmo quando não há fusão visível.",
        },
        {
          f: [
            ["sen", "O guarda [fechou|v|verbo] [a chave|o|objeto] no armário."],
            ["sen", "O guarda [fechou|v|verbo] o armário [à chave|c|com o quê]."],
          ],
          p: [
            ["a chave", "A chave ficou presa lá dentro."],
            ["à chave", "O armário foi trancado."],
          ],
        },
      ],
      prova: {
        fonte: "VUNESP, TJ-SP, Escrevente, 2023",
        enunciado: "Assinale a alternativa em que o sinal indicativo da crase está empregado em conformidade com a norma-padrão.",
        alts: [
          ["A", "[Devido|a|pede “a”|1] [à|c|certo] economia em crescimento no ano de 2022, chegou-se [à|e|antes de “uma”] uma melhora mais longa e aguda.", "O primeiro acento está certo. O segundo cai diante de “uma”."],
          ["B", "Jovens saem de casa [à procura de|c|locução] emprego, muitos não o encontram, o que é um [ônus|a|pede “a”|2] [à|c|a + a] Nação.", "Locução prepositiva feminina e regência nominal, as duas certas.", true],
          ["C", "Quando se [referem|v|pede “a”|1] [à|c|certo] pandemia, é preciso lembrar que coube [à|e|antes de “ela”] ela a deterioração dos empregos.", "Pronome pessoal não aceita artigo."],
          ["D", "O desemprego, embora atinja [à|e|sobra] todos os segmentos sociais, agride mais [às|e|sobra] classes mais pobres.", "“Atingir” e “agredir” são transitivos diretos. Nem preposição havia."],
          ["E", "De ano [à|e|repetida] ano, calcula-se a taxa de desocupação e, em 2022, ela foi [à|e|cardinal] 7,9% no quarto trimestre.", "Palavras repetidas e porcentagem."],
        ],
        fecho:
          "Em A e C, a banca põe um acento certo antes do errado para ganhar minha confiança. Confiro todos os “à” da alternativa, não só o primeiro.",
      },
    },
  ],
};
