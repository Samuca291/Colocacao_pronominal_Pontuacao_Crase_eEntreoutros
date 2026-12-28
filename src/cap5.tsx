import type { CapituloT } from "./nucleo";
import { FigLocucoes, FigOracoes, FigAdverbiais } from "./figuras3";

export const cap5: CapituloT = {
  id: "oracoes",
  titulo: "Locuções, conjunções e orações",
  curto: "Locuções e orações",
  intro:
    "Antes de pontuar, preciso saber o que liga o quê. Este bloco mostra como reconhecer a palavra de ligação e o tipo de dependência entre as orações. É daqui que sai a decisão de pôr ou não a vírgula.",
  grupos: [
    {
      id: "locucoes",
      titulo: "Locuções: várias palavras com função de uma",
      curto: "Locuções",
      figura: <FigLocucoes />,
      casos: [
        {
          id: "loc-prepositiva",
          titulo: "Locução prepositiva",
          regra: ["**Outras do mesmo grupo:** “abaixo de, em frente a, em frente de, junto a, junto com, em virtude de, a respeito de, apesar de, por causa de”."],
          oque:
            "São duas ou mais palavras que funcionam como uma preposição. A última é sempre uma preposição: “diante **de**, graças **a**, junto **com**”. Ela liga um termo, e não uma oração com verbo conjugado.",
          corrige: [
            [
              "tem 2 ou mais termos ligados a ela",
              "é formada por duas ou mais palavras",
              "O número se refere às palavras que compõem a locução, e não aos termos que ela liga.",
            ],
          ],
          ex: [
            {
              f: "O jogo parou [devido à|a|= por] chuva.",
              p: [
                ["devido à", "Termina na preposição “a”, que se funde com o artigo de “a chuva”."],
              ],
              m: "“devido **ao** temporal” e “devido **a** uma falha”. A crase depende da palavra seguinte.",
            },
            {
              f: "A testemunha ficou [diante do|a|= perante] juiz.",
              p: [["diante do", "“Diante de” + “o juiz”. Vale por uma palavra só."]],
            },
            {
              f: [
                ["sen", "[Em vez de|a|substituição] café, tomou chá."],
                ["sen", "[Ao invés de|a|oposição] subir, desceu."],
              ],
              p: [
                ["Em vez de", "Uma coisa no lugar da outra."],
                ["Ao invés de", "O contrário da outra. Só com ideias opostas."],
              ],
              m: "“Em vez de subir, desceu” também está certo. “Em vez de” cobre os dois casos, “ao invés de” só um.",
            },
            {
              f: [
                ["ok", "Estou [a par do|a|= ciente do] processo."],
                ["no", "Estou [ao par do|e|= com valor igual] processo."],
              ],
              p: [
                ["a par do", "Informado sobre."],
                ["ao par do", "Usado para equivalência de moedas."],
              ],
            },
            {
              f: "A luz passou [através da|a|= de um lado a outro de] janela.",
              p: [["através da", "Sentido tradicional: atravessar."]],
              m: "para instrumento, a forma mais segura é “por meio de”: “resolveu **por meio de** um acordo”.",
            },
            {
              f: "[Graças a|a|= por causa de] esse remédio, as internações caíram.",
              p: [["Graças a", "Causa vista como positiva. “Esse” não aceita artigo, então não há crase."]],
            },
          ],
        },
        {
          id: "loc-conjuntiva",
          titulo: "Locução conjuntiva",
          oque:
            "São duas ou mais palavras que funcionam como uma conjunção e ligam orações. Muitas terminam em “que”: “já que, à medida que, ainda que”.",
          corrige: [
            [
              "Conjunções de causa: já que, visto que, por isso, por conseguinte",
              "causa: “já que, visto que, uma vez que”; conclusão: “por isso, por conseguinte, portanto”",
              "“Já que” introduz o motivo. “Por isso” introduz o resultado. Estão em lados opostos da mesma relação.",
            ],
          ],
          ex: [
            {
              f: "[À medida que|a|proporção] o céu vai [escurecendo|v|verbo], as minhas flores [murcham|v|verbo].",
              p: [
                ["À medida que", "Três palavras e um sentido só: os dois fatos avançam juntos."],
                ["escurecendo / murcham", "Há verbo dos dois lados. Por isso é conjuntiva, e não prepositiva."],
              ],
            },
            {
              f: "[Já que|a|causa] choveu, o jogo parou.",
              p: [["Já que", "Introduz o motivo: choveu."]],
              m: "“Choveu, **por isso** o jogo parou” diz a mesma cena pelo outro lado. O conectivo passou para o resultado.",
            },
            {
              f: "Choveu; [por conseguinte|a|conclusão], o jogo parou.",
              p: [["por conseguinte", "= portanto. O que vem depois é a consequência."]],
            },
            {
              f: "[Ainda que|a|concessão] as máquinas façam parte da rotina, nem todos percebem.",
              fonte: "Conectivo cobrado pela VUNESP, TRF 3ª Região, 2023",
              p: [["Ainda que", "= embora. Apresenta um obstáculo que não impede o fato principal."]],
            },
            {
              f: "Saiu cedo [a fim de que|a|finalidade] chegasse a tempo.",
              p: [["a fim de que", "= para que. Objetivo."]],
              m: "“a fim **de** chegar” é locução prepositiva. O verbo ficou no infinitivo e o “que” saiu.",
            },
          ],
        },
        {
          id: "pares-traicoeiros",
          titulo: "Conectivos parecidos com sentidos diferentes",
          curto: "Conectivos que enganam",
          oque: "A banca troca um conectivo por outro quase igual e pergunta se o sentido se mantém. Estes são os que mais se confundem.",
          ex: [
            {
              f: "Eu, [posto|a|= embora] não avaliasse o valor do elogio, gostava dele.",
              fonte: "Machado de Assis, em prova da VUNESP, TJ-SP, Escrevente, 2023: a resposta era “concessão”",
              p: [["posto", "Forma reduzida de “posto que”, que significa “embora”. Não é “já que”."]],
              mt: "Perceba:",
              m: "em texto jurídico, “posto que” aparece como causa. Na norma-padrão da prova, é concessão.",
            },
            {
              f: [
                ["sen", "[À medida que|a|proporção] lia, entendia mais."],
                ["sen", "[Na medida em que|a|causa] não havia quórum, a sessão foi encerrada."],
              ],
              p: [
                ["À medida que", "Os dois fatos crescem juntos."],
                ["Na medida em que", "= já que, uma vez que."],
              ],
              m: "“à medida em que” e “na medida que” misturam as duas formas e estão erradas.",
            },
            {
              f: [
                ["sen", "[Conquanto|a|= embora] cansado, terminou a prova."],
                ["sen", "Terminou cedo, [porquanto|a|= porque] estudou bem."],
              ],
              p: [["Conquanto", "Concessão."], ["porquanto", "Causa ou explicação."]],
            },
            {
              f: [
                ["sen", "[Se|a|= caso] chover, não vou."],
                ["sen", "Não sei [se|a|= isso] vai chover."],
              ],
              p: [["Se chover", "Condição."], ["se vai chover", "Integrante. A oração equivale a “isso”: “Não sei isso”."]],
            },
            {
              f: [
                ["sen", "[Como|a|= já que] chovia, ficou."],
                ["sen", "Fez [como|a|= conforme] pediram."],
                ["sen", "Corre [como|a|= tanto quanto] o pai."],
              ],
              p: [
                ["Como chovia", "Causa, no início do período."],
                ["como pediram", "Conformidade."],
                ["como o pai", "Comparação."],
              ],
            },
          ],
        },
      ],
    },
    {
      id: "oracoes-tipos",
      titulo: "Orações coordenadas e subordinadas",
      curto: "Orações",
      figura: <FigOracoes />,
      casos: [
        {
          id: "coordenadas",
          titulo: "Coordenadas: uma não é termo da outra",
          curto: "Coordenadas",
          oque:
            "Oração é um trecho com verbo. Nas coordenadas, cada uma tem estrutura completa e nenhuma funciona como sujeito, objeto ou adjunto da outra. Sem conjunção, são **assindéticas**. Com conjunção, **sindéticas**.",
          regra: [
            "**O atalho “3A + C + E” do caderno** guarda os cinco tipos com conjunção: Aditiva, Adversativa, Alternativa, Conclusiva e Explicativa.",
          ],
          ex: [
            {
              f: "[Falei|v|1ª oração] tudo[,|g|separa] ela [ouviu|v|2ª oração] em silêncio.",
              p: [
                ["Falei tudo", "Completa sozinha."],
                ["ela ouviu", "Também. Só a vírgula separa: assindéticas."],
              ],
              mt: "Ajuste no exemplo:",
              m: "no caderno era “Falei tudo o que eu precisava, ela é dançarina”. Havia uma terceira oração escondida (“que eu precisava”) e as ideias não se ligavam.",
            },
            {
              f: "A banda encheu o estádio [não só|a|soma] de música, [mas também|a|soma] de luz.",
              fonte: "VUNESP, TJ-SP, Escrevente, 2023 (adaptado): equivalia a “e”",
              p: [["não só ... mas também", "Tem “mas” e não é adversativa. O par soma. **Aditiva**."]],
              m: "“não só de música, mas de luz” ainda soma. “Não de música, mas de luz” passa a opor.",
            },
            {
              f: "A casa era agradável[,|g|separa] [porém|a|contraste] o aluguel era alto.",
              fonte: "VUNESP, TJ-SP, Escrevente, 2023 (adaptado)",
              p: [["porém", "= mas. **Adversativa**."]],
            },
            {
              f: "[Ou|a|escolha] você estuda[,|g|separa] [ou|a|escolha] você descansa.",
              p: [["Ou ... ou", "Uma possibilidade exclui a outra. **Alternativa**."]],
            },
            {
              f: "Estudou o ano todo[;|g|separa] [portanto|a|conclusão][,|g|isola] está tranquilo.",
              p: [["portanto", "O que vem depois é a conclusão do que veio antes. **Conclusiva**."]],
            },
            {
              f: "Leve o casaco[,|g|separa] [porque|a|= pois] vai esfriar.",
              p: [["porque", "Justifica o conselho dado. **Explicativa**."]],
              m: "“Tossiu **porque** esfriou” é causa de um fato. Depois de ordem ou suposição, “porque” explica. Diante de fato, costuma ser causa.",
            },
          ],
        },
        {
          id: "principal-subordinada",
          titulo: "Oração principal não é a que “tem sentido completo”",
          curto: "Principal e subordinada",
          oque:
            "Subordinada é a oração que exerce uma função dentro de outra: sujeito, objeto, adjetivo ou circunstância. **Principal** é a que recebe essa função. Às vezes ela tem sentido completo, às vezes não.",
          corrige: [
            [
              "Oração principal é aquela que terá sentido completo",
              "oração principal é aquela da qual outra depende",
              "Em “Espero que você venha”, a principal é “Espero”. Sozinha, ela fica incompleta, e mesmo assim é a principal.",
            ],
            [
              "oração subordinada sindética (tem conjunção) e assindética (não tem)",
              "subordinada desenvolvida (com conectivo e verbo conjugado) ou reduzida (infinitivo, gerúndio ou particípio)",
              "“Sindética” e “assindética” só classificam coordenadas.",
            ],
          ],
          ex: [
            {
              f: "[Carlos foi ao mercado|s|principal] [enquanto era cedo|i|subordinada de tempo].",
              p: [
                ["Carlos foi ao mercado", "Principal. Neste caso tem sentido completo."],
                ["enquanto era cedo", "Diz quando. Funciona como adjunto adverbial."],
              ],
            },
            {
              f: "[Espero|s|principal] [que você venha|i|objeto direto].",
              p: [
                ["Espero", "Principal e incompleta: espero o quê?"],
                ["que você venha", "= isso. “Espero isso”. Subordinada substantiva."],
              ],
              mt: "Perceba:",
              m: "é o contraexemplo que derruba o critério do sentido completo.",
            },
            {
              f: "[É necessário|s|principal] [que você estude|i|sujeito].",
              p: [["que você estude", "“Isso é necessário”. A oração inteira é o sujeito, e por isso não há vírgula entre elas."]],
            },
            {
              f: "[Comecei a ler|s|principal], [já que não poderia andar|i|causa].",
              p: [
                ["já que não poderia andar", "O motivo."],
                ["Comecei a ler", "O fato que resultou dele."],
              ],
            },
            {
              f: "O aluno [que estudou|i|adjetivo de “aluno”] [passou|v|verbo da principal].",
              p: [
                ["O aluno passou", "É a principal, partida ao meio pela subordinada."],
                ["que estudou", "= estudioso. Caracteriza o substantivo."],
              ],
            },
          ],
        },
        {
          id: "familias",
          titulo: "Três famílias: substantiva, adjetiva e adverbial",
          curto: "Três famílias de subordinadas",
          oque:
            "O nome da família diz a função. A **substantiva** vale por um substantivo (“isso”). A **adjetiva** caracteriza um nome. A **adverbial** indica circunstância.",
          passos: [
            "**Troco a oração por “isso”.** Se couber, é substantiva.",
            "**Vejo se há um “que” igual a “o qual”.** Se houver, é adjetiva.",
            "**Pergunto quando, por quê, para quê, apesar de quê.** Se responder, é adverbial.",
          ],
          ex: [
            {
              f: "Ela disse [que|a|integrante] viria.",
              p: [["que viria", "“Ela disse isso”. **Substantiva** objetiva direta."]],
            },
            {
              f: "Tenho certeza [de que|a|integrante] ela virá.",
              p: [["de que ela virá", "“Certeza disso”. **Substantiva** completiva nominal. A preposição “de” é do nome."]],
            },
            {
              f: "O livro [que|a|relativo] comprei sumiu.",
              p: [["que comprei", "“O livro o qual comprei”. **Adjetiva**."]],
            },
            {
              f: "Sairemos [quando|a|tempo] a chuva passar.",
              p: [["quando a chuva passar", "Responde a “quando?”. **Adverbial** temporal."]],
            },
            {
              f: [
                ["sen", "Disse [que|a|= isso] viu o livro."],
                ["sen", "O livro [que|a|= o qual] viu era raro."],
              ],
              p: [
                ["Disse que", "Integrante. Não retoma nome nenhum."],
                ["livro que", "Relativo. Retoma “livro”."],
              ],
              mt: "Perceba:",
              m: "a palavra “que” é só pista. O que vem antes dela decide: um verbo que pede complemento ou um substantivo retomado.",
            },
          ],
        },
        {
          id: "adverbiais",
          titulo: "As nove adverbiais: 6C + FTP",
          oque:
            "São nove circunstâncias: Causal, Comparativa, Concessiva, Condicional, Conformativa, Consecutiva, Final, Temporal e Proporcional.",
          corrige: [
            [
              "MNEMÔNICO: 5C + FTP",
              "6C + FTP",
              "A comparativa aparecia na lista das orações e tinha sumido do mnemônico.",
            ],
          ],
          figura: <FigAdverbiais />,
          ex: [
            {
              f: "[Como|a|causal] estava doente, faltou.",
              p: [["Como", "= já que. **Causal**: o motivo."]],
            },
            {
              f: "Falou [tanto que|a|consecutiva] ficou afônico.",
              fonte: "Adaptado da VUNESP, TJ-SP, Escrevente, 2023",
              p: [["tanto que", "**Consecutiva**: a intensidade gera um resultado."]],
            },
            {
              f: "[Embora|a|concessiva] estivesse cansado, continuou trabalhando.",
              p: [["Embora", "**Concessiva**: o obstáculo existe e não impede."]],
              m: "“Estava cansado, **mas** continuou” usa adversativa. O fato é o mesmo, a estrutura e o modo do verbo mudam.",
            },
            {
              f: "[Se|a|condicional] você me ajudar, estudarei mais.",
              p: [["Se", "= caso. **Condicional**."]],
            },
            {
              f: "Os documentos foram organizados, [conforme|a|conformativa] instruiu o chefe.",
              fonte: "Adaptado da VUNESP, TJ-SP, Escrevente, 2023",
              p: [["conforme", "= como, segundo. **Conformativa**."]],
            },
            {
              f: "Ele escreve melhor [do que|a|comparativa] fala.",
              p: [["do que", "**Comparativa**: dois termos medidos entre si. O verbo costuma ficar subentendido."]],
            },
            {
              f: "Chegue cedo [para que|a|final] não corra riscos.",
              fonte: "Adaptado da VUNESP, TJ-SP, Escrevente, 2023",
              p: [["para que", "**Final**: o objetivo."]],
            },
            {
              f: "[Assim que|a|temporal] o portão abriu, todos entraram.",
              p: [["Assim que", "**Temporal**: quando."]],
            },
            {
              f: "[Quanto mais|a|proporcional] treino, [mais|a|proporcional] acerto.",
              p: [["Quanto mais ... mais", "**Proporcional**: os dois crescem juntos."]],
            },
          ],
        },
        {
          id: "reduzidas",
          titulo: "Orações reduzidas: sem conjunção e sem verbo conjugado",
          curto: "Orações reduzidas",
          oque:
            "Uma subordinada pode perder a conjunção se o verbo ficar no infinitivo, no gerúndio ou no particípio. Para descobrir o sentido, reponho o conectivo.",
          ex: [
            {
              f: "[Por|a|causa] [expressar|v|infinitivo] o vínculo com o Estado, a cidadania implica deveres.",
              fonte: "VUNESP, TJ-SP, Escrevente, 2023 (adaptado): a resposta era “causa”",
              p: [["Por expressar", "= **porque expressa**. Reduzida de infinitivo, causal."]],
            },
            {
              f: "[Terminada|v|particípio] a prova, saí.",
              p: [["Terminada a prova", "= **quando terminou a prova**. Reduzida de particípio, temporal."]],
            },
            {
              f: "Viajou pelo Brasil [divulgando|v|gerúndio] ideias.",
              fonte: "VUNESP, TJ-SP, Escrevente, 2023 (adaptado): equivalia a “para divulgar”",
              p: [["divulgando", "= **para divulgar**. O gerúndio também pode indicar finalidade. O contexto decide."]],
            },
            {
              f: "[Mesmo|a|concessão] [sabendo|v|gerúndio] a resposta, hesitou.",
              p: [["Mesmo sabendo", "= **embora soubesse**. Concessiva."]],
            },
            {
              f: "O candidato [aprovado|v|particípio] no concurso tomou posse.",
              p: [["aprovado no concurso", "= **que foi aprovado**. Adjetiva reduzida, sem pronome relativo à vista."]],
            },
          ],
          duvida: [
            "Todo gerúndio forma oração reduzida?",
            "Não. Em “está chovendo”, ele é o verbo principal de uma locução, e a oração é uma só. Forma reduzida quando está sozinho, sem auxiliar.",
          ],
        },
      ],
    },
  ],
};
