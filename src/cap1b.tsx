import type { GrupoT } from "./nucleo";
import { FigMeso, FigLocucao } from "./figuras1";
import { FigDuas } from "./figuras4";

/* ================================================================== */
export const grupoMeso: GrupoT = {
  id: "mesoclise",
  titulo: "Mesóclise: o futuro abre espaço no meio do verbo",
  curto: "Mesóclise",
  casos: [
    {
      id: "meso",
      titulo: "Quando a mesóclise é obrigatória e quando é só uma opção",
      curto: "Obrigatória ou opcional",
      oque:
        "Mesóclise é o pronome dentro do verbo: “realizar-{p:se}-á”. Só existe com futuro do presente e futuro do pretérito, e só quando não há palavra atrativa.",
      figura: <FigMeso />,
      regra: [
        "**Obrigatória:** o verbo no futuro abre a oração. Não posso pôr o pronome antes, porque ele abriria a frase, nem depois, porque é futuro.",
        "**Opcional:** há sujeito antes do verbo, sem atrativo. Aí valem mesóclise e próclise. Cunha e Cintra dão o par “Eu me calarei” e “Calar-me-ei”.",
      ],
      corrige: [
        [
          "Forma errada: “A prova se realizará amanhã”",
          "“A prova se realizará amanhã” e “A prova realizar-se-á amanhã” estão corretas",
          "O sujeito “A prova” ocupa o início, então a próclise é permitida. Errado mesmo é “A prova realizará-se amanhã”.",
        ],
        [
          "(Se) pronome que está entre um verbo e um artigo",
          "o “á” final é a terminação do futuro",
          "Não existe artigo ali. O “á” vem do verbo “haver” (realizar + há) e faz parte de “realizará”.",
        ],
      ],
      ex: [
        {
          f: [
            ["fac", "A prova [realizar|v|verbo]-[se|p|pron.]-[á|v|futuro] amanhã."],
            ["fac", "A prova [se|p|pronome] [realizará|v|futuro] amanhã."],
            ["no", "A prova realizará-[se|e|depois de futuro] amanhã."],
          ],
          p: [
            ["realizar-se-á", "O verbo se abre entre “realizar” e “á”. O pronome entra no corte, com dois hifens."],
            ["se realizará", "Há sujeito antes, então o pronome não abre a oração."],
            ["realizará-se", "A única proibida das três."],
          ],
          m: "“Realizará a prova amanhã” com pronome fica só “Realizar-se-á a prova amanhã”. Sem sujeito na frente, a próclise desaparece como opção.",
        },
        {
          f: "[Tornar|v|abre a oração]-[se|p|pron.]-[á|v|futuro] obsoleto quem não atuar nas redes sociais.",
          fonte: "Alternativa correta da VUNESP, TJ-SP, Escrevente, 2024",
          p: [
            ["Tornar...á", "Futuro do presente de “tornar-se”, na primeira posição."],
            ["quem não atuar", "É o sujeito, só que está depois. Não ajuda o pronome a ficar antes."],
          ],
          m: "“Quem não atuar nas redes se tornará obsoleto” troca a ordem e libera a próclise.",
        },
        {
          f: "A universidade e o mundo todo [lembrar|v|verbo]-[se|p|pron.]-[ão|v|futuro] de Stephen Hawking.",
          fonte: "Alternativa correta da VUNESP, TJ-SP, Escrevente, 2025 (reduzida)",
          p: [
            ["A universidade e o mundo todo", "Sujeito composto e expresso, sem atrativo."],
            ["lembrar-se-ão", "A banca usou a mesóclise como opção, não como obrigação. “Se lembrarão” também serviria."],
          ],
        },
        {
          f: [
            ["no", "Não realizar-[se|e|há atrativo]-á a audiência."],
            ["ok", "[Não|a|negativa|1] [se|p|pronome] [realizará|v|futuro] a audiência."],
          ],
          p: [
            ["Não", "O atrativo é a primeira pergunta. Responde antes do tempo do verbo."],
            ["se realizará", "Próclise com futuro. Combinação perfeitamente normal."],
          ],
        },
        {
          f: "[Dar|v|verbo]-[lhe|p|pron.]-[ia|v|futuro] o livro, se ele viesse.",
          p: [
            ["Dar...ia", "Futuro do pretérito, “daria”. A terminação “ia” também é separável."],
            ["lhe", "Dar algo a alguém. É o objeto indireto."],
          ],
          m: "“Eu lhe daria o livro” é a versão com sujeito, muito mais comum e igualmente certa.",
        },
        {
          f: "[Fá|v|fazer]-[lo|p|pron.]-[ei|v|futuro] amanhã cedo.",
          p: [
            ["Fá-lo-ei", "Veio de “farei + o”. O corte é feito em “far”, o “r” cai, “o” vira “lo” e o “a” ganha acento."],
          ],
          m: "“Trá-lo-ia” (traria + o) e “di-lo-ei” (direi + o) seguem o mesmo caminho.",
        },
        {
          f: "[Se|a|conjunção|2] eu [lhe|p|pronome] [disser|v|futuro do subjuntivo] a verdade, ele entenderá.",
          p: [
            ["disser", "É futuro, mas do subjuntivo. Mesóclise não se aplica a ele."],
            ["Se", "Esse tempo quase sempre vem com “se” ou “quando”, que já atraem. Por isso é próclise."],
          ],
          mt: "Perceba:",
          m: "“futuro” sozinho é uma pista incompleta. Só os dois futuros do indicativo abrem espaço no meio.",
        },
      ],
      duvida: [
        "Mesóclise parece artificial. A banca aceita mesmo?",
        "Aceita. Em 2024 e em 2025, a alternativa correta do TJ-SP trazia mesóclise. Estranhar a forma não é motivo para eliminá-la. Primeiro confiro: futuro do indicativo e nenhum atrativo.",
      ],
    },
  ],
};

/* ================================================================== */
export const grupoEnclise: GrupoT = {
  id: "enclise",
  titulo: "Ênclise: o verbo vem primeiro",
  curto: "Ênclise",
  intro:
    "Em todos os casos daqui, a oração ou o trecho recomeça no verbo. Como o pronome átono não pode ocupar a primeira posição, ele vai para depois.",
  casos: [
    {
      id: "verbo-abre",
      titulo: "O verbo abre a oração",
      oque:
        "Se a primeira palavra da oração é o verbo e ele não está no futuro, o pronome fica depois, com hífen.",
      corrige: [
        [
          "automaticamente o pronome ficará após o verbo",
          "o pronome fica após o verbo, desde que ele não esteja no futuro",
          "Com futuro, o verbo pode abrir a oração, mas a posição passa a ser a mesóclise.",
        ],
      ],
      ex: [
        {
          f: "[Avisaram|v|abre a oração]-[me|p|pronome] que todos gostaram do bolo.",
          p: [
            ["Avisaram", "Primeira palavra, no pretérito perfeito."],
            ["me", "Vai para depois. Quem avisou? O sujeito é indeterminado e não aparece."],
          ],
          m: "“Avisarão-me” estaria errado. Com o verbo no futuro, é “Avisar-me-ão”. A diferença de escrita entre “avisaram” e “avisarão” muda a posição do pronome.",
        },
        {
          f: "[Escolheu|v|abre a oração]-[se|p|pronome] Branca de Neve para ser o primeiro longa-metragem de animação da Disney.",
          fonte: "Alternativa correta da VUNESP, TJ-SP, Escrevente, 2023 (reduzida)",
          p: [
            ["Escolheu", "Verbo na abertura."],
            ["se", "Apassivador: Branca de Neve foi escolhida."],
          ],
        },
        {
          f: "[Odiava|v|abre a oração]-[os|p|pronome]! [Tratava|v|abre a oração]-[a|p|pronome] bem.",
          fonte: "Alternativa correta da VUNESP, TJ-SP, Escrevente, 2024 (reduzida)",
          p: [
            ["Odiava-os", "“Os” retoma “os filhos”. Começa com verbo."],
            ["Tratava-a", "“A” retoma “a lata”. Outra oração, outro verbo no início."],
          ],
          m: "“Os odiava!” e “A tratava bem” eram as concorrentes. O pronome certo, no lugar proibido.",
        },
        {
          f: "[Trata|v|abre a oração]-[se|p|pronome] da melhora mais longa desde a recessão.",
          fonte: "Do texto da prova VUNESP, TJ-SP, Escrevente, 2023 (reduzido)",
          p: [
            ["Trata-se", "Abre a frase e tem sujeito indeterminado. Fica sempre no singular."],
          ],
          m: "“Não se trata” leva próclise pela negativa. As duas formas aparecem no mesmo texto, sem contradição.",
        },
        {
          f: "[Tendo|v|gerúndio auxiliar]-[me|p|pronome] [referido|v|particípio] a Deus, recorri à frase.",
          p: [
            ["Tendo", "Quem abre a oração é o auxiliar, no gerúndio."],
            ["me", "Encosta em “tendo”, nunca em “referido”."],
          ],
          mt: "Perceba:",
          m: "é a correção da alternativa A do TJ-SP 2018. O pronome só andou uma casa para a esquerda.",
        },
      ],
    },
    {
      id: "depois-de-pausa",
      titulo: "O verbo recomeça a oração depois de uma pausa",
      curto: "Verbo depois de pausa",
      oque:
        "Depois de vírgula, ponto e vírgula, dois-pontos ou travessão, se o verbo vem logo em seguida, a posição normal é a ênclise.",
      regra: [
        "**O que conferir:** a vírgula pode ter encerrado uma oração, isolado um adjunto ou fechado um encaixe. Nos três casos, o pronome não pode ser a primeira palavra depois dela, a menos que haja um conectivo comandando o verbo.",
      ],
      ex: [
        {
          f: "Se passar no vestibular em outra cidade, [mudo|v|abre a principal]-[me|p|pronome] no mesmo instante.",
          p: [
            ["Se passar ... cidade", "Oração condicional, que veio antes."],
            ["mudo", "Verbo da oração principal, logo depois da vírgula."],
            ["me", "Ênclise. O “se” do começo comanda “passar”, não “mudo”."],
          ],
          m: "na ordem direta, “Mudo-me no mesmo instante se passar no vestibular”. Continua ênclise, agora porque abre a frase.",
        },
        {
          f: "Hoje, [reuniram|v|depois da pausa]-[se|p|pronome] os conselheiros.",
          p: [
            ["Hoje,", "Advérbio isolado. Sem a vírgula, atrairia: “Hoje se reuniram os conselheiros”."],
            ["reuniram-se", "O sujeito “os conselheiros” ficou no fim."],
          ],
        },
        {
          f: "Ela chegou cedo, [sentou|v|nova oração]-[se|p|pronome] e abriu a prova.",
          p: [
            ["sentou", "Segunda oração de uma sequência. O sujeito “ela” ficou subentendido, e o verbo assumiu o início."],
            ["se", "Ênclise."],
          ],
          m: "“Ela se sentou” aceitaria próclise. O que mudou foi repetir o sujeito antes do verbo.",
        },
        {
          f: "Terminada a sessão, [retiraram|v|abre a principal]-[se|p|pronome] todos.",
          p: [
            ["Terminada a sessão", "Oração reduzida de particípio. Equivale a “Quando a sessão terminou”."],
            ["todos", "É indefinido, mas está depois do verbo. Para atrair, precisaria vir antes."],
          ],
          m: "“Terminada a sessão, todos se retiraram”. A mesma palavra, agora antes do verbo, atrai.",
        },
        {
          f: "O laudo, segundo o perito, [perdeu|v|depois do encaixe]-[se|p|pronome] na mudança.",
          p: [
            ["segundo o perito", "Encaixe entre vírgulas."],
            ["perdeu-se", "Há pausa logo antes do verbo e nenhum conectivo. A ênclise é a escolha segura."],
          ],
          m: "“O laudo que, segundo o perito, se perdeu” leva próclise. Entrou um “que”, que comanda o verbo por cima do encaixe.",
        },
        {
          f: "Só peço uma coisa: [deixe|v|depois de dois-pontos]-[me|p|pronome] terminar.",
          p: [
            ["Só peço uma coisa", "Oração completa antes dos dois-pontos."],
            ["deixe-me", "Nova oração, aberta por verbo. Os dois-pontos valem como pausa forte."],
          ],
        },
      ],
    },
    {
      id: "gerundio-sem-em",
      titulo: "Gerúndio sem “em” e sem atrativo",
      curto: "Gerúndio sem “em”",
      oque:
        "Quando o gerúndio abre uma oração reduzida, o pronome vem depois dele: “deixando-lhes”, “sabendo-se”.",
      ex: [
        {
          f: "Não quis saber o que aconteceu, [fazendo|v|gerúndio]-[se|p|pronome] de despreocupada.",
          p: [
            ["Fazendo", "Gerúndio sem preposição antes, abrindo a oração depois da vírgula."],
            ["se", "Vai para depois do verbo."],
            ["Não", "Comanda “quis”. Não alcança “fazendo”, que está em outra oração."],
          ],
          mt: "Ajuste no exemplo:",
          m: "acrescentei a vírgula antes de “fazendo-se”. Ela separa a oração reduzida, que indica o modo.",
        },
        {
          f: "Escolheu-se o filme, [sabendo|v|gerúndio]-[se|p|pronome] que não poderia haver erro.",
          fonte: "Adaptado da alternativa correta da VUNESP, TJ-SP, Escrevente, 2023",
          p: [
            ["sabendo-se", "“Sabia-se que”. O gerúndio abre a segunda oração."],
          ],
        },
        {
          f: "Era uma inspiração para milhões de pessoas, [deixando|v|gerúndio]-[lhes|p|pronome] um legado indelével.",
          fonte: "Alternativa correta da VUNESP, TJ-SP, Escrevente, 2025 (reduzida)",
          p: [
            ["deixando", "Gerúndio depois da vírgula."],
            ["lhes", "Deixar um legado a elas. É objeto indireto, por isso não pode ser “as” nem “nas”."],
          ],
        },
        {
          f: "[Não|a|negativa|1] [se|p|pronome] [fazendo|v|gerúndio] de rogado, aceitou o convite.",
          p: [
            ["Não", "Agora a negativa está na mesma oração do gerúndio e atrai."],
            ["se fazendo", "Próclise."],
          ],
          m: "compare com o exemplo 1, em que o “não” estava em outra oração e não puxava nada.",
        },
        {
          f: [
            ["no", "Saiu da sala, [me|e|depois de pausa] deixando preocupado."],
            ["ok", "Saiu da sala, [deixando|v|gerúndio]-[me|p|pronome] preocupado."],
          ],
          p: [
            ["me deixando", "É a ordem da fala. Na norma-padrão, o pronome não abre a oração reduzida."],
            ["deixando-me", "O “me” é objeto direto, e “preocupado” é a característica atribuída a ele."],
          ],
        },
        {
          f: "[Em|a|preposição|1] [se|p|pronome] [fazendo|v|gerúndio] silêncio, eu começo.",
          p: [
            ["Em", "É a única preposição que desfaz a ênclise do gerúndio."],
          ],
          m: "sem o “em”, “Fazendo-se silêncio, eu começo”.",
        },
      ],
    },
    {
      id: "imperativo",
      titulo: "Imperativo afirmativo",
      oque:
        "Ordem ou pedido afirmativo que começa pelo verbo leva o pronome depois. Se a ordem é negativa, volta a próclise.",
      ex: [
        {
          f: "[Sirvamo|v|servir]-[nos|p|pronome] da linguagem para quaisquer efeitos.",
          fonte: "Alternativa correta da VUNESP, TJ-SP, Escrevente, 2018 (reduzida)",
          p: [
            ["Sirvamo", "Era “sirvamos”. O “s” cai diante de “nos”."],
            ["nos", "“Servir-se de” quer dizer usar."],
          ],
          m: "“Não nos sirvamos” recupera o “s”, porque o pronome saiu de trás.",
        },
        {
          f: "João e Maria, [casem|v|imperativo]-[se|p|pronome] logo.",
          p: [
            ["João e Maria", "É vocativo, um chamamento isolado por vírgula. Não é sujeito."],
            ["casem-se", "O verbo abre a ordem depois da pausa."],
          ],
        },
        {
          f: "[Não|a|negativa|1] [se|p|pronome] [casem|v|imperativo] tão cedo.",
          p: [
            ["Não", "A ordem virou proibição. O pronome vai para antes do verbo."],
          ],
        },
        {
          f: [
            ["no", "[Me|e|abre a oração] passe o processo, por favor."],
            ["ok", "[Passe|v|imperativo]-[me|p|pronome] o processo, por favor."],
          ],
          p: [
            ["Me passe", "Pedido comum na fala. Em norma-padrão, abre a oração com átono."],
            ["Passe-me", "Quem passa, passa algo a alguém. “Me” é objeto indireto."],
          ],
        },
        {
          f: "Se tiver dúvida, [consulte|v|imperativo]-[o|p|pronome] sem receio.",
          p: [
            ["consulte", "Verbo logo depois da vírgula."],
            ["o", "“Consulte o professor”. Como “consulte” termina em vogal oral, o pronome fica “o”, sem “l” nem “n”."],
          ],
        },
        {
          f: "[Por favor|n|isolado], [sente|v|imperativo]-[se|p|pronome].",
          p: [
            ["Por favor", "Fórmula de cortesia isolada. Não atrai."],
            ["sente-se", "Ênclise."],
          ],
        },
      ],
    },
  ],
};

/* ================================================================== */
export const grupoFacultativo: GrupoT = {
  id: "duas-posicoes",
  titulo: "Quando as duas posições valem",
  curto: "Posição facultativa",
  intro:
    "Facultativo não quer dizer “tanto faz sempre”. Quer dizer que, naquela estrutura, próclise e ênclise estão certas e o sentido não muda. As três proibições continuam valendo.",
  figura: <FigDuas />,
  casos: [
    {
      id: "sujeito-expresso",
      titulo: "Sujeito expresso antes do verbo, sem atrativo",
      curto: "Sujeito expresso",
      oque:
        "Se o sujeito é um substantivo comum, um nome próprio ou um pronome reto e vem logo antes do verbo, o pronome átono pode ficar antes ou depois.",
      regra: [
        "**O que as gramáticas dizem:** Rocha Lima trata a ênclise como posição normal e admite a próclise por gosto. Celso Cunha observa que o Brasil prefere a próclise. A VUNESP já deu gabarito nas duas formas.",
      ],
      corrige: [
        [
          "não deve ter nenhum pronome, adjetivo, palavras negativas que atraem",
          "não deve haver advérbio, palavra negativa, pronome atrativo nem conjunção subordinativa",
          "Adjetivo não atrai pronome. O nome que faltava ali era “advérbio”.",
        ],
      ],
      ex: [
        {
          f: [
            ["fac", "[As unidades habitacionais|s|sujeito] [se|p|pronome] [tornaram|v|verbo] mais compactas."],
            ["fac", "[As unidades habitacionais|s|sujeito] [tornaram|v|verbo]-[se|p|pronome] mais compactas."],
          ],
          p: [
            ["As unidades habitacionais", "Sujeito com núcleo substantivo (“unidades”). “Habitacionais” é adjetivo e não interfere."],
            ["se", "Livre para as duas posições."],
            ["tornaram", "Está no passado. Se fosse “tornarão”, a segunda forma cairia."],
          ],
        },
        {
          f: "[Os dados do IR e do PIB|s|sujeito] [mostram|v|verbo]-[se|p|pronome] chocantes, pois revelam contrastes.",
          fonte: "Alternativa correta da VUNESP, Mogi das Cruzes, 2018 (reduzida)",
          p: [
            ["Os dados do IR e do PIB", "Sujeito longo, sem atrativo."],
            ["mostram-se", "A banca escolheu a ênclise. “Se mostram” também estaria certo."],
          ],
        },
        {
          f: "[Ela|s|sujeito] [convida|v|verbo]-[nos|p|pronome] a refletir a respeito do valor positivo das perdas.",
          fonte: "Alternativa correta da VUNESP, Câmara de Dois Córregos, 2018",
          p: [
            ["Ela", "Pronome pessoal reto não atrai."],
            ["convida-nos", "“Ela nos convida” é a forma mais comum no Brasil e igualmente correta."],
          ],
        },
        {
          f: "Então, [eu|s|sujeito] [o|p|pronome] [acertei|v|verbo] com uma chinelada!",
          fonte: "Alternativa correta da VUNESP, TCE-SP, 2017",
          p: [
            ["eu", "Pronome reto como sujeito."],
            ["o acertei", "Desta vez a banca escolheu a próclise."],
            ["Então,", "É advérbio, mas está isolado por vírgula e longe do verbo."],
          ],
        },
        {
          f: [
            ["fac", "[O fantasma|s|sujeito] [pôs|v|verbo]-[se|p|pronome] a fumar sem parar."],
            ["fac", "[O fantasma|s|sujeito] [se|p|pronome] [pôs|v|verbo] a fumar sem parar."],
          ],
          fonte: "A primeira é da alternativa correta da VUNESP, TJ-SP, Oficial de Justiça, 2023",
          p: [
            ["pôs-se a", "Significa “começou a”. O pronome pertence a “pôr”, não a “fumar”."],
          ],
        },
        {
          f: [
            ["no", "[Ninguém|a|atrai] queixou-[se|e|devia vir antes] do barulho."],
            ["ok", "[Ninguém|a|negativa|1] [se|p|pronome] [queixou|v|verbo] do barulho."],
          ],
          p: [
            ["Ninguém", "É sujeito expresso, então a pista estava presente. Mesmo assim a conclusão falha, porque o sujeito é uma palavra negativa."],
          ],
          mt: "Perceba:",
          m: "a condição tem duas partes: sujeito expresso **e** nenhum atrativo. Uma sem a outra não libera as duas posições.",
        },
      ],
    },
    {
      id: "coordenativas",
      titulo: "Depois de conjunção coordenativa",
      oque:
        "“E, mas, porém, contudo, logo, pois” ligam orações independentes. Elas não obrigam a próclise, mas dão apoio suficiente para que o pronome fique antes do verbo.",
      regra: [
        "**Duas exceções que atraem:** “nem”, porque é negativa, e as alternativas em par (“ou… ou”, “ora… ora”), em que Cunha e Cintra indicam próclise.",
      ],
      ex: [
        {
          f: [
            ["fac", "Ela chegou [e|k|coordenativa] [se|p|pronome] [sentou|v|verbo] na primeira fila."],
            ["fac", "Ela chegou [e|k|coordenativa] [sentou|v|verbo]-[se|p|pronome] na primeira fila."],
          ],
          p: [
            ["e", "Soma duas ações. Não subordina, por isso não obriga."],
            ["se", "Depois de “e”, sem vírgula, as duas posições estão certas."],
          ],
          m: "“Quando ela se sentou” perde a liberdade. “Quando” é subordinativa.",
        },
        {
          f: [
            ["fac", "Queria correr, [porém|k|coordenativa] [me|p|pronome] [faltava|v|verbo] ânimo."],
            ["fac", "Queria correr, [porém|k|coordenativa] [faltava|v|verbo]-[me|p|pronome] ânimo."],
          ],
          p: [
            ["porém", "Adversativa. Indica contraste e não atrai."],
            ["me", "“Faltava ânimo a mim”. “Ânimo” é o sujeito."],
          ],
          mt: "Ajuste no exemplo:",
          m: "no caderno estava “Vou correr, porém me faltava ânimo”. Os tempos não combinavam, então usei “Queria correr”.",
        },
        {
          f: "Rita não disse mais nada, mas [provavelmente|a|advérbio|1] [o|p|pronome] [retomará|v|futuro] em outras conversas.",
          fonte: "Alternativa correta da VUNESP, TJ-SP, Contador, 2025 (reduzida)",
          p: [
            ["mas", "Não é ele quem decide."],
            ["provavelmente", "É advérbio sem pausa. Obriga a próclise."],
            ["o retomará", "“O” retoma “o assunto”."],
          ],
          mt: "Perceba:",
          m: "depois da coordenativa pode haver outro atrativo. Leio até o verbo antes de concluir que as duas posições valem.",
        },
        {
          f: "[Ou|a|alternativa|1] [se|p|pronome] [estuda|v|verbo], [ou|a|alternativa|4] [se|p|pronome] [trabalha|v|verbo].",
          p: [
            ["Ou ... ou", "Coordenativas, porém em par. A tradição pede próclise nas duas orações."],
          ],
        },
        {
          f: "Não me ligou [nem|a|negativa|1] [me|p|pronome] [escreveu|v|verbo].",
          p: [
            ["nem", "Vale por “e não”. A metade negativa atrai."],
          ],
        },
        {
          f: "Estudou pouco e, no fim, [saiu|v|depois da pausa]-[se|p|pronome] bem.",
          p: [
            ["e", "Está longe do verbo, separado por um adjunto entre vírgulas."],
            ["saiu-se", "Depois da pausa, a ênclise é a posição segura."],
          ],
        },
      ],
    },
    {
      id: "infinitivo",
      titulo: "Infinitivo sem flexão, mesmo com “não” ou preposição",
      curto: "Infinitivo",
      oque:
        "Infinitivo é a forma em “-ar, -er, -ir”. Quando ele não está flexionado, próclise e ênclise valem, ainda que exista preposição ou negação antes.",
      regra: [
        "**Exceção 1:** preposição “a” + pronome {p:o, a, os, as}. Só ênclise: “começou a imitá-la”. O encontro “a a imitar” é rejeitado.",
        "**Exceção 2:** infinitivo flexionado (“se acharem, nos trazerem”) com preposição. A próclise é a forma consagrada.",
      ],
      corrige: [
        [
          "facultativo quando a preposição que rege o verbo for “A”; obrigatória a ênclise com outra preposição",
          "facultativo com qualquer preposição; a restrição está justamente no “a” seguido de o/a/os/as",
          "A regra estava invertida. Com “para”, “de” e “sem”, as duas posições valem.",
        ],
      ],
      ex: [
        {
          f: [
            ["fac", "Foi bem no teste [de|r|preposição] [se|p|pronome] [reconhecer|v|infinitivo] no espelho."],
            ["fac", "Foi bem no teste [de|r|preposição] [reconhecer|v|infinitivo]-[se|p|pronome] no espelho."],
          ],
          fonte: "Adaptado da VUNESP, São José dos Campos, 2022: só o infinitivo admitia a troca de posição",
          p: [
            ["de", "Preposição não atrai nem proíbe."],
            ["reconhecer", "Infinitivo sem flexão. Aceita as duas."],
          ],
          m: "nas outras alternativas havia “que”, “quando” e “não” com verbo conjugado. Ali o pronome estava preso.",
        },
        {
          f: [
            ["fac", "Calei-me [para|r|preposição] [não|n|negativa] [magoá|v|infinitivo]-[lo|p|pronome]."],
            ["fac", "Calei-me [para|r|preposição] [não|n|negativa] [o|p|pronome] [magoar|v|infinitivo]."],
          ],
          fonte: "Primeira forma: exemplo de Cegalla",
          p: [
            ["não", "Com verbo conjugado, atrairia. Com infinitivo, a ênclise continua possível."],
            ["magoá-lo", "“Magoar + o” perde o “r”, e o pronome vira “lo”."],
          ],
          m: "“Eu não magoei-o” está errado, porque “magoei” é verbo conjugado. A liberdade é do infinitivo, não do “não”.",
        },
        {
          f: [
            ["fac", "Corri [para|r|preposição] [defendê|v|infinitivo]-[lo|p|pronome]."],
            ["fac", "Corri [para|r|preposição] [o|p|pronome] [defender|v|infinitivo]."],
          ],
          fonte: "Exemplos de Cegalla",
          p: [
            ["para", "Indica finalidade."],
            ["o defender", "Atenção para não ler “para o defender” como artigo + verbo. “O” é “ele”."],
          ],
        },
        {
          f: [
            ["ok", "Logo os outros começaram [a|r|preposição] [imitá|v|infinitivo]-[la|p|pronome]."],
            ["no", "Logo os outros começaram a [a|e|encontro de dois “a”] imitar."],
          ],
          fonte: "Primeira forma: exemplo de Cunha e Cintra",
          p: [
            ["a imitá-la", "Preposição “a” seguida de pronome “a”. Só a ênclise."],
            ["a a imitar", "Dois “a” seguidos, um preposição e outro pronome. A tradição evita."],
          ],
          m: "“começaram a me imitar” e “a imitar-me” valem as duas, pois “me” não colide com a preposição.",
        },
        {
          f: "[Por|r|preposição] [se|p|pronome] [acharem|v|infinitivo flexionado] infalíveis, erraram.",
          p: [
            ["acharem", "Tem terminação de plural (“eles acharem”). É infinitivo flexionado."],
            ["se", "Aqui a próclise é a forma consagrada. “Por acharem-se” não é a escolha para prova."],
          ],
          m: "“Por se achar infalível, errou” ou “por achar-se infalível”. Sem flexão, a liberdade volta.",
        },
        {
          f: [
            ["fac", "É preciso [se|p|pronome] [preparar|v|infinitivo] bem."],
            ["fac", "É preciso [preparar|v|infinitivo]-[se|p|pronome] bem."],
          ],
          p: [
            ["preparar", "Infinitivo que funciona como sujeito: “isso é preciso”."],
            ["se", "A ênclise é a preferida nas gramáticas. As duas são aceitas."],
          ],
        },
      ],
    },
  ],
};

/* ================================================================== */
export const grupoLocucao: GrupoT = {
  id: "locucao-verbal",
  titulo: "Locução verbal: três lugares possíveis",
  curto: "Locução verbal",
  intro:
    "Locução verbal é um auxiliar mais um verbo principal (“deve fazer”, “está fazendo”, “tinha feito”). Agora há três lugares: antes do auxiliar, entre os dois e depois do principal. Preciso saber duas coisas: há atrativo? O principal é particípio?",
  figura: <FigLocucao />,
  casos: [
    {
      id: "loc-inf-ger-sem",
      titulo: "Principal no infinitivo ou no gerúndio, sem atrativo",
      curto: "Infinitivo/gerúndio sem atrativo",
      oque:
        "É a situação mais livre. O pronome cabe antes do auxiliar (se houver sujeito na frente), logo depois do auxiliar ou depois do principal.",
      regra: [
        "**Sobre o hífen:** a gramática tradicional escreve “deve-se fazer”, com o pronome preso ao auxiliar. No uso brasileiro, ele aparece solto antes do principal (“deve se fazer”). A VUNESP já usou essa forma em alternativa correta, no IPSM 2018.",
      ],
      corrige: [
        [
          "Será obrigatório o uso da ênclise: “Queria casar-me com você”",
          "“Queria casar-me”, “queria-me casar” e “queria me casar” valem",
          "É locução verbal sem atrativo. A ênclise é uma das opções, não a única.",
        ],
      ],
      ex: [
        {
          f: [
            ["fac", "Eu [lhe|p|pronome] [quero|v|auxiliar] [falar|v|principal]."],
            ["fac", "Eu [quero|v|auxiliar]-[lhe|p|pronome] [falar|v|principal]."],
            ["fac", "Eu [quero|v|auxiliar] [falar|v|principal]-[lhe|p|pronome]."],
          ],
          fonte: "Exemplos de Bechara",
          p: [
            ["lhe quero falar", "Possível porque “Eu” ocupa o início."],
            ["quero-lhe falar", "O pronome se apoia no auxiliar."],
            ["quero falar-lhe", "O pronome se apoia no principal. É a forma que nunca dá problema com infinitivo e gerúndio."],
          ],
          m: "tire o “Eu” e a primeira cai: “Lhe quero falar” abre a oração com pronome.",
        },
        {
          f: [
            ["ok", "[Pode|v|auxiliar]-[se|p|pronome] [constatar|v|principal] que o mercado melhorou."],
            ["no", "[Se|e|abre a oração] pode constatar que o mercado melhorou."],
          ],
          fonte: "Primeira forma: do texto da prova VUNESP, TJ-SP, 2023 (reduzido)",
          p: [
            ["Pode-se constatar", "Auxiliar na abertura. O pronome fica depois dele."],
            ["Pode constatar-se", "Também vale, com o pronome no principal."],
          ],
        },
        {
          f: [
            ["fac", "Fui [dizer|v|principal]-[te|p|pronome] a história."],
            ["fac", "Fui [te|p|pronome] [dizer|v|principal] a história."],
          ],
          p: [
            ["Fui dizer", "Locução com “ir” + infinitivo. Não há preposição “a” nenhuma entre eles."],
            ["te", "O caderno explicava a liberdade pela preposição. O motivo é a locução sem atrativo."],
          ],
        },
        {
          f: [
            ["fac", "Nos últimos anos, a automação [vem|v|auxiliar] [se|p|pronome] [acelerando|v|principal] nas empresas."],
            ["fac", "Nos últimos anos, a automação [vem|v|auxiliar] [acelerando|v|principal]-[se|p|pronome] nas empresas."],
          ],
          fonte: "Primeira forma: frase usada pela VUNESP em alternativa correta de concordância, IPSM, 2018 (reduzida)",
          p: [
            ["vem se acelerando", "Pronome solto antes do gerúndio, sem hífen. É a prova de que a banca escreve assim."],
            ["acelerando-se", "Forma tradicional, também correta."],
          ],
        },
        {
          f: [
            ["no", "Deveria-[se|e|depois de futuro] fazer uma perícia."],
            ["ok", "[Dever|v|auxiliar]-[se|p|pron.]-[ia|v|futuro] [fazer|v|principal] uma perícia."],
            ["ok", "[Deveria|v|auxiliar] [fazer|v|principal]-[se|p|pronome] uma perícia."],
          ],
          p: [
            ["Deveria-se", "“Deve-se” é certo, mas “deveria-se” não. O auxiliar passou para o futuro do pretérito."],
            ["Deveria fazer-se", "Pôr o pronome no infinitivo contorna o problema sem mesóclise."],
          ],
        },
        {
          f: [
            ["fac", "Queria [casar|v|principal]-[me|p|pronome] com você."],
            ["fac", "Queria [me|p|pronome] [casar|v|principal] com você."],
          ],
          p: [
            ["Queria casar", "Só há uma pessoa querendo e casando. O conjunto se comporta como locução."],
          ],
        },
      ],
    },
    {
      id: "loc-inf-ger-com",
      titulo: "Principal no infinitivo ou no gerúndio, com atrativo",
      curto: "Infinitivo/gerúndio com atrativo",
      oque:
        "O atrativo puxa o pronome para antes do auxiliar. A outra saída é deixá-lo no fim, preso ao principal. O que a norma tradicional rejeita é o hífen no meio.",
      ex: [
        {
          f: [
            ["ok", "[Não|a|negativa|1] [se|p|pronome] [deve fazer|v|locução] isso."],
            ["ok", "Não [deve|v|auxiliar] [fazer|v|principal]-[se|p|pronome] isso."],
            ["no", "Não deve-[se|e|preso ao auxiliar] fazer isso."],
          ],
          p: [
            ["Não se deve fazer", "O “não” puxou o pronome para o começo da locução."],
            ["Não deve fazer-se", "O infinitivo sempre aceita ênclise, mesmo com atrativo."],
            ["Não deve-se fazer", "É o erro clássico, reprovado pela VUNESP no TCE-SP 2017."],
          ],
          m: "“Deve-se fazer isso” está certo. O mesmo “deve-se” que errei com o “não” volta a valer sem ele.",
        },
        {
          f: "[Como|k|conjunção] [não|k|negativa] [podia|v|auxiliar] [casar|v|principal]-[se|p|pronome] com Lurdinha, o fantasma fumava.",
          fonte: "Alternativa correta da VUNESP, TJ-SP, Oficial de Justiça, 2023 (adaptada)",
          p: [
            ["Como não", "Há dois atrativos. Muita gente elimina a alternativa por causa deles."],
            ["casar-se", "O pronome está no infinitivo, e essa posição continua permitida."],
          ],
          m: "“Como não se podia casar” também estaria certo. “Como não podia-se casar”, não.",
        },
        {
          f: [
            ["ok", "Isto é tudo [que|a|relativo|1] [lhe|p|pronome] [posso dizer|v|locução]."],
            ["ok", "Isto é tudo que [posso|v|auxiliar] [dizer|v|principal]-[lhe|p|pronome]."],
            ["no", "Isto é tudo que posso-[lhe|e|preso ao auxiliar] dizer."],
          ],
          p: [
            ["que", "Relativo. Abre a oração e atrai."],
            ["lhe", "Dizer algo a ele. Nas duas formas certas, a função é a mesma."],
          ],
        },
        {
          f: [
            ["ok", "São autores [que|a|relativo|1] [se|p|pronome] [vêm destacando|v|locução]."],
            ["ok", "São autores que [vêm|v|auxiliar] [destacando|v|principal]-[se|p|pronome]."],
            ["no", "São autores que vêm-[se|e|preso ao auxiliar] destacando."],
          ],
          p: [
            ["destacando", "Com gerúndio, as posições são as mesmas do infinitivo."],
          ],
        },
        {
          f: [
            ["no", "Quando estava-[me|e|preso ao auxiliar] preparando, a luz acabou."],
            ["ok", "[Quando|a|conjunção|1] [me|p|pronome] [estava preparando|v|locução], a luz acabou."],
          ],
          p: [
            ["Quando", "Subordinativa de tempo. Atrai."],
            ["estava-me", "Sem o “quando”, “Estava-me preparando” estaria correto."],
          ],
        },
      ],
      duvida: [
        "E “não deve se fazer isso”, solto e sem hífen?",
        "É frequente no Brasil, e Celso Cunha registra a próclise ao principal como característica nossa. Não encontrei gabarito da VUNESP que a condene nem que a escolha quando há atrativo. Se aparecer, procuro primeiro uma alternativa com “não se deve fazer”, que ninguém discute.",
      ],
      prova: {
        fonte: "VUNESP, TJ-SP, Oficial de Justiça, 2023",
        enunciado: "Assinale a alternativa em que a colocação pronominal está em conformidade com a norma-padrão.",
        alts: [
          ["A", "Como não [podia|v|auxiliar] [casar|v|principal]-[se|p|pronome] com Lurdinha, o fantasma [pôs|v|verbo]-[se|p|pronome] a fumar sem parar.", "No primeiro, ênclise ao infinitivo. No segundo, sujeito expresso sem atrativo.", true],
          ["B", "[Certamente|a|advérbio] tratava-[se|e|devia vir antes] de um fantasma antiquado, [que|a|relativo] interessava-[se|e|devia vir antes] em ver as moças.", "Advérbio e relativo ignorados."],
          ["C", "Tendo verificado-[se|e|depois de particípio] um doloroso acidente no seu mundo, os fantasmas abstiveram-se do cigarro.", "Ênclise a particípio. “Tendo-se verificado”. A segunda parte está certa."],
          ["D", "O fantasma se dedicava a assistir às rotinas das moças, sem imaginar que apaixonaria-[se|e|depois de futuro] por Lurdinha.", "Futuro com ênclise e “que” ignorado."],
          ["E", "[Se|e|abre a oração] invisibilizava o fantasma e ficava rotineiramente a espiar as moças…", "Pronome no início da frase."],
        ],
      },
    },
    {
      id: "loc-part-sem",
      titulo: "Principal no particípio, sem atrativo",
      curto: "Particípio sem atrativo",
      oque:
        "O último lugar está fechado, pois particípio não aceita pronome depois. Sobram o auxiliar por trás e, com sujeito expresso, o auxiliar pela frente.",
      corrige: [
        [
          "Só poderá pôr o pronome no meio: “Ele se havia usado isso”",
          "o pronome fica antes ou depois do auxiliar, nunca depois do particípio",
          "O próprio exemplo trazia o pronome antes do auxiliar, e não no meio. As duas posições são aceitas quando há sujeito.",
        ],
      ],
      ex: [
        {
          f: [
            ["fac", "Os estudantes [se|p|pronome] [tinham|v|auxiliar] [manifestado|v|particípio] em massa."],
            ["fac", "Os estudantes [tinham|v|auxiliar]-[se|p|pronome] [manifestado|v|particípio] em massa."],
            ["fac", "Os estudantes [tinham|v|auxiliar] [se|p|pronome] [manifestado|v|particípio] em massa."],
            ["no", "Os estudantes tinham manifestado-[se|e|depois de particípio] em massa."],
          ],
          p: [
            ["tinham-se manifestado", "Forma tradicional."],
            ["tinham se manifestado", "Forma corrente no Brasil, sem hífen."],
            ["manifestado-se", "A única proibida."],
          ],
          m: "com “estavam manifestando”, a quarta forma seria “estavam manifestando-se”, correta. O particípio é que fecha a porta.",
        },
        {
          f: [
            ["fac", "Eu [lhe|p|pronome] [tenho|v|auxiliar] [falado|v|particípio] sobre isso."],
            ["fac", "Eu [tenho|v|auxiliar]-[lhe|p|pronome] [falado|v|particípio] sobre isso."],
          ],
          fonte: "Exemplos de Bechara (adaptados)",
          p: [
            ["lhe tenho", "O sujeito “Eu” permite a próclise."],
            ["tenho-lhe", "Ênclise ao auxiliar."],
          ],
        },
        {
          f: [
            ["ok", "[Havia|v|auxiliar]-[se|p|pronome] [perdido|v|particípio] a chave do arquivo."],
            ["no", "[Se|e|abre a oração] havia perdido a chave do arquivo."],
          ],
          p: [
            ["Havia-se perdido", "O auxiliar abre a frase. Só sobra a posição depois dele."],
          ],
          m: "“A chave se havia perdido” volta a ser possível, porque o sujeito foi para a frente.",
        },
        {
          f: [
            ["no", "Terá-[se|e|depois de futuro] concluído a obra em maio."],
            ["ok", "[Ter|v|auxiliar]-[se|p|pron.]-[á|v|futuro] [concluído|v|particípio] a obra em maio."],
          ],
          p: [
            ["Terá-se", "Auxiliar no futuro não aceita ênclise."],
            ["Ter-se-á concluído", "Mesóclise no auxiliar. O particípio fica intacto."],
          ],
        },
        {
          f: [
            ["fac", "A notícia [foi|v|auxiliar]-[lhe|p|pronome] [dada|v|particípio] ontem."],
            ["fac", "A notícia [lhe|p|pronome] [foi|v|auxiliar] [dada|v|particípio] ontem."],
          ],
          p: [
            ["foi dada", "Voz passiva com “ser”. A lógica é a mesma de “ter” e “haver”."],
            ["lhe", "Dar a notícia a ele."],
          ],
        },
      ],
    },
    {
      id: "loc-part-com",
      titulo: "Principal no particípio, com atrativo",
      curto: "Particípio com atrativo",
      oque:
        "É a situação mais fechada. O fim está proibido e o hífen no meio também. O pronome vai para antes do auxiliar, junto do atrativo.",
      ex: [
        {
          f: [
            ["ok", "[Não|a|negativa|1] [se|p|pronome] [havia usado|v|locução] isso."],
            ["no", "Não havia-[se|e|preso ao auxiliar] usado isso."],
            ["no", "Não havia usado-[se|e|depois de particípio] isso."],
          ],
          p: [
            ["Não se havia usado", "Única posição sem discussão."],
            ["havia-se", "Seria correta sem o “não”."],
            ["usado-se", "Seria errada com ou sem o “não”."],
          ],
        },
        {
          f: [
            ["no", "São versões orais, que teriam perdido-[se|e|depois de particípio] na névoa do tempo."],
            ["ok", "São versões orais, [que|a|relativo|1] [se|p|pronome] [teriam perdido|v|locução] na névoa do tempo."],
          ],
          fonte: "Distrator da VUNESP, TJ-SP, Escrevente, 2023 (reduzido)",
          p: [
            ["que", "Relativo. Retoma “versões”."],
            ["se teriam perdido", "O auxiliar está no futuro, mas o atrativo dispensa a mesóclise."],
          ],
        },
        {
          f: [
            ["no", "Já haviam-[me|e|preso ao auxiliar] avisado do prazo."],
            ["ok", "[Já|a|advérbio|1] [me|p|pronome] [haviam avisado|v|locução] do prazo."],
          ],
          p: [
            ["Já", "Advérbio sem pausa."],
            ["me haviam avisado", "Próclise ao auxiliar."],
          ],
          m: "“Haviam-me avisado do prazo” fica certo quando o “já” sai.",
        },
        {
          f: "[Nunca|a|negativa|1] [lhe|p|pronome] [foi dada|v|locução] a chance de explicar.",
          p: [
            ["Nunca", "Negativa de tempo."],
            ["lhe foi dada", "Passiva com atrativo. “A chance” é o sujeito, posposto."],
          ],
        },
        {
          f: "Este é o colega [a quem|a|relativo|1] [me|p|pronome] [havia referido|v|locução].",
          p: [
            ["a quem", "Relativo com a preposição exigida por “referir-se a”."],
            ["me havia referido", "“Que havia me referido” perde a preposição e enfraquece a colocação. Duas falhas em uma frase curta."],
          ],
        },
      ],
      duvida: [
        "Como memorizar as quatro situações sem decorar a tabela?",
        "Penso em portas. Particípio fecha a porta de trás. Atrativo fecha a porta do meio com hífen. Início de frase fecha a porta da frente. Vou fechando as que se aplicam e uso a que sobrar aberta.",
      ],
    },
    {
      id: "loc-preposicao",
      titulo: "Auxiliar + preposição + infinitivo",
      curto: "Com preposição no meio",
      oque:
        "Em “começar a”, “acabar de”, “deixar de”, “haver de”, existe uma preposição antes do infinitivo. Vale a regra do infinitivo solto: antes ou depois dele.",
      ex: [
        {
          f: [
            ["fac", "Ele começou [a|r|preposição] [se|p|pronome] [queixar|v|infinitivo] do barulho."],
            ["fac", "Ele começou [a|r|preposição] [queixar|v|infinitivo]-[se|p|pronome] do barulho."],
          ],
          p: [
            ["a", "Preposição. Como o pronome é “se”, não há choque de sons."],
            ["queixar", "Infinitivo sem flexão. Aceita as duas."],
          ],
          m: "com “a” e “o/a”, só a ênclise: “começou a procurá-lo”.",
        },
        {
          f: [
            ["fac", "Deixou [de|r|preposição] [o|p|pronome] [procurar|v|infinitivo]."],
            ["fac", "Deixou [de|r|preposição] [procurá|v|infinitivo]-[lo|p|pronome]."],
          ],
          p: [
            ["de o procurar", "Não se contrai em “do procurar”. “O” é pronome, não artigo."],
            ["procurá-lo", "Cai o “r” e entra o “l”."],
          ],
        },
        {
          f: [
            ["fac", "Hei [de|r|preposição] [lhe|p|pronome] [contar|v|infinitivo] tudo."],
            ["fac", "Hei [de|r|preposição] [contar|v|infinitivo]-[lhe|p|pronome] tudo."],
          ],
          p: [
            ["Hei de contar", "“Haver de” exprime decisão."],
            ["lhe", "Contar algo a alguém."],
          ],
        },
        {
          f: [
            ["fac", "Acabou [por|r|preposição] [se|p|pronome] [render|v|infinitivo]."],
            ["fac", "Acabou [por|r|preposição] [render|v|infinitivo]-[se|p|pronome]."],
          ],
          p: [
            ["por", "Preposição comum. Nenhuma restrição."],
          ],
        },
        {
          f: [
            ["ok", "Se soubesse, não continuaria [a|r|preposição] [lê|v|infinitivo]-[lo|p|pronome]."],
            ["no", "Se soubesse, não continuaria a [o|e|choque com “a”] ler."],
          ],
          fonte: "Primeira forma: Rui Barbosa, citado por Cunha e Cintra",
          p: [
            ["a lê-lo", "Preposição “a” com pronome “o”. Cunha e Cintra dizem que a ênclise é “de rigor”."],
            ["não", "Comanda “continuaria”, não o infinitivo."],
          ],
        },
      ],
    },
  ],
};

/* ================================================================== */
export const grupoSe: GrupoT = {
  id: "se-e-concordancia",
  titulo: "O “se” certo no lugar certo, com o verbo no número certo",
  curto: "O “se” e a concordância",
  casos: [
    {
      id: "se-passiva",
      titulo: "“Dedicam-se minutos” ou “dedica-se minutos”?",
      curto: "“Se” e concordância verbal",
      oque:
        "Isto não estava no caderno, mas aparece junto da colocação nas provas. O “se” pode indicar voz passiva, e então o verbo concorda. Ou pode indeterminar o sujeito, e então o verbo fica no singular.",
      regra: [
        "**O que observar:** o verbo pede preposição? Se não pede, o termo seguinte é o sujeito e manda no plural (“vendem-se casas”). Se pede, o termo com preposição não é sujeito, e o verbo fica no singular (“precisa-se de ajudantes”).",
      ],
      ex: [
        {
          f: "É fato que [se|p|apassivador] [dedicam|v|plural|2] [minutos|s|sujeito] dos telejornais ao Nobel.",
          p: [
            ["minutos", "“Minutos são dedicados”. É o sujeito, no plural."],
            ["dedicam", "Concorda com “minutos”. A posição do “se” não altera isso."],
          ],
          m: "“se dedica um minuto” fica no singular.",
        },
        {
          f: [
            ["no", "[Ouvia|e|devia ir ao plural]-se os [instrumentos|s|sujeito] da banda."],
            ["ok", "[Ouviam|v|plural|2]-[se|p|apassivador] os [instrumentos|s|sujeito] da banda."],
          ],
          fonte: "Distrator da VUNESP, TJ-SP, Escrevente, 2023 (reduzido)",
          p: [
            ["instrumentos", "“Os instrumentos eram ouvidos”. Sujeito plural, depois do verbo."],
            ["Ouviam-se", "A colocação já estava certa. O erro era só de número."],
          ],
        },
        {
          f: [
            ["no", "Subiram ao palco, onde se [resgatou|e|devia ir ao plural] os maiores [hits|s|sujeito]."],
            ["ok", "Subiram ao palco, onde [se|p|apassivador] [resgataram|v|plural|2] os maiores [hits|s|sujeito]."],
          ],
          fonte: "Distrator da VUNESP, TJ-SP, Escrevente, 2023 (reduzido)",
          p: [
            ["onde se", "Próclise correta, por causa do relativo."],
            ["resgataram", "“Os hits foram resgatados”."],
          ],
        },
        {
          f: "[Trata|v|singular]-[se|p|indeterminador] [de|r|preposição] casos isolados.",
          p: [
            ["de casos", "Vem com preposição, logo não é sujeito."],
            ["Trata-se", "Sempre no singular, mesmo com plural depois."],
          ],
          m: "“Tratam-se de casos” é erro frequente. A preposição “de” é o sinal para não flexionar.",
        },
        {
          f: "[Precisa|v|singular]-[se|p|indeterminador] [de|r|preposição] escreventes.",
          p: [
            ["Precisa", "Quem precisa, precisa **de**. Não aceita passiva."],
            ["se", "Indetermina quem precisa."],
          ],
          m: "“Contratam-se escreventes” vai ao plural, pois quem contrata, contrata alguém, sem preposição.",
        },
        {
          f: "Se [se|p|apassivador] [alugam|v|plural|2] [salas|s|sujeito], é porque há procura.",
          p: [
            ["Se se", "O primeiro é conjunção (“caso”), o segundo é pronome. A repetição está correta."],
            ["alugam", "“Salas são alugadas”."],
          ],
        },
      ],
    },
  ],
};
