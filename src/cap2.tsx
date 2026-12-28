import type { CapituloT } from "./nucleo";
import { FigEncaixe, FigTerminacoes, FigPosse } from "./figuras2";

export const cap2: CapituloT = {
  id: "substituicao",
  titulo: "Trocar o termo pelo pronome certo",
  curto: "Substituição por pronome",
  intro:
    "Aqui a pergunta muda. Não é mais onde o pronome fica, é qual pronome entra. Para isso preciso saber se o verbo pede preposição e com que som ele termina. A VUNESP costuma cobrar as duas coisas na mesma alternativa.",
  grupos: [
    {
      id: "o-ou-lhe",
      titulo: "O, a ou lhe",
      casos: [
        {
          id: "od-oi",
          titulo: "“O, a” para objeto direto, “lhe” para objeto indireto",
          curto: "O/a ou lhe",
          oque:
            "Objeto direto completa o verbo sem preposição e vira {p:o, a, os, as}. Objeto indireto com a preposição “a”, em geral uma pessoa, vira {p:lhe, lhes}.",
          passos: [
            "**Faço a pergunta com o verbo:** “quem dá, dá alguma coisa a alguém”.",
            "**Localizo o trecho que será trocado:** é a “alguma coisa” ou o “a alguém”?",
            "**Escolho:** sem preposição, “o/a”. Com a preposição “a” e pessoa, “lhe”.",
          ],
          figura: <FigEncaixe />,
          corrige: [
            [
              "“Margarete deu o livrou ao porteiro”",
              "“Margarete deu o livro ao porteiro”",
              "Só um erro de digitação, mas ele escondia o objeto direto, que é a peça da explicação.",
            ],
          ],
          ex: [
            {
              f: [
                ["inf", "Margarete [deu|v|verbo] [o livro|o|direto] [ao porteiro|o|indireto]."],
                ["ok", "Margarete [deu|v|verbo]-[lhe|p|= ao porteiro] o livro."],
                ["ok", "Margarete [deu|v|verbo]-[o|p|= o livro] ao porteiro."],
              ],
              p: [
                ["ao porteiro", "Dar **a** alguém. Tem preposição, logo “lhe”."],
                ["o livro", "Dar **alguma coisa**. Não tem preposição, logo “o”."],
              ],
              mt: "Perceba:",
              m: "a frase é a mesma. O que muda é o pedaço que a questão mandou trocar. Leio o enunciado antes de escolher o pronome.",
            },
            {
              f: [
                ["inf", "[Festejavam|v|verbo] muito [aquela criança|o|direto], [davam|v|verbo] [a ela|o|indireto] doces e beijos."],
                ["ok", "[Festejavam|v|verbo]-[na|p|direto] muito, [davam|v|verbo]-[lhe|p|indireto] doces e beijos."],
              ],
              fonte: "VUNESP, TJ-SP, Escrevente, 2024",
              p: [
                ["Festejavam-na", "Festejar alguém, sem preposição. O “n” aparece porque “festejavam” termina em som nasal."],
                ["davam-lhe", "Dar algo a alguém. “Doces e beijos” já é o objeto direto, então o pronome é o indireto."],
              ],
              m: "as erradas eram “Festejavam-lhe”, “Festejavam ela”, “Festejavam-a” e “Festejavam-la”. Uma troca a função, outra usa pronome reto, duas erram a terminação.",
            },
            {
              f: [
                ["no", "Os filhos que [lhe|e|devia ser “a”] aguardavam já estavam acordados."],
                ["ok", "Os filhos que [a|p|direto] [aguardavam|v|verbo] já estavam acordados."],
              ],
              fonte: "VUNESP, TJ-SP, Escrevente, 2024 (adaptado)",
              p: [
                ["aguardavam", "Aguardar alguém, sem preposição."],
                ["lhe", "Soa mais formal, e é por isso que engana. Formalidade não muda a regência."],
              ],
            },
            {
              f: [
                ["no", "Como a gramática é importante, a escola [lhe|e|devia ser “a”] ensina."],
                ["ok", "Como a gramática é importante, a escola [a|p|= a gramática] [ensina|v|verbo]."],
              ],
              fonte: "Distrator da VUNESP, TJ-SP, Escrevente, 2018",
              p: [
                ["ensina", "Ensinar algo a alguém. “A gramática” é o algo."],
              ],
              m: "se o trecho fosse “ensina os alunos a ler”, também seria “os ensina”. Se fosse “ensina gramática aos alunos”, trocar “aos alunos” daria “ensina-lhes gramática”.",
            },
            {
              f: [
                ["no", "Era uma inspiração para milhões de pessoas, deixando-[as|e|devia ser “lhes”] um legado indelével."],
                ["ok", "Era uma inspiração para milhões de pessoas, [deixando|v|verbo]-[lhes|p|indireto] [um legado indelével|o|direto]."],
              ],
              fonte: "VUNESP, TJ-SP, Escrevente, 2025",
              p: [
                ["um legado indelével", "É o que se deixa. Objeto direto já presente."],
                ["lhes", "Deixar o legado **a** elas. Só cabe o indireto."],
              ],
              m: "“deixando-as emocionadas” está certo. Sem outro objeto direto na frase, “as” é quem ficou emocionado.",
            },
            {
              f: [
                ["no", "Não criem regulações que embaracem-[lhes|e|dois erros]."],
                ["ok", "Não criem regulações [que|a|relativo|1] [os|p|= os acertos] [embaracem|v|verbo]."],
              ],
              fonte: "Distrator da VUNESP, Câmara de Dois Córregos, 2018 (adaptado)",
              p: [
                ["embaracem", "Embaraçar algo. O termo trocado era “os acertos voluntários”."],
                ["que", "Além do pronome errado, a posição estava errada. O relativo atrai."],
              ],
            },
          ],
          duvida: [
            "Por mais que o termo seja uma pessoa, ainda preciso conferir a preposição.",
            "“Vi o diretor” tem pessoa e não tem preposição: “vi-o”. “Obedeci ao diretor” tem preposição: “obedeci-lhe”. Pessoa é só uma pista. A preposição exigida pelo verbo é que decide.",
          ],
          prova: {
            fonte: "VUNESP, TJ-SP, Escrevente, 2025",
            enunciado: "Assinale a alternativa que atende à norma-padrão de pontuação e de emprego de pronome.",
            alts: [
              ["A", "Stephen Hawking contribuiu muito com a Universidade de Cambridge e era[,|e|sobra] uma inspiração para milhões de pessoas, deixando-[as|e|devia ser “lhes”] um legado indelével.", "Vírgula entre o verbo e o predicativo. E o pronome deveria ser indireto."],
              ["B", "Stephen Hawking[ ‸|f|falta vírgula] que contribuiu muito com a Universidade de Cambridge, era uma inspiração para milhões de pessoas, deixando-[lhes|p|certo] um legado indelével.", "O pronome está certo. Falta a primeira vírgula da oração explicativa."],
              ["C", "Stephen Hawking[,|e|sobra] contribuiu muito com a Universidade de Cambridge, e era uma inspiração para milhões de pessoas, deixando-[as|e|devia ser “lhes”] um legado indelével.", "Vírgula entre sujeito e verbo."],
              ["D", "Stephen Hawking[,|g|abre] que contribuiu muito com a Universidade de Cambridge[,|g|fecha] era uma inspiração para milhões de pessoas, deixando-[lhes|p|indireto] um legado indelével.", "Par de vírgulas na explicativa e pronome indireto.", true],
              ["E", "Stephen Hawking contribuiu muito com a Universidade de Cambridge e era uma inspiração para milhões de pessoas, deixando-[nas|e|dois erros] um legado indelével.", "“Deixando” termina em vogal, então nem o “n” caberia. E falta o indireto."],
            ],
          },
        },
        {
          id: "verbos-sem-lhe",
          titulo: "Verbos que pedem “a”, mas recusam “lhe”",
          curto: "Verbos que recusam lhe",
          oque:
            "Assistir (ver), aspirar (desejar), visar (pretender), referir-se, aludir e recorrer pedem a preposição “a”. Mesmo assim, o complemento vira “a ele, a ela”, e não “lhe”.",
          regra: [
            "**Por que falha:** eu veria a preposição “a” e concluiria “lhe”. Rocha Lima e Cunha e Cintra registram a restrição em “aspirar”, e a tradição escolar a aplica aos outros da lista. A pista da preposição sozinha não basta, preciso conhecer o verbo.",
          ],
          ex: [
            {
              f: [
                ["inf", "[Assisti|v|vi] [ao filme|o|indireto]."],
                ["ok", "[Assisti|v|vi] [a ele|n|tônico]."],
                ["no", "Assisti-[lhe|e|não cabe]."],
              ],
              p: [
                ["ao filme", "Com sentido de ver, “assistir” pede “a”."],
                ["a ele", "A preposição permanece e o pronome é tônico."],
              ],
              m: "“Assiste-lhe esse direito” está certo, porque ali “assistir” significa caber, pertencer.",
            },
            {
              f: [
                ["inf", "[Aspira|v|deseja] [ao cargo|o|indireto]."],
                ["ok", "[Aspira|v|deseja] [a ele|n|tônico]."],
                ["no", "Aspira-[lhe|e|não cabe]."],
              ],
              p: [
                ["Aspira", "No sentido de desejar. No de respirar, seria “aspira-o” (o ar)."],
              ],
            },
            {
              f: [
                ["inf", "[Visa|v|pretende] [à vaga|o|indireto] de escrevente."],
                ["ok", "[Visa|v|pretende] [a ela|n|tônico]."],
              ],
              p: [
                ["à vaga", "Tem crase: visar **a** + **a** vaga."],
                ["a ela", "Sem crase, pois “ela” não aceita artigo."],
              ],
            },
            {
              f: [
                ["inf", "O diretor [referiu-se|v|verbo] [à proposta|o|indireto]."],
                ["ok", "O diretor [referiu-se|v|verbo] [a ela|n|tônico]."],
                ["no", "O diretor referiu-se-[lhe|e|não cabe]."],
              ],
              p: [
                ["referiu-se", "Já tem um pronome próprio (“se”). Não recebe outro átono."],
              ],
            },
            {
              f: [
                ["inf", "Os candidatos [recorreram|v|verbo] [à banca|o|indireto]."],
                ["ok", "Os candidatos [recorreram|v|verbo] [a ela|n|tônico]."],
              ],
              p: [
                ["recorreram", "Recorrer a algo ou a alguém."],
              ],
              m: "“Os candidatos escreveram à banca” viraria “escreveram-lhe”. Mesma preposição, verbo diferente.",
            },
            {
              f: [
                ["inf", "[Preciso|v|verbo] [de ajuda|o|indireto]."],
                ["ok", "[Preciso|v|verbo] [dela|n|tônico]."],
              ],
              p: [
                ["de ajuda", "É objeto indireto, mas com a preposição “de”. Pronome átono só cobre a preposição “a”."],
              ],
              m: "“gosto dele, confio nela, sonho com ela”: todas as preposições diferentes de “a” usam a forma tônica.",
            },
          ],
        },
        {
          id: "lhe-posse",
          titulo: "Quando “lhe” quer dizer “dele, dela”",
          curto: "Lhe com valor de posse",
          oque:
            "Às vezes o “lhe” não completa o verbo. Ele indica de quem é o objeto: “Compartilhou-{p:lhe} o sentimento” é “compartilhou o sentimento dele”. Funciona como possessivo.",
          regra: [
            "**Teste:** tento trocar por “seu, sua, dele, dela” junto do substantivo. Se o sentido se mantém, é posse. Se só cabe “a ele”, é objeto indireto.",
          ],
          figura: <FigPosse />,
          ex: [
            {
              f: "Compartilhou-[lhe|p|= dele] [o sentimento|o|objeto] Jayme Monjardim.",
              fonte: "VUNESP, TJ-SP, Escrevente, 2018: a resposta era “possessivo”",
              p: [
                ["lhe", "“Compartilhou o sentimento **dele**”, isto é, do autor da novela."],
                ["Jayme Monjardim", "É o sujeito, no fim da oração. Ordem direta: “Jayme Monjardim compartilhou o sentimento dele”."],
              ],
              m: "“Entregou-lhe o prêmio Jayme Monjardim” teria “lhe” como “a ele”. O verbo “entregar” pede destinatário, “compartilhar” (sentir junto) não.",
            },
            {
              f: "Vovô Emílio despertava-[lhes|p|= deles] [a sanha|o|objeto].",
              fonte: "Do texto da prova VUNESP, TJ-SP, Escrevente, 2024 (adaptado)",
              p: [
                ["lhes", "“A sanha **deles**”, dos sinos. A própria banca reescreveu assim na alternativa correta: “quando a sanha deles era despertada”."],
              ],
            },
            {
              f: "Esse uso deturpa a língua, comprometendo-[lhe|p|= dela] [a clareza|o|objeto].",
              fonte: "Adaptado de alternativa da VUNESP, TJ-SP, Escrevente, 2018",
              p: [
                ["lhe", "“A clareza **dela**”, da língua. Serve para coisa também, não só para pessoa."],
              ],
            },
            {
              f: "Pisaram-[me|p|= meu] [o pé|o|objeto] na fila.",
              p: [
                ["me", "“Pisaram o **meu** pé”. O valor de posse não é só do “lhe”: “me, te, nos, vos” também podem ter."],
              ],
            },
            {
              f: "O vento desarrumou-[lhe|p|= dela] [os cabelos|o|objeto].",
              p: [
                ["lhe", "“Os cabelos **dela**”. Partes do corpo e coisas pessoais favorecem essa leitura."],
              ],
            },
            {
              f: "O juiz concedeu-[lhe|p|= a ele] [o prazo|o|objeto].",
              p: [
                ["lhe", "Não é “o prazo dele”. Conceder pede destinatário: “a ele”. É objeto indireto."],
              ],
              mt: "Perceba:",
              m: "este é o caso em que a mesma palavra aparece e a conclusão muda. Quem decide é o verbo.",
            },
          ],
        },
      ],
    },
    {
      id: "terminacoes",
      titulo: "Lo, no ou o: o final do verbo decide",
      curto: "Lo, no ou o",
      intro:
        "As formas “lo” e “no” não são pronomes novos. São “o” com uma consoante de apoio, que aparece conforme o som final do verbo. Só acontecem quando o pronome vem depois do verbo.",
      figura: <FigTerminacoes />,
      casos: [
        {
          id: "lo-la",
          titulo: "Verbo terminado em R, S ou Z: lo, la, los, las",
          curto: "R, S, Z: lo, la",
          oque:
            "A consoante final cai e o pronome ganha “l”: “comprar + o” vira “comprá-lo”.",
          regra: [
            "**Acento:** depois da queda, leio o verbo como palavra independente. “Comprá, vendê, pô” são oxítonas em “a, e, o” e levam acento. “Parti” não leva. “Distribuí” e “construí” levam, pelo hiato.",
          ],
          corrige: [
            [
              "LO(s) ou LÁ(s)",
              "LO(s) ou LA(s)",
              "O pronome “la” não tem acento. Com acento, “lá” é advérbio de lugar.",
            ],
          ],
          ex: [
            {
              f: [
                ["inf", "Carlinhos queria [comprar|v|termina em R] [um presente|o|direto] para Maria."],
                ["ok", "Carlinhos queria [comprá|v|caiu o R]-[lo|p|pronome] para Maria."],
              ],
              p: [
                ["comprá", "Perdeu o “r” e ganhou acento agudo, porque virou oxítona terminada em “a”."],
                ["lo", "Substitui “um presente”, masculino singular."],
              ],
              m: "“comprar-lhe um presente” trocaria “para Maria”, e o verbo ficaria inteiro. O “r” só cai diante de “o, a, os, as”.",
            },
            {
              f: [
                ["ok", "Vou [vendê|v|vender]-[la|p|pronome]. Vou [parti|v|partir]-[la|p|pronome]. Vou [distribuí|v|distribuir]-[la|p|pronome]."],
              ],
              p: [
                ["vendê", "Som fechado, acento circunflexo."],
                ["parti", "Oxítona em “i” não tem acento."],
                ["distribuí", "O “i” está sozinho na sílaba, depois de vogal (dis-tri-bu-í). O hiato pede acento."],
              ],
            },
            {
              f: [
                ["inf", "Nós [fizemos|v|termina em S] [o relatório|o|direto]."],
                ["ok", "Nós [fizemo|v|caiu o S]-[lo|p|pronome]."],
              ],
              p: [
                ["fizemo-lo", "Raro na fala, comum em alternativa de prova. O “s” de “-mos” cai."],
              ],
              m: "“Nós o fizemos” devolve o “s” e o “o” simples. As duas valem, porque o sujeito está expresso.",
            },
            {
              f: [
                ["inf", "Ele [fez|v|termina em Z] [a prova|o|direto] em uma hora."],
                ["ok", "Ele [fê|v|caiu o Z]-[la|p|pronome] em uma hora."],
              ],
              p: [
                ["fê", "“Fez” sem o “z”. O acento circunflexo marca o som fechado."],
              ],
              m: "“trazer + o” é “trazê-lo”, mas “traz + o” é “trá-lo”. Olho a letra final da forma que está na frase.",
            },
            {
              f: [
                ["ok", "Não [o|p|pronome] [comprou|v|verbo] por falta de dinheiro."],
                ["no", "Não [lo|e|não existe antes do verbo] comprou por falta de dinheiro."],
              ],
              p: [
                ["o", "Antes do verbo não há consoante de apoio. É sempre “o, a, os, as”."],
              ],
            },
            {
              f: [
                ["ok", "[Enviamos|v|mantém o S]-[lhe|p|pronome] a carta."],
                ["no", "[Enviamo|e|S não cai]-lhe a carta."],
              ],
              p: [
                ["lhe", "Diante de “lhe”, a consoante não cai."],
                ["Enviamos", "O “s” cai em dois casos: antes de “o/a” (“enviamo-la”) e antes de “nos” (“sirvamo-nos”)."],
              ],
            },
          ],
        },
        {
          id: "no-na",
          titulo: "Verbo terminado em som nasal: no, na, nos, nas",
          curto: "Som nasal: no, na",
          oque:
            "Se o verbo termina em “-m”, “-ão” ou “-õe”, o pronome ganha “n” e o verbo não perde nada: “acharam-na”, “dão-no”, “põe-nas”.",
          ex: [
            {
              f: [
                ["no", "Eles acharam [ela|e|pronome reto] atraente."],
                ["ok", "Eles [acharam|v|termina em M]-[na|p|pronome] atraente."],
              ],
              p: [
                ["ela", "“Ela” serve para sujeito. Como objeto direto, a norma-padrão usa “a”."],
                ["acharam-na", "O som nasal do final chama o “n”."],
              ],
            },
            {
              f: [
                ["ok", "[Festejavam|v|termina em M]-[na|p|pronome] muito."],
                ["no", "Festejavam-[la|e|“l” sem R, S, Z] muito."],
              ],
              fonte: "VUNESP, TJ-SP, Escrevente, 2024 (adaptado)",
              p: [
                ["na", "Final “-am” é nasal."],
                ["la", "Só depois de R, S ou Z que caiu. “Festejavam” não perdeu letra nenhuma."],
              ],
            },
            {
              f: [
                ["no", "Demoram a começar a trazer-[nas|e|“n” sem nasal]."],
                ["ok", "Demoram a começar a [trazê|v|termina em R]-[las|p|pronome]."],
              ],
              fonte: "Distrator da VUNESP, Câmara de Serrana, 2019 (adaptado)",
              p: [
                ["trazer", "Termina em “r”, não em som nasal. O pronome é “las”."],
              ],
              mt: "Perceba:",
              m: "o distrator mistura as duas tabelas. Olho a última letra do verbo que está junto do pronome, e não a dos outros verbos da frase.",
            },
            {
              f: "Compram roupas usadas e [dão|v|ditongo nasal]-[nas|p|pronome] a um abrigo.",
              p: [
                ["dão", "Não termina em “m”, mas o som de “-ão” é nasal."],
                ["nas", "= as roupas."],
              ],
            },
            {
              f: "Ele pega o livro e [põe|v|ditongo nasal]-[no|p|pronome] na estante.",
              p: [
                ["põe", "Final nasal. O pronome é “no”."],
                ["na estante", "Este “na” é “em + a”. Nada tem a ver com pronome."],
              ],
            },
            {
              f: [
                ["no", "Este relógio, eu acertei-[no|e|“n” sem nasal] com uma chinelada."],
                ["ok", "Este relógio, eu [acertei|v|termina em vogal]-[o|p|pronome] com uma chinelada."],
              ],
              fonte: "Distrator da VUNESP, TCE-SP, 2017 (adaptado)",
              p: [
                ["acertei", "Termina em ditongo oral. Não pede “n” nem “l”."],
              ],
            },
          ],
          duvida: [
            "“Compraram-nos” pode ter dois sentidos?",
            "Pode. “Nos” pode ser “eles” (compraram os livros) ou “a gente” (compraram a nós). Só o contexto resolve. Em uma questão de substituição, o enunciado diz qual termo está sendo trocado.",
          ],
        },
        {
          id: "o-a-vogal",
          titulo: "Verbo terminado em vogal ou ditongo oral: o, a, os, as",
          curto: "Vogal: o, a",
          oque: "É a situação sem ajuste. O verbo fica inteiro e o pronome também.",
          ex: [
            {
              f: [
                ["inf", "Ele [disse|v|verbo] [as histórias|o|direto] à polícia."],
                ["ok", "Ele [disse|v|termina em vogal]-[as|p|pronome] à polícia."],
                ["ok", "Ele [as|p|pronome] [disse|v|verbo] à polícia."],
              ],
              p: [
                ["as", "Substitui “as histórias”. Com sujeito expresso, cabe antes ou depois."],
                ["à polícia", "Continua no lugar. É o objeto indireto, que não foi trocado."],
              ],
            },
            {
              f: [
                ["ok", "[Tratava|v|termina em vogal]-[a|p|= a lata] bem."],
                ["no", "Tratava-[na|e|“n” sem nasal] bem."],
              ],
              fonte: "VUNESP, TJ-SP, Escrevente, 2024 (adaptado)",
              p: [
                ["Tratava", "Final em “a” oral."],
                ["na", "Se fosse “tratavam”, com “m”, aí sim: “tratavam-na”."],
              ],
            },
            {
              f: "[Odiava|v|termina em vogal]-[os|p|= os filhos]!",
              fonte: "VUNESP, TJ-SP, Escrevente, 2024",
              p: [
                ["os", "Odiar alguém. Objeto direto, plural."],
              ],
              m: "“Odiava-lhes”, da alternativa E, troca a função. “Odiar” não pede preposição.",
            },
            {
              f: "O perito leu o laudo e [assinou|v|ditongo oral]-[o|p|= o laudo] na mesma hora.",
              p: [
                ["assinou", "“-ou” é ditongo, mas oral. Sem ajuste."],
              ],
            },
            {
              f: "Encontrei a chave e [guardei|v|ditongo oral]-[a|p|= a chave] no bolso.",
              p: [
                ["guardei-a", "“Guardei ela” é forma da fala. Em norma-padrão, objeto direto é “a”."],
              ],
            },
          ],
        },
      ],
    },
    {
      id: "limites",
      titulo: "O que não vira pronome átono e o que surpreende",
      curto: "Limites da troca",
      casos: [
        {
          id: "adjunto-nao-troca",
          titulo: "Adjunto adverbial não vira pronome átono",
          oque:
            "Lugar, tempo, modo e companhia são circunstâncias, não complementos. O átono só substitui objeto direto e objeto indireto.",
          ex: [
            {
              f: [
                ["inf", "Pelé [bebia|v|verbo] [no carro|i|lugar], porque estava calor."],
                ["ok", "Pelé [bebia|v|verbo] [nele|n|tônico], porque estava calor."],
                ["no", "Pelé bebia-[o|e|= a bebida], porque estava calor."],
              ],
              p: [
                ["no carro", "Responde a “onde?”. É adjunto adverbial."],
                ["nele", "Uso “nele” ou “lá”."],
                ["bebia-o", "Diria que ele bebia o carro. O pronome átono passa a ser lido como objeto."],
              ],
            },
            {
              f: [
                ["inf", "Pelé [bebia|v|verbo] [a água|o|direto] [no carro|i|lugar]."],
                ["ok", "Pelé [bebia|v|verbo]-[a|p|= a água] [no carro|i|lugar]."],
              ],
              p: [
                ["a água", "Agora existe um objeto direto, e só ele é trocado."],
                ["no carro", "Fica como está."],
              ],
            },
            {
              f: [
                ["inf", "Ela [mora|v|verbo] [em São Paulo|i|lugar]."],
                ["ok", "Ela [mora|v|verbo] [lá|n|advérbio]."],
              ],
              p: [
                ["em São Paulo", "Lugar. O substituto é outro advérbio."],
              ],
            },
            {
              f: [
                ["inf", "[Chegaram|v|verbo] [à cidade|i|lugar] de madrugada."],
                ["ok", "[Chegaram|v|verbo] [lá|n|advérbio] de madrugada."],
                ["no", "Chegaram-[lhe|e|não é pessoa nem objeto] de madrugada."],
              ],
              p: [
                ["à cidade", "Tem a preposição “a”, o que lembra objeto indireto. Mas indica destino."],
              ],
              mt: "Perceba:",
              m: "a preposição “a” aparece no objeto indireto e também no lugar. Pergunto “onde?” ou “a quem?” antes de trocar.",
            },
            {
              f: [
                ["inf", "Saiu [com os amigos|i|companhia]."],
                ["ok", "Saiu [com eles|n|tônico]."],
              ],
              p: [
                ["com os amigos", "Circunstância de companhia. Mantém a preposição e usa o tônico."],
              ],
            },
          ],
        },
        {
          id: "sujeito-infinitivo",
          titulo: "“Mandei-o sair”: o átono que é sujeito do infinitivo",
          curto: "Mandei-o sair",
          oque:
            "Com “mandar, deixar, fazer, ver, ouvir, sentir” + infinitivo, quem pratica a segunda ação aparece como pronome átono, e não como “ele” ou “eu”. É ponto que faltava no caderno e caiu em 2024 e 2025.",
          regra: [
            "**Como reconhecer:** há dois verbos e duas pessoas. “Mandei” é meu, “sair” é dele. O pronome fica entre os dois: objeto na forma, sujeito no sentido.",
          ],
          ex: [
            {
              f: [
                ["no", "Persegue seu objetivo até fazer [ele|e|pronome reto] tornar-se realidade."],
                ["ok", "Persegue seu objetivo até [fazê|v|fazer]-[lo|p|quem se torna] [tornar|v|infinitivo]-se realidade."],
              ],
              fonte: "VUNESP, TJ-SP, Contador, 2025",
              p: [
                ["fazê-lo", "“Fazer + o”: cai o “r”, entra o “l”."],
                ["tornar-se", "Quem se torna realidade? O objetivo, representado por “lo”."],
              ],
            },
            {
              f: "Era vovô Emílio, que [os|p|quem pula] [fazia|v|causa] [pularem|v|infinitivo].",
              fonte: "Alternativa correta da VUNESP, TJ-SP, Escrevente, 2024 (reduzida)",
              p: [
                ["os", "Os sinos. São eles que pulam."],
                ["fazia", "O verbo de vovô Emílio. O “que” antes dele explica a próclise."],
                ["pularem", "O plural é do texto da prova. Com sujeito átono, a forma mais comum é “pular”."],
              ],
            },
            {
              f: [
                ["no", "Deixe [eu|e|pronome reto] ver o documento."],
                ["ok", "[Deixe|v|permite]-[me|p|quem vê] [ver|v|infinitivo] o documento."],
              ],
              p: [
                ["me", "“Deixe que eu veja”. Quando a oração é reduzida, “eu” vira “me”."],
              ],
              m: "“Isto é para eu ver” está certo. Não existe verbo antes pedindo objeto, só a preposição “para”.",
            },
            {
              f: [
                ["no", "Mandaram [ele|e|pronome reto] esperar."],
                ["ok", "[Mandaram|v|termina em M]-[no|p|quem espera] [esperar|v|infinitivo]."],
              ],
              p: [
                ["no", "Depois de som nasal, “o” vira “no”."],
              ],
            },
            {
              f: "[Vi|v|percebe]-[os|p|quem sai] [sair|v|infinitivo] pela porta dos fundos.",
              p: [
                ["os", "Eles saíram. Eu vi."],
                ["sair", "Com sujeito átono, o infinitivo costuma ficar no singular."],
              ],
            },
          ],
        },
      ],
    },
  ],
};
