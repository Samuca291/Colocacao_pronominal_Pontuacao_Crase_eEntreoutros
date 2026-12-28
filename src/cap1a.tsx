import type { GrupoT } from "./nucleo";
import { FigPosicoes, FigFluxo, FigIma, FigPausa, FigMnemonico } from "./figuras1";
import { FigProibe } from "./figuras4";

/* ================================================================== */
export const grupoBase: GrupoT = {
  id: "achar-o-pronome",
  titulo: "Antes da regra: achar o pronome e o verbo dele",
  curto: "Achar o pronome",
  intro:
    "Quase todo erro de colocação começa aqui. Se eu confundo o pronome “se” com a conjunção “se”, ou o pronome “a” com o artigo “a”, aplico a regra certa na palavra errada.",
  casos: [
    {
      id: "reconhecer",
      titulo: "Quais são os pronomes átonos e como não confundi-los",
      curto: "Reconhecer o pronome átono",
      oque:
        "Os pronomes oblíquos átonos são {p:me, te, se, o, a, lhe, nos, vos} e os plurais {p:os, as, lhes}. Átono quer dizer sem força própria na pronúncia: ele sempre se apoia em um verbo.",
      regra: [
        "**O que observar primeiro:** essa palavrinha está grudada em um verbo e troca alguém ou alguma coisa? Então é pronome. Se ela acompanha um substantivo (“a funcionária”), é artigo. Se liga duas orações (“se chover”), é conjunção.",
        "**A função também já fica à vista:** {p:o, a, os, as} são objeto direto. {p:lhe, lhes} são objeto indireto. {p:me, te, se, nos, vos} podem ser um ou outro, conforme o verbo.",
      ],
      ex: [
        {
          f: "[A|t|artigo] funcionária [a|p|pronome|2] [chamou|v|verbo] pelo nome.",
          p: [
            ["A funcionária", "O primeiro “a” acompanha um substantivo. É artigo e não entra em nenhuma regra de colocação."],
            ["a chamou", "O segundo “a” está encostado no verbo e quer dizer “ela”. Quem chamou, chamou alguém: é pronome átono, objeto direto."],
          ],
          m: "em “A funcionária chamou a cliente”, os dois “a” são artigos. Troque “a cliente” por pronome e ele volta a aparecer: “A funcionária chamou-a”.",
        },
        {
          f: "[Se|a|conjunção|1] ele [se|p|pronome] [atrasar|v|verbo], avise a portaria.",
          p: [
            ["Se ele", "Equivale a “caso”. É conjunção subordinativa e pode abrir a frase sem problema."],
            ["se atrasar", "Faz parte do verbo “atrasar-se”. É pronome átono, e ficou antes do verbo porque a conjunção “se” o atraiu."],
          ],
          m: "em “Se atrasou de novo”, não dá para trocar “se” por “caso”. Ali ele é pronome, está abrindo a frase e o certo é “Atrasou-se de novo”.",
        },
        {
          f: [
            ["inf", "Entregaram o relatório a [mim|n|tônico]."],
            ["ok", "[Entregaram|v|verbo]-[me|p|átono] o relatório."],
          ],
          p: [
            ["mim", "É pronome tônico. Vem depois de preposição e tem força própria, por isso não obedece às regras deste capítulo."],
            ["me", "É a versão átona da mesma pessoa. Perdeu a preposição e passou a depender do verbo “entregaram”."],
          ],
          m: "“para mim”, “de ti”, “a ele”, “consigo” são todos tônicos. Só discuto posição quando a forma é átona.",
        },
        {
          f: "Ela [nos|p|pronome|1] [viu|v|verbo] [nos|r|em + os] corredores.",
          p: [
            ["nos viu", "Quem ela viu? A gente. É pronome átono, primeira pessoa do plural."],
            ["nos corredores", "Aqui é a contração de “em” com “os”. Indica lugar e acompanha o substantivo “corredores”."],
          ],
          m: "“Ela viu-nos nos corredores” também vale, porque há sujeito expresso e nada que atraia. O segundo “nos” não se mexe em nenhum caso.",
        },
        {
          f: "Vi-[o|p|pronome] ontem, mas [não|a|negativa|2] [o|p|pronome] [reconheci|v|verbo] com [o|t|artigo] rosto mudado.",
          p: [
            ["Vi-o", "O verbo abre a oração. O pronome fica depois, ligado por hífen."],
            ["não o reconheci", "O “não” puxou o pronome para antes do verbo."],
            ["o rosto", "Este acompanha substantivo. É artigo."],
          ],
          m: "quem lê depressa soma os três “o” e se perde. Eu pergunto em cada um: acompanha nome ou substitui nome?",
        },
        {
          f: "Os filhos que [a|p|pronome|1] [aguardavam|v|verbo] já deviam estar acordados.",
          fonte: "VUNESP, TJ-SP, Escrevente, 2024",
          p: [
            ["a aguardavam", "Os filhos aguardavam quem? A mãe. O “a” substitui “a mãe”, por isso é pronome e não preposição."],
          ],
          m: "a alternativa concorrente trazia “que lhe aguardavam”. Quem aguarda, aguarda alguém, sem preposição. O pronome tem de ser “a”.",
        },
      ],
      duvida: [
        "Por mais que a frase comece com “Se”, ainda preciso conferir qual “se” é.",
        "Só há erro quando o “se” inicial é pronome. Teste rápido: se “caso” couber no lugar, é conjunção e a frase pode começar assim. Em “Se me avisarem, eu vou”, está tudo certo. Em “Se engana quem pensa assim”, não.",
      ],
    },
    {
      id: "ordem-de-decisao",
      titulo: "A ordem certa de decidir: atrativo, tempo do verbo, início da oração",
      curto: "Ordem de decisão",
      oque:
        "Existem três posições. {p:Próclise} é antes do verbo, {p:mesóclise} é no meio e {p:ênclise} é depois. A escolha não é por gosto: ela sai de três perguntas feitas sempre na mesma ordem.",
      figura: <FigPosicoes />,
      corrige: [
        [
          "a primeira é a próclise; se não encaixar bem na frase, vem a mesóclise e assim por diante",
          "a próclise vence quando há palavra atrativa; sem ela, o tempo do verbo e o início da oração decidem",
          "“Encaixar bem” não é critério. O que decide é haver ou não atrativo.",
        ],
      ],
      passos: [
        "**Há palavra atrativa antes do verbo, na mesma oração e sem pausa entre os dois?** Se sim, próclise. Pare aqui.",
        "**Não há atrativo. O verbo está no futuro do presente ou no futuro do pretérito?** Então a ênclise está proibida. Uso mesóclise, ou próclise se existir alguma palavra antes do verbo.",
        "**Não há atrativo nem futuro. O verbo abre a oração?** Ênclise.",
        "**Sobrou sujeito expresso antes do verbo, sem nada que atraia?** As duas posições valem.",
      ],
      extra: <FigFluxo />,
      ex: [
        {
          f: "[Entregaram|v|abre a oração]-[me|p|pronome] o processo.",
          p: [
            ["Entregaram", "É a primeira palavra da oração e está no passado."],
            ["me", "Não pode abrir a frase, então vai para depois do verbo. Ênclise."],
          ],
        },
        {
          f: "[Não|a|negativa|1] [me|p|pronome] [entregaram|v|verbo] o processo.",
          p: [
            ["Não", "Mudei uma coisa só: entrou uma palavra negativa."],
            ["me", "Foi puxado para antes do verbo. Próclise."],
          ],
          mt: "Perceba:",
          m: "o verbo, o tempo e o pronome são os mesmos do exemplo anterior. Só o atrativo é novo, e só ele explica a mudança.",
        },
        {
          f: "[Entregar|v|verbo]-[me|p|pron.]-[ão|v|futuro] o processo.",
          p: [
            ["Entregar...ão", "O verbo voltou a abrir a oração, mas agora no futuro do presente (“entregarão”)."],
            ["me", "Não pode abrir a frase nem ficar depois de futuro. Sobra o meio. Mesóclise."],
          ],
        },
        {
          f: "[Não|a|negativa|1] [me|p|pronome] [entregarão|v|futuro] o processo.",
          p: [
            ["Não", "Há atrativo. A pergunta 1 já resolve."],
            ["entregarão", "Continua no futuro, só que isso não chega a ser avaliado: o atrativo tem prioridade."],
          ],
          m: "“Não entregar-me-ão” está errado. Atrativo e mesóclise não convivem.",
        },
        {
          f: [
            ["fac", "O escrevente [me|p|pronome] [entregou|v|verbo] o processo."],
            ["fac", "O escrevente [entregou|v|verbo]-[me|p|pronome] o processo."],
          ],
          p: [
            ["O escrevente", "É sujeito expresso, um substantivo comum. Não atrai e também impede que o pronome abra a frase."],
            ["me", "Pode ficar antes ou depois. O sentido não muda."],
          ],
          m: "troque o sujeito por “Ninguém” e a liberdade acaba: “Ninguém me entregou o processo”. O sujeito passou a ser também palavra atrativa.",
        },
      ],
    },
  ],
};

/* ================================================================== */
export const grupoProibe: GrupoT = {
  id: "tres-proibicoes",
  titulo: "Três posições que a norma-padrão não aceita",
  curto: "Três proibições",
  intro:
    "Somadas ao atrativo ignorado, estas três explicam os distratores de colocação das provas do TJ-SP de 2018, 2023 e 2025 que consultei.",
  figura: <FigProibe />,
  casos: [
    {
      id: "inicio",
      titulo: "Pronome átono não abre oração",
      oque:
        "Se a primeira palavra da oração é um pronome átono, a frase está em desacordo com a norma-padrão, por mais natural que soe na fala.",
      regra: [
        "**O que conferir:** a oração, e não só a frase inteira. Depois de vírgula, ponto e vírgula ou dois-pontos pode começar outra oração, e a proibição vale de novo.",
        "Celso Cunha registra que começar com “me” é comum no português falado do Brasil. É uso real, mas não é o critério da prova quando o enunciado diz “norma-padrão”.",
      ],
      ex: [
        {
          f: [
            ["no", "[Me|e|abre a oração] falaram que isso estava assim."],
            ["ok", "[Falaram|v|verbo]-[me|p|pronome] que isso estava assim."],
          ],
          p: [
            ["Me", "É pronome átono e está na primeira posição. Não há nada antes dele em que se apoiar."],
            ["Falaram-me", "O verbo assume o início e o pronome vai para depois, com hífen."],
          ],
          m: "“Ontem me falaram que isso estava assim” está certo. O advérbio ocupou o início e ainda atraiu o pronome.",
        },
        {
          f: [
            ["no", "[Se|e|abre a oração] engana quem pensa que a internet é terra sem lei."],
            ["ok", "[Engana|v|verbo]-[se|p|pronome] quem pensa que a internet é terra sem lei."],
          ],
          fonte: "VUNESP, TJ-SP, Escrevente, 2023",
          p: [
            ["Se", "Não equivale a “caso”. Faz parte do verbo “enganar-se”, logo é pronome."],
            ["quem pensa", "É o sujeito, que veio depois. Como ele não está antes do verbo, não serve de apoio."],
          ],
          m: "“Quem pensa assim se engana” está certo, porque o sujeito passou para a frente.",
        },
        {
          f: [
            ["no", "O prazo venceu; [se|e|abre nova oração] perdeu a chance de recorrer."],
            ["ok", "O prazo venceu; [perdeu|v|verbo]-[se|p|pronome] a chance de recorrer."],
          ],
          p: [
            ["; se perdeu", "O ponto e vírgula encerrou a primeira oração. O pronome abriu a segunda."],
            ["perdeu-se", "O erro não está no começo da frase, e sim no começo da segunda oração. É aí que a banca o esconde."],
          ],
        },
        {
          f: [
            ["no", "Se chover, [me|e|abre nova oração] avise."],
            ["ok", "Se chover, [avise|v|verbo]-[me|p|pronome]."],
          ],
          p: [
            ["Se chover", "É uma oração inteira, com verbo próprio. A conjunção “se” manda em “chover”, não em “avise”."],
            ["avise-me", "Aqui começa a oração principal. O verbo abre, e o pronome vai para depois."],
          ],
          m: "em “Se me avisar, eu vou”, o “me” está dentro da oração do “se” e é atraído por ele. Preciso ver de qual verbo o pronome depende.",
        },
        {
          f: [
            ["no", "[Se|e|abre a oração] realizará a audiência amanhã."],
            ["no", "Realizará-[se|e|depois de futuro] a audiência amanhã."],
            ["ok", "[Realizar|v|verbo]-[se|p|pron.]-[á|v|futuro] a audiência amanhã."],
          ],
          p: [
            ["Se realizará", "Quebra a primeira proibição: pronome no início."],
            ["Realizará-se", "Conserta o início e quebra outra: ênclise com futuro."],
            ["Realizar-se-á", "É a única saída quando o verbo no futuro abre a oração."],
          ],
        },
        {
          f: [
            ["no", "[Lhe|e|abre a oração] acertei mesmo uma chinelada, então!"],
            ["ok", "Então, eu [o|p|pronome] [acertei|v|verbo] com uma chinelada!"],
          ],
          fonte: "VUNESP, TCE-SP, 2017",
          p: [
            ["Lhe", "Dois problemas na mesma palavra: abre a frase e troca o objeto direto por indireto. Quem acerta, acerta alguma coisa."],
            ["eu o acertei", "O sujeito “eu” ocupa o início. A próclise fica liberada, e “o” representa “o relógio”."],
          ],
        },
      ],
      duvida: [
        "“Me desculpe” e “te amo” estão errados, então?",
        "Na conversa, em bilhete e em texto literário, são formas vivas e adequadas. Em alternativa que pede norma-padrão, conte como erro. São dois critérios diferentes, e o enunciado diz qual deles vale.",
      ],
      prova: {
        fonte: "VUNESP, TJ-SP, Escrevente Técnico Judiciário, 2018",
        enunciado: "Assinale a alternativa que atende à norma-padrão de colocação pronominal.",
        alts: [
          ["A", "Tendo referido-[me|e|depois de particípio] a Deus simultaneamente como o Criador e a Alma do mundo, recorri à frase…", "Particípio não aceita pronome depois. Seria “Tendo-me referido”."],
          ["B", "[Sirvamo|v|abre a oração]-[nos|p|pronome] da linguagem para quaisquer efeitos, sejam eles lógicos ou artísticos.", "O verbo abre a oração, então ênclise. O “s” final de “sirvamos” cai antes de “nos”, e isso também está certo.", true],
          ["C", "Para expressar minha ideia, juntariam-[se|e|depois de futuro] o transitivo de criação com o intransitivo de identificação na frase.", "“Juntariam” é futuro do pretérito. Seria “juntar-se-iam”."],
          ["D", "[Se|e|abre a oração] consubstancia o transitivo de criação com o intransitivo…", "Pronome no início. Seria “Consubstancia-se”."],
          ["E", "A prosódia, [já|a|advérbio] disse-[o|e|devia vir antes] alguém, não é mais que função do estilo.", "“Já” é advérbio sem pausa e atrai: “já o disse alguém”."],
        ],
        fecho:
          "Repare que as quatro erradas usam os mesmos quatro motivos: particípio, futuro, início e atrativo ignorado. Decorar esses quatro já resolve boa parte das questões da banca.",
      },
    },
    {
      id: "participio",
      titulo: "Depois de particípio, nunca",
      oque:
        "Particípio é a forma terminada em “-ado”, “-ido” ou irregular (“feito”, “dito”, “visto”) que aparece com “ter”, “haver”, “ser” ou “estar”. Ele não aceita pronome átono depois.",
      regra: [
        "**Como resolver:** o pronome fica com o verbo auxiliar. Se houver atrativo, vai para antes do auxiliar. Se não houver, pode ficar logo depois dele.",
        "Cunha e Cintra e Bechara concordam nesse ponto. No uso brasileiro, o pronome também aparece solto entre os dois verbos (“tem se propagado”), sem hífen.",
      ],
      ex: [
        {
          f: [
            ["no", "A violência que tem propagado-[se|e|depois de particípio] na internet preocupa."],
            ["ok", "A violência [que|a|relativo|1] [se|p|pronome] [tem propagado|v|locução] na internet preocupa."],
          ],
          fonte: "Distrator da VUNESP, TJ-SP, Escrevente, 2023",
          p: [
            ["propagado-se", "“Propagado” é particípio. O pronome não pode encostar nele por trás."],
            ["que", "É relativo e atrai. O “se” vai para antes do auxiliar “tem”."],
          ],
          m: "com gerúndio, a ênclise seria possível: “A violência vem propagando-se”. É a terminação “-ado” que proíbe, não a locução.",
        },
        {
          f: [
            ["no", "Ela tem dado-[nos|e|depois de particípio] muitos bons conselhos."],
            ["ok", "Ela [tem|v|auxiliar]-[nos|p|pronome] [dado|v|particípio] muitos bons conselhos."],
            ["ok", "Ela [nos|p|pronome] [tem dado|v|locução] muitos bons conselhos."],
          ],
          fonte: "Distrator da VUNESP, Câmara de Dois Córregos, 2018",
          p: [
            ["tem-nos dado", "O pronome se apoia no auxiliar “tem”."],
            ["nos tem dado", "Também vale, porque o sujeito “Ela” já ocupa o início."],
          ],
        },
        {
          f: [
            ["no", "Os mais ricos têm valido-[se|e|depois de particípio] de outras fontes de renda."],
            ["ok", "Os mais ricos [têm|v|auxiliar]-[se|p|pronome] [valido|v|particípio] de outras fontes de renda."],
          ],
          fonte: "Distrator da VUNESP, Mogi das Cruzes, 2018",
          p: [
            ["valido", "É o particípio de “valer-se”. Muita gente não reconhece e lê como adjetivo."],
            ["têm-se valido", "Resolve sem trocar nenhuma palavra: só mudei o pronome de lugar."],
          ],
          m: "“Os mais ricos valem-se de outras fontes” aceita a ênclise. Sem o auxiliar, não há particípio.",
        },
        {
          f: [
            ["no", "O documento foi entregue-[lhe|e|depois de particípio] ontem."],
            ["ok", "O documento [foi|v|auxiliar]-[lhe|p|pronome] [entregue|v|particípio] ontem."],
            ["ok", "O documento [lhe|p|pronome] [foi entregue|v|locução] ontem."],
          ],
          p: [
            ["entregue", "É particípio irregular. Não termina em “-ado”, mas obedece à mesma proibição."],
            ["foi", "O auxiliar aqui é “ser”, em voz passiva. A regra não muda por isso."],
          ],
        },
        {
          f: [
            ["no", "[Dada|v|particípio]-[me|e|proibido] a explicação, saí da sala."],
            ["ok", "[Dada|v|particípio] [a mim|n|tônico] a explicação, saí da sala."],
          ],
          p: [
            ["Dada", "É particípio sozinho, sem auxiliar. O pronome átono não pode vir antes, pois abriria a oração, nem depois."],
            ["a mim", "Cunha e Cintra dão a saída: troque o átono pela forma tônica com preposição."],
          ],
          mt: "Perceba:",
          m: "este é o caso em que nenhuma das três posições serve. Não adianta mudar o pronome de lugar, é preciso mudar o tipo de pronome.",
        },
        {
          f: [
            ["no", "Caso tenha tentado-[se|e|depois de particípio] conectar à rede, comunique o problema."],
            ["ok", "[Caso|a|conjunção|1] [se|p|pronome] [tenha tentado|v|locução] conectar à rede, comunique o problema."],
          ],
          fonte: "Distrator da VUNESP, Piracicaba, 2023",
          p: [
            ["tentado", "Já bastava para eliminar a alternativa."],
            ["Caso", "É conjunção subordinativa e atrai. O pronome vai para antes de “tenha”."],
          ],
        },
      ],
    },
    {
      id: "futuro",
      titulo: "Depois de futuro, nunca",
      oque:
        "Futuro do presente (“entregarei, dirão”) e futuro do pretérito (“entregaria, diriam”) não aceitam ênclise. O pronome vai para o meio ou para antes.",
      regra: [
        "**Teste seguro:** cubro a terminação e vejo se sobra o infinitivo inteiro. “Comprar + ei”, “comprar + ia”: é futuro, e a ênclise cai. Só “dizer, fazer, trazer” e derivados encurtam: “dirá, fará, trará”.",
        "**Pista que engana:** terminar em “-rei” ou “-ria” não basta. Em “comprei-o” e “corria-se”, não sobra “comprar” nem “correr”. São pretérito, e a ênclise está certa.",
        "**Cuidado com o que não é futuro:** “compraram-se” é pretérito perfeito e aceita ênclise. A sílaba forte de “compraram” é “-pra-”. Em “comprarão”, é “-rão”.",
      ],
      corrige: [
        [
          "Não se usa ênclise em verbo no futuro: “Esses doutores a teriam”",
          "Não se usa ênclise no futuro do presente nem no futuro do pretérito: “Esses doutores a teriam” ou “tê-la-iam”",
          "O exemplo estava certo. Faltava dizer quais futuros e mostrar que a mesóclise também resolve.",
        ],
      ],
      ex: [
        {
          f: [
            ["no", "Lembrarão-[se|e|depois de futuro] de Stephen Hawking a universidade e o mundo todo."],
            ["ok", "[Lembrar|v|verbo]-[se|p|pron.]-[ão|v|futuro] de Stephen Hawking a universidade e o mundo todo."],
          ],
          fonte: "Distrator da VUNESP, TJ-SP, Escrevente, 2025",
          p: [
            ["Lembrarão-se", "Termina em “-rão” antes do hífen. Eliminada sem precisar ler o resto."],
            ["Lembrar-se-ão", "O verbo se abre e o pronome entra entre “lembrar” e “ão”."],
          ],
        },
        {
          f: [
            ["no", "Poderia-[se|e|depois de futuro] dizer que a escrita não pode ser ensinada?"],
            ["ok", "[Poder|v|verbo]-[se|p|pron.]-[ia|v|futuro] dizer que a escrita não pode ser ensinada?"],
          ],
          fonte: "Distrator da VUNESP, IPSM, 2018",
          p: [
            ["Poderia", "É futuro do pretérito, mesmo sendo auxiliar. A proibição alcança o auxiliar também."],
            ["Poder-se-ia dizer", "A mesóclise acontece no auxiliar. “Poderia dizer-se” é outra saída, com o pronome no infinitivo."],
          ],
        },
        {
          f: [
            ["no", "Quem atreveria-[se|e|depois de futuro] a desdizer isso?"],
            ["ok", "[Quem|a|interrogativo|1] [se|p|pronome] [atreveria|v|futuro] a desdizer isso?"],
          ],
          fonte: "Distrator da VUNESP, TJ-SP, Escrevente, 2023",
          p: [
            ["atreveria-se", "Erro de futuro."],
            ["Quem", "Além disso, há pronome interrogativo, que atrai. Por isso o conserto é próclise, e não mesóclise."],
          ],
          m: "“Atrever-se-ia alguém a desdizer isso?” usa mesóclise porque o “quem” saiu da frente e o verbo abriu a oração.",
        },
        {
          f: [
            ["no", "As pessoas sabiam que, com os dados do IR, mudaria-[se|e|depois de futuro] o número de ricos."],
            ["ok", "As pessoas sabiam [que|a|conjunção|1], com os dados do IR, [se|p|pronome] [mudaria|v|futuro] o número de ricos."],
          ],
          fonte: "Distrator da VUNESP, Mogi das Cruzes, 2018",
          p: [
            ["mudaria-se", "Futuro do pretérito com pronome depois."],
            ["que, com os dados do IR, se mudaria", "O trecho entre vírgulas está encaixado. O “que” continua comandando “mudaria” e puxa o pronome por cima da intercalação."],
          ],
        },
        {
          f: [
            ["no", "O fantasma não imaginava que apaixonaria-[se|e|depois de futuro] por Lurdinha."],
            ["ok", "O fantasma não imaginava [que|a|conjunção|1] [se|p|pronome] [apaixonaria|v|futuro] por Lurdinha."],
          ],
          fonte: "Adaptado de distrator da VUNESP, TJ-SP, Oficial de Justiça, 2023",
          p: [
            ["que", "Conjunção integrante. Atrai e tem prioridade sobre a mesóclise."],
            ["se apaixonaria", "“Que apaixonar-se-ia” também estaria errado. Com atrativo, só próclise."],
          ],
        },
        {
          f: [
            ["ok", "Esses doutores [a|p|pronome] [teriam|v|futuro], atuando na interface."],
            ["ok", "Esses doutores [tê|v|ter]-[la|p|pron.]-[iam|v|futuro], atuando na interface."],
          ],
          p: [
            ["a teriam", "Há sujeito antes do verbo, então a próclise é possível."],
            ["tê-la-iam", "Em “ter + a”, o “r” cai, o pronome vira “la” e o “e” recebe acento. É rara, mas correta."],
          ],
          m: "“Esses doutores teriam-na” é a única forma errada das três possíveis.",
        },
      ],
    },
  ],
};

/* ================================================================== */
export const grupoProclise: GrupoT = {
  id: "proclise",
  titulo: "Próclise: alguma palavra antes do verbo puxa o pronome",
  curto: "Próclise",
  intro:
    "Pense em um ímã. A palavra atrativa está antes do verbo, o pronome está perto do verbo e nada separa os dois. Quando isso acontece, o pronome sai de trás e vai para a frente.",
  figura: <FigIma />,
  casos: [
    {
      id: "negativas",
      titulo: "Palavras negativas atraem",
      oque:
        "“Não, nunca, jamais, nada, ninguém, nenhum, nem, tampouco” antes do verbo levam o pronome para a frente.",
      regra: [
        "**A condição completa:** a negativa precisa modificar aquele verbo e não pode haver pausa entre eles. “Não” seguido de vírgula, como resposta, é outra coisa.",
      ],
      ex: [
        {
          f: "[Nada|a|negativa|1] [me|p|pronome] [faz|v|verbo] querer sair dessa cama.",
          p: [
            ["Nada", "É pronome indefinido com sentido negativo. Funciona como sujeito e, ao mesmo tempo, atrai."],
            ["me", "Ficou antes do verbo por causa de “nada”."],
            ["faz", "É o verbo de que o pronome depende. “Querer” e “sair” não interferem."],
          ],
          m: "“Isto faz-me querer sair” continuaria em desacordo, porque “isto” também atrai. “A chuva faz-me querer sair” está certa, porque “a chuva” é sujeito comum.",
        },
        {
          f: [
            ["no", "A sociedade não surpreende-[se|e|devia vir antes] com o fato."],
            ["ok", "A sociedade [não|a|negativa|1] [se|p|pronome] [surpreende|v|verbo] com o fato."],
          ],
          fonte: "Distrator da VUNESP, TJ-SP, Escrevente, 2023",
          p: [
            ["A sociedade", "Se eu parasse no sujeito, concluiria que as duas posições valem. É a isca da alternativa."],
            ["não", "Está entre o sujeito e o verbo. A partir daqui, só próclise."],
          ],
        },
        {
          f: "[Ninguém|a|negativa|1] [lhe|p|pronome] [disse|v|verbo] a verdade.",
          p: [
            ["Ninguém", "É o sujeito. Mesmo sendo sujeito, atrai, porque é palavra negativa."],
            ["lhe", "Quem diz, diz algo a alguém. O “lhe” é esse “a alguém”."],
          ],
          m: "“Alguém disse-lhe” também não é a melhor escolha, porque “alguém” é indefinido. “Pedro disse-lhe a verdade” está certo.",
        },
        {
          f: "[Nunca|a|negativa|1] [lhe|p|pronome] [entregarei|v|futuro] esse recibo.",
          p: [
            ["Nunca", "Negativa de tempo. Atrai."],
            ["entregarei", "Está no futuro, e a tentação é escrever “entregar-lhe-ei”. Com “nunca” na frente, a mesóclise sai de cena."],
          ],
          m: "tirando “nunca”, a frase vira “Entregar-lhe-ei esse recibo”.",
        },
        {
          f: "[Tampouco|a|= também não|1] [se|p|pronome] [deve imaginar|v|locução] que basta uma lei.",
          fonte: "VUNESP, TCE-SP, 2017",
          p: [
            ["Tampouco", "Significa “também não”. É negativa, embora não pareça."],
            ["se", "Vai para antes do auxiliar “deve”. “Tampouco deve-se imaginar” estaria errado."],
          ],
        },
        {
          f: "[Não|n|resposta][,|g|pausa] [avisaram|v|verbo]-[me|p|pronome] ontem.",
          p: [
            ["Não", "Responde a uma pergunta anterior, como “Você soube hoje?”. Ele não nega “avisaram”: o aviso aconteceu."],
            ["avisaram-me", "Depois da vírgula, o verbo abre a oração. Ênclise."],
          ],
          mt: "Compare:",
          m: "“Não me avisaram ontem” diz o contrário: ninguém avisou. Só a vírgula separa um sentido do outro.",
        },
      ],
    },
    {
      id: "adverbios",
      titulo: "Advérbios e locuções adverbiais atraem, se não houver pausa",
      curto: "Advérbios sem pausa",
      oque:
        "“Já, ainda, sempre, hoje, ontem, talvez, aqui, bem, mal, também, certamente, às vezes” antes do verbo puxam o pronome.",
      regra: [
        "**São duas condições juntas:** haver advérbio antes do verbo e não haver vírgula entre eles. Só a primeira não basta.",
        "Com a vírgula, o advérbio fica isolado e perde a força. A oração recomeça no verbo, e o normal passa a ser a ênclise.",
      ],
      corrige: [
        [
          "todos os advérbios necessitam de pronome oblíquo átono",
          "o advérbio não exige pronome; se houver pronome, ele o atrai",
          "“Ele sempre chega cedo” não tem pronome nenhum e está completa. A regra trata da posição, não da existência do pronome.",
        ],
      ],
      figura: <FigPausa />,
      ex: [
        {
          f: "Ele [sempre|a|advérbio|1] [me|p|pronome] [ajuda|v|verbo] em casa.",
          p: [
            ["sempre", "Advérbio de tempo colado ao verbo. Atrai."],
            ["me", "Próclise obrigatória, embora exista sujeito expresso."],
            ["ajuda", "Verbo da oração."],
          ],
          m: "sem “sempre”, valem “Ele me ajuda” e “Ele ajuda-me”. O advérbio é que tira a segunda opção.",
        },
        {
          f: [
            ["ok", "[Ontem|a|advérbio|1] [me|p|pronome] [disseram|v|verbo] que haveria greve hoje."],
            ["ok", "[Ontem|n|isolado][,|g|pausa] [disseram|v|verbo]-[me|p|pronome] que haveria greve hoje."],
          ],
          p: [
            ["Ontem me", "Sem vírgula, o advérbio alcança o verbo e puxa o pronome."],
            ["Ontem, disseram-me", "Com vírgula, a ligação foi cortada."],
          ],
          m: "“Ontem, me disseram” junta as duas metades erradas: há pausa, e o pronome abre a oração. É forma comum em jornal, mas arriscada em prova.",
        },
        {
          f: "[Às vezes|a|locução adverbial|1] [nos|p|pronome] [deixa|v|verbo] falando sozinhos.",
          p: [
            ["Às vezes", "São duas palavras com valor de um advérbio só. Atraem do mesmo modo."],
            ["nos", "Antes do verbo “deixa”."],
          ],
        },
        {
          f: [
            ["no", "Certamente tratava-[se|e|devia vir antes] de um fantasma antiquado."],
            ["ok", "[Certamente|a|advérbio|1] [se|p|pronome] [tratava|v|verbo] de um fantasma antiquado."],
          ],
          fonte: "Distrator da VUNESP, TJ-SP, Oficial de Justiça, 2023",
          p: [
            ["Certamente", "Advérbio terminado em “-mente”, sem vírgula depois. A banca aposta que eu não o veja como atrativo."],
            ["se tratava", "“Tratava-se” é tão comum no início de frase que o ouvido aceita a forma errada."],
          ],
        },
        {
          f: "Parte importante da responsabilidade [evidentemente|a|advérbio|1] [se|p|pronome] [estende|v|verbo] às plataformas.",
          fonte: "Alternativa correta da VUNESP, TJ-SP, Escrevente, 2023 (reduzida)",
          p: [
            ["evidentemente", "Vem depois de um sujeito longo e logo antes do verbo, sem vírgulas. Continua atraindo."],
            ["se estende", "Próclise."],
          ],
          m: "com o advérbio entre vírgulas (“a responsabilidade, evidentemente, estende-se”), a atração se perde.",
        },
        {
          f: "A conexão pode falhar e, [nesse caso|n|isolado][,|g|pausa] [comunique|v|verbo]-[se|p|pronome] por e-mail.",
          fonte: "Alternativa correta da VUNESP, Piracicaba, 2023 (reduzida)",
          p: [
            ["nesse caso", "É locução adverbial, só que veio entre vírgulas."],
            ["comunique-se", "O verbo reabre a oração depois da pausa. Ênclise."],
          ],
        },
        {
          f: [
            ["no", "Havia um problema e recentemente descobrimo-[lo|e|devia vir antes]."],
            ["ok", "Havia um problema e [recentemente|a|advérbio|1] [o|p|pronome] [descobrimos|v|verbo]."],
          ],
          fonte: "Distrator da VUNESP, Mogi das Cruzes, 2018 (reduzido)",
          p: [
            ["descobrimo-lo", "A forma está bem montada: “descobrimos + o” perde o “s” e vira “-lo”. Isso convence quem só confere a ortografia."],
            ["recentemente", "O erro é de posição. Com a próclise, o verbo recupera o “s” e o pronome volta a ser “o”."],
          ],
        },
      ],
      duvida: [
        "E se houver uma vírgula, mas o advérbio não estiver entre ela e o verbo?",
        "Então ela não corta nada. Em “Ele, sem perceber, nunca se despediu”, o “nunca” vem depois da última vírgula e continua colado ao verbo. Olho sempre o espaço entre o atrativo e o verbo.",
      ],
    },
    {
      id: "relativos",
      titulo: "Pronomes relativos atraem",
      oque:
        "“Que, quem, onde, o qual, cujo, quanto” retomam um nome já citado e abrem uma oração nova. Dentro dela, o pronome átono fica antes do verbo.",
      regra: [
        "**Por que é tão firme:** o relativo abre uma oração subordinada, e nela a próclise é a posição regular. Um trecho entre vírgulas depois do relativo não desfaz isso, pois ele continua comandando o verbo.",
      ],
      ex: [
        {
          f: "O cartógrafo [que|a|relativo|1] [me|p|pronome] [mostrou|v|verbo] o mapa-múndi trabalha aqui.",
          p: [
            ["que", "Retoma “o cartógrafo”. Teste: “o cartógrafo mostrou”."],
            ["me", "Antes de “mostrou”."],
            ["mostrou", "É o verbo da oração do relativo. “Trabalha” é o verbo da oração principal e não tem pronome."],
          ],
          mt: "Ajuste no exemplo:",
          m: "no caderno, a frase parava em “mapa mundial” e ficava sem oração principal. Completei com “trabalha aqui” e usei “mapa-múndi”, que é o nome consagrado.",
        },
        {
          f: [
            ["no", "Era aquele velho que via-[se|e|devia vir antes] de tarde, à janela da torre."],
            ["ok", "Era aquele velho [que|a|relativo|1] [se|p|pronome] [via|v|verbo] de tarde, à janela da torre."],
          ],
          fonte: "VUNESP, TJ-SP, Escrevente, 2024: a banca pediu para achar a colocação “desabonada”",
          p: [
            ["que", "Retoma “aquele velho”."],
            ["via-se", "O conto é do século XIX. A forma existia no texto, mas a norma atual pede “que se via”."],
          ],
        },
        {
          f: [
            ["no", "Ele pediu para voltarmos ao lugar onde encontramo-[nos|e|devia vir antes] pela primeira vez."],
            ["ok", "Ele pediu para voltarmos ao lugar [onde|a|relativo|1] [nos|p|pronome] [encontramos|v|verbo] pela primeira vez."],
          ],
          fonte: "Distrator da VUNESP, Câmara de Dois Córregos, 2018",
          p: [
            ["onde", "Também é relativo: retoma “o lugar” e equivale a “em que”."],
            ["nos encontramos", "Com o pronome antes, o verbo mantém o “s”."],
          ],
        },
        {
          f: "É uma autora [cuja|a|relativo|1] opinião [se|p|pronome] [respeita|v|verbo] no meio jurídico.",
          p: [
            ["cuja", "Relativo de posse. Entre ele e o verbo entra sempre um substantivo (“opinião”)."],
            ["se", "A atração passa por cima do substantivo, porque ele pertence à mesma oração e não há pausa."],
          ],
          m: "“cuja opinião respeita-se” é errada pela mesma razão que “cujo ensina-se”, distrator do TJ-SP 2018.",
        },
        {
          f: "O projeto [que|a|relativo|2], [segundo o diretor|i|encaixe], [se|p|pronome] [aprovou|v|verbo] ontem já vigora.",
          p: [
            ["que", "Abre a oração cujo verbo é “aprovou”."],
            ["segundo o diretor", "É um encaixe entre duas vírgulas. Posso retirá-lo: “o projeto que se aprovou ontem”."],
            ["se aprovou", "O relativo continua mandando. Com advérbio a vírgula corta, mas aqui quem atrai é o conectivo da oração inteira."],
          ],
        },
        {
          f: "Gramática é um negócio importante [que|a|relativo|1] [se|p|pronome] [ensina|v|verbo] na escola.",
          fonte: "Alternativa correta da VUNESP, TJ-SP, Escrevente, 2018",
          p: [
            ["que", "Retoma “um negócio importante”."],
            ["se ensina", "“Se” é apassivador: a gramática é ensinada."],
          ],
          m: "“Se ensina gramática na escola” era outra alternativa, errada por abrir a oração com pronome.",
        },
      ],
    },
    {
      id: "indefinidos",
      titulo: "Pronomes indefinidos atraem",
      oque:
        "“Todos, tudo, alguém, algo, muitos, poucos, qualquer, outro, vários” antes do verbo puxam o pronome átono.",
      regra: [
        "**Onde os gramáticos divergem:** Cunha e Cintra e Rocha Lima indicam a próclise. Bechara a trata como escolha do autor. A próclise satisfaz os três, por isso é a resposta segura.",
      ],
      ex: [
        {
          f: "[Todos|a|indefinido|1] [se|p|pronome] [comoveram|v|verbo].",
          p: [
            ["Todos", "É pronome indefinido e está sozinho, no papel de sujeito."],
            ["se", "Vai para antes do verbo."],
            ["comoveram", "Verbo da oração."],
          ],
          m: "“Os convidados comoveram-se” está certo. “Os convidados” é um grupo com substantivo, não um indefinido.",
        },
        {
          f: "Arrependa-se do que me disse, e [tudo|a|indefinido|1] [lhe|p|pronome] [será perdoado|v|locução].",
          fonte: "Machado de Assis, citado por Cunha e Cintra",
          p: [
            ["tudo", "Atrai o pronome para antes do auxiliar “será”."],
            ["Arrependa-se", "Na primeira oração, o verbo abre a frase. Ênclise. As duas posições convivem no mesmo período, cada uma com seu motivo."],
          ],
        },
        {
          f: "[Alguém|a|indefinido|1] [me|p|pronome] [chamou|v|verbo]?",
          p: [
            ["Alguém", "Indefinido como sujeito. O ponto de interrogação não interfere."],
            ["me chamou", "Próclise."],
          ],
        },
        {
          f: "[Qualquer|a|indefinido|1] pessoa [se|p|pronome] [engana|v|verbo] com esse prazo.",
          p: [
            ["Qualquer pessoa", "O indefinido acompanha o substantivo. Cunha e Cintra incluem esse caso: basta o sujeito conter um indefinido."],
            ["se engana", "Próclise."],
          ],
          m: "“Essa pessoa enganou-se com o prazo” aceita as duas posições, já que não há indefinido no sujeito.",
        },
        {
          f: "[Muitos|a|indefinido|1] [se|p|pronome] [queixaram|v|verbo] do gabarito; [poucos|a|indefinido|4] [o|p|pronome] [contestaram|v|verbo].",
          p: [
            ["Muitos", "Quantidade vaga, sem substantivo ao lado."],
            ["poucos", "Mesma lógica na segunda oração. Cada atrativo cuida do verbo da sua oração."],
          ],
        },
        {
          f: "[Ambos|a|numeral|1] [se|p|pronome] [sentiam|v|verbo] prontos para a prova.",
          p: [
            ["Ambos", "É numeral dual, não indefinido. Cunha e Cintra o colocam na mesma lista de atração."],
            ["se sentiam", "Próclise."],
          ],
        },
      ],
      duvida: [
        "Por mais que eu veja um sujeito expresso, ainda preciso conferir qual é.",
        "A regra das duas posições vale para sujeito comum: nome próprio, substantivo ou “eu, ele, nós”. “Todos”, “ninguém”, “tudo” e “quem” são sujeitos e atrativos ao mesmo tempo. Nesse conflito, vence a atração.",
      ],
    },
    {
      id: "demonstrativos",
      titulo: "Pronomes demonstrativos atraem quando estão sozinhos",
      curto: "Demonstrativos",
      oque:
        "“Isto, isso, aquilo” e “este, esse, aquele” usados sem substantivo, antes do verbo, levam o pronome átono para a frente.",
      regra: [
        "**A banca confirma:** no IPSM 2018, a VUNESP considerou errada a construção “esta deve-se distribuir”. O pronome “esta” estava sozinho, retomando “riqueza”.",
        "**Onde a pista falha:** em “aquele funcionário”, o demonstrativo acompanha um substantivo. O conjunto funciona como sujeito comum, e as duas posições ficam disponíveis.",
      ],
      ex: [
        {
          f: "[Isso|a|demonstrativo|1] [me|p|pronome] [deixa|v|verbo] muito feliz.",
          p: [
            ["Isso", "Demonstrativo neutro, sujeito da oração."],
            ["me", "Antes do verbo."],
            ["deixa", "Verbo da oração."],
          ],
          m: "“A notícia deixa-me muito feliz” aceita ênclise. Troquei um pronome por um substantivo.",
        },
        {
          f: [
            ["no", "Escrever bem é uma riqueza, e esta deve-[se|e|depois do auxiliar] distribuir de forma igualitária."],
            ["ok", "Escrever bem é uma riqueza, e [esta|a|demonstrativo|1] [se|p|pronome] [deve distribuir|v|locução] de forma igualitária."],
          ],
          fonte: "Distrator da VUNESP, IPSM, 2018 (adaptado)",
          p: [
            ["esta", "Está sozinha e vale por “esta riqueza”. Atrai."],
            ["deve-se", "Com atrativo, o pronome não pode ficar entre o auxiliar e o principal ligado por hífen."],
          ],
        },
        {
          f: "[Aquilo|a|demonstrativo|1] [nos|p|pronome] [preocupou|v|verbo] a semana inteira.",
          p: [
            ["Aquilo", "Demonstrativo neutro. Nunca acompanha substantivo, então sempre está sozinho."],
            ["nos preocupou", "Próclise."],
          ],
        },
        {
          f: "[Isso|a|objeto na frente|1] [te|p|pronome] [digo|v|verbo] eu.",
          fonte: "Exemplo da tradição, em Cunha e Cintra",
          p: [
            ["Isso", "Aqui não é sujeito. É o objeto direto, colocado antes do verbo para dar ênfase."],
            ["eu", "O sujeito foi para o fim."],
            ["te digo", "A ordem invertida também favorece a próclise."],
          ],
        },
        {
          f: [
            ["fac", "[Aquele funcionário|s|sujeito comum] [me|p|pronome] [ajudou|v|verbo]."],
            ["fac", "[Aquele funcionário|s|sujeito comum] [ajudou|v|verbo]-[me|p|pronome]."],
          ],
          p: [
            ["Aquele funcionário", "“Aquele” só determina o substantivo. O núcleo é “funcionário”."],
            ["me", "Pode ficar antes ou depois, sem mudança de sentido."],
          ],
        },
        {
          f: "Isso, [garanto|v|abre o encaixe]-[lhe|p|pronome], não voltará a acontecer.",
          p: [
            ["Isso", "É sujeito de “voltará”, não de “garanto”."],
            ["garanto-lhe", "É uma oração inteira encaixada entre vírgulas. O verbo dela vem primeiro, logo ênclise."],
          ],
          mt: "Perceba:",
          m: "o demonstrativo está ao lado do pronome, mas pertence a outra oração. Estar perto não é o mesmo que comandar.",
        },
      ],
    },
    {
      id: "conj-subordinativa",
      titulo: "Conjunções subordinativas atraem, até quando estão escondidas",
      curto: "Conjunções subordinativas",
      oque:
        "“Que, se, quando, embora, conforme, porque, caso, por mais que, já que, para que” abrem oração dependente e puxam o pronome para antes do verbo.",
      regra: [
        "**A diferença que decide:** conjunção subordinativa atrai. Conjunção coordenativa (“e, mas, porém, ou, logo”) não obriga. Por isso preciso saber que tipo de ligação existe.",
        "**Forma escondida:** em linguagem formal, o “que” pode ser omitido (“Solicito me enviem”). A próclise continua, porque a oração ainda é subordinada.",
      ],
      ex: [
        {
          f: "Vamos estabelecer critérios, [conforme|a|conjunção|1] [lhe|p|pronome] [avisaram|v|verbo].",
          p: [
            ["conforme", "Conjunção subordinativa conformativa. Significa “como”."],
            ["lhe", "“Avisaram isso a ele”. Vai para antes do verbo."],
          ],
          m: "“avisaram-lhe conforme o combinado” muda a cena. O verbo vem primeiro, e “conforme” passa a acompanhar “o combinado”.",
        },
        {
          f: "É fato [que|a|integrante|1] [se|p|pronome] [dedicam|v|verbo] minutos dos telejornais ao Nobel.",
          p: [
            ["que", "Conjunção integrante. Troque a oração por “isso”: “Isso é fato”."],
            ["se dedicam", "“Minutos são dedicados”. O verbo está no plural porque “minutos” é o sujeito."],
          ],
        },
        {
          f: [
            ["no", "Por mais que promovam-[se|e|devia vir antes] aperfeiçoamentos, o País já tem um marco legal."],
            ["ok", "[Por mais que|a|locução conjuntiva|1] [se|p|pronome] [promovam|v|verbo] aperfeiçoamentos, o País já tem um marco legal."],
          ],
          fonte: "Distrator da VUNESP, TJ-SP, Escrevente, 2023",
          p: [
            ["Por mais que", "Três palavras, uma conjunção: concessiva, como “embora”."],
            ["se promovam", "O subjuntivo é outra pista de que a oração é subordinada."],
          ],
        },
        {
          f: [
            ["no", "Ele sugeriu que dedicássemo-[nos|e|devia vir antes] a aprender com as experiências negativas."],
            ["ok", "Ele sugeriu [que|a|integrante|1] [nos|p|pronome] [dedicássemos|v|verbo] a aprender com as experiências negativas."],
          ],
          fonte: "Distrator da VUNESP, Câmara de Dois Córregos, 2018",
          p: [
            ["que", "Integrante: “Ele sugeriu isso”."],
            ["dedicássemo-nos", "Parece forma elegante, mas ignora o “que”."],
          ],
        },
        {
          f: [
            ["no", "Rita sugeriu que transportasse-[a|e|devia vir antes] para o nosso jazigo."],
            ["ok", "Rita sugeriu [que|a|integrante|1] [a|p|pronome] [transportasse|v|verbo] para o nosso jazigo."],
          ],
          fonte: "Distrator da VUNESP, TJ-SP, Contador, 2025",
          p: [
            ["a transportasse", "“A” substitui “a minha mulher”, objeto direto."],
            ["que", "Mesma estrutura do exemplo anterior, com verbo e pronome diferentes. A banca repete o molde."],
          ],
        },
        {
          f: "Solicito [que|u|subentendido] [me|p|pronome] [enviem|v|verbo] os autos com urgência.",
          p: [
            ["que", "Não está escrito, mas a oração depende dele: “Solicito que me enviem”."],
            ["me enviem", "Cunha e Cintra registram a próclise “ainda quando a conjunção esteja oculta”."],
          ],
          mt: "Perceba:",
          m: "por fora parece um pronome sem apoio no começo da oração. A saída é repor o “que” e ver que ele está lá.",
        },
      ],
      prova: {
        fonte: "VUNESP, TJ-SP, Escrevente, 2023",
        enunciado: "Assinale a alternativa em que o enunciado atende à norma-padrão de colocação pronominal.",
        alts: [
          ["A", "[Se|e|abre a oração] engana quem pensa que a internet é terra sem lei, pois as plataformas têm responsabilidade na propagação de crimes.", "Pronome no início. “Engana-se quem pensa”."],
          ["B", "A sociedade [não|a|negativa] surpreende-[se|e|devia vir antes] com o fato de as atenções se voltarem para as plataformas digitais.", "“Não” atrai: “não se surpreende”."],
          ["C", "Parte importante da responsabilidade sobre as mensagens [evidentemente|a|advérbio|1] [se|p|pronome] [estende|v|verbo] às plataformas, que podem e devem agir mais.", "Advérbio sem vírgula antes do verbo. Próclise.", true],
          ["D", "[Por mais que|a|conjunção] promovam-[se|e|devia vir antes] aperfeiçoamentos legislativos sempre bem-vindos, o País dispõe de um marco legal sobre o tema.", "Locução subordinativa atrai: “Por mais que se promovam”."],
          ["E", "…jogaram luz sobre a violência [que|a|relativo] tem propagado-[se|e|depois de particípio] na internet.", "Dois erros: particípio com ênclise e relativo ignorado."],
        ],
      },
    },
    {
      id: "em-gerundio",
      titulo: "“Em” + gerúndio pede próclise",
      curto: "“Em” + gerúndio",
      oque:
        "Quando a preposição “em” vem antes de um gerúndio (“-ando, -endo, -indo”), o pronome fica entre os dois.",
      regra: [
        "**A peça que decide é o “em”.** Sem ele, o gerúndio que abre a oração leva o pronome para depois: “Tratando-se de”.",
      ],
      ex: [
        {
          f: "[Em|a|preposição|1] [se|p|pronome] [tratando|v|gerúndio] de concurso, prefiro revisar todo dia.",
          p: [
            ["Em", "A preposição rege o gerúndio e fixa o pronome no meio."],
            ["se", "Fica antes do verbo. Próclise."],
            ["tratando", "Gerúndio de “tratar-se de”."],
          ],
          mt: "Ajuste no exemplo:",
          m: "no caderno a frase era “Em se tratando de facilidade eu gosto”. Faltava a vírgula depois da oração deslocada, e o final não se ligava ao começo.",
        },
        {
          f: "[Tratando|v|abre a oração]-[se|p|pronome] de concurso, prefiro revisar todo dia.",
          p: [
            ["Tratando", "Tirei só o “em”. O gerúndio passou a abrir a oração."],
            ["se", "Foi para depois do verbo. O sentido não mudou."],
          ],
        },
        {
          f: [
            ["no", "Em tratando-[se|e|devia vir antes] de prazos, todo cuidado é pouco."],
            ["ok", "[Em|a|preposição|1] [se|p|pronome] [tratando|v|gerúndio] de prazos, todo cuidado é pouco."],
          ],
          p: [
            ["Em tratando-se", "Mistura as duas construções. Ou uso “em” com próclise, ou tiro o “em” e faço ênclise."],
          ],
        },
        {
          f: "[Em|a|preposição|1] [se|p|pronome] [plantando|v|gerúndio], tudo dá.",
          p: [
            ["Em se plantando", "Frase popular que guarda a regra. Equivale a “se for plantado” ou “quando se planta”."],
          ],
        },
        {
          f: "[Em|a|preposição|1] [lhe|p|pronome] [dando|v|gerúndio] corda, ele conta a história toda.",
          p: [
            ["lhe", "A regra não é só do “se”. Qualquer átono obedece."],
            ["Em ... dando", "Valor de condição ou tempo: “quando lhe dão corda”."],
          ],
        },
        {
          f: "[Não|a|negativa|1] [se|p|pronome] [tratando|v|gerúndio] de urgência, aguarde na fila.",
          p: [
            ["Não", "Não há “em”, mas a negativa faz o mesmo trabalho."],
            ["se tratando", "O gerúndio também sofre atração das palavras já vistas."],
          ],
          m: "sem o “não”, volta a ênclise: “Tratando-se de urgência, passe na frente”.",
        },
      ],
    },
    {
      id: "frases-especiais",
      titulo: "Perguntas, exclamações e desejos (orações optativas)",
      curto: "Interrogativas, exclamativas, optativas",
      oque:
        "Se a oração começa com palavra interrogativa (“quem, por que, como”), com palavra exclamativa (“quanto, como”) ou exprime desejo (“Deus te abençoe”), a posição é a próclise.",
      regra: [
        "**A condição que faltava:** no desejo, a próclise vale quando algo vem antes do verbo, como o sujeito, “que” ou “oxalá”. Se o verbo abre a frase, o pronome não pode ir para a frente dele: “Valha-me Deus!”.",
      ],
      corrige: [
        [
          "Oração optativa: sempre terá ênclise",
          "Oração optativa pede próclise quando há palavra antes do verbo",
          "Era o erro mais perigoso do caderno, porque o próprio exemplo (“Que bons ventos o levem”) é de próclise e contradizia a regra escrita embaixo.",
        ],
      ],
      ex: [
        {
          f: [
            ["ok", "[Que|a|desejo|1] bons ventos [o|p|pronome] [levem|v|verbo]!"],
            ["no", "Que bons ventos levem-[no|e|devia vir antes]!"],
          ],
          p: [
            ["Que", "Introduz o desejo."],
            ["o levem", "“O” é objeto direto: que os ventos levem ele."],
            ["levem-no", "O “n” estaria certo depois de som nasal. O que está errado é a posição."],
          ],
        },
        {
          f: "[Deus|a|sujeito do desejo|1] [nos|p|pronome] [dê|v|subjuntivo] forças.",
          p: [
            ["Deus", "Sujeito antes do verbo, em frase de desejo."],
            ["dê", "Está no subjuntivo. Isso confirma que não é afirmação, é voto."],
            ["nos", "Próclise. Bechara lista essa posição entre as fixas."],
          ],
          m: "em frase declarativa, “Deus deu-nos forças” é possível. O que prendia o pronome era o desejo.",
        },
        {
          f: "[Oxalá|a|desejo|1] [me|p|pronome] [dês|v|subjuntivo] a boa notícia.",
          p: [
            ["Oxalá", "Significa “tomara que”. Sempre exprime desejo."],
            ["dês", "Segunda pessoa do singular do presente do subjuntivo: “que tu dês”."],
          ],
        },
        {
          f: "[Quem|a|interrogativo|1] [se|p|pronome] [atreveria|v|futuro] a contestar o laudo?",
          p: [
            ["Quem", "Pronome interrogativo no início."],
            ["se atreveria", "Próclise mesmo com o verbo no futuro do pretérito."],
          ],
        },
        {
          f: "[Quanto|a|exclamativo|1] [me|p|pronome] [custou|v|verbo] essa decisão!",
          p: [
            ["Quanto", "Introduz a exclamação e atrai."],
            ["me custou", "Sem o “quanto”, seria “Custou-me essa decisão”."],
          ],
        },
        {
          f: "[Valha|v|abre a oração]-[me|p|pronome] Deus!",
          p: [
            ["Valha", "É desejo, só que o verbo vem primeiro."],
            ["me", "Vai para depois, porque não pode abrir a frase."],
            ["Deus", "O sujeito está depois do verbo e não serve de apoio."],
          ],
          mt: "Perceba:",
          m: "este contraexemplo derruba qualquer “sempre” sobre optativas, inclusive o meu. Primeiro vejo se há algo antes do verbo, depois aplico a próclise.",
        },
      ],
    },
    {
      id: "mnemonico",
      titulo: "O mnemônico SUCO LA PRID PN PG, decodificado",
      curto: "Mnemônico decodificado",
      oque:
        "O atalho do caderno funciona como lista de conferência. Só ajuda se eu souber o que cada letra guarda e o que ficou de fora.",
      figura: <FigMnemonico />,
      ex: [
        {
          f: "[Quando|a|SUCO|1] [se|p|pronome] [encontraram|v|verbo], falaram de música.",
          p: [["Quando", "**SU-CO**: SUbordinativa COnjunção. Aqui, de tempo."]],
        },
        {
          f: "[De vez em quando|a|LA|1] [me|p|pronome] [escreve|v|verbo] uma carta.",
          p: [["De vez em quando", "**LA**: Locução Adverbial, e também o advérbio simples. Sem vírgula depois."]],
        },
        {
          f: "Eis a lei [que|a|PR|1] [se|p|pronome] [aplica|v|verbo] ao caso; [tudo|a|I|4] [se|p|pronome] [resolve|v|verbo] com ela, e [isso|a|D|7] [nos|p|pronome] [basta|v|verbo].",
          p: [
            ["que", "**PR**: Pronome Relativo."],
            ["tudo", "**I**: Indefinido."],
            ["isso", "**D**: Demonstrativo."],
          ],
        },
        {
          f: "[Jamais|a|PN|1] [lhe|p|pronome] [neguei|v|verbo] ajuda.",
          p: [["Jamais", "**PN**: Palavra Negativa."]],
        },
        {
          f: "[Em|a|PG|1] [se|p|pronome] [confirmando|v|gerúndio] a data, eu aviso.",
          p: [["Em ... confirmando", "**PG**: Preposição “em” + Gerúndio."]],
        },
      ],
      duvida: [
        "Onde o atalho deixa de servir",
        "Ele não traz as frases interrogativas, exclamativas e optativas, que também pedem próclise. E não avisa que a vírgula corta a força do advérbio. A lista me diz o que procurar. Quem fecha a resposta é a conferência de pausa e de oração.",
      ],
    },
  ],
};
