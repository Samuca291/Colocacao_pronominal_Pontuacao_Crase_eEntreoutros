import type { GrupoT } from "./nucleo";
import { FigMistura, FigTeste, FigHoras, FigParalelo } from "./figuras2";

/* ================================================================== */
export const grupoConceito: GrupoT = {
  id: "crase-conceito",
  titulo: "O que é crase e como testar",
  curto: "Conceito e teste",
  casos: [
    {
      id: "duas-pecas",
      titulo: "Azul com amarelo dá verde: só há crase com as duas peças",
      curto: "As duas peças",
      oque:
        "Crase é a fusão de dois “a” iguais. O primeiro é sempre a preposição {r:a}, exigida pelo termo anterior. O segundo é outro {t:a}, que vem do termo seguinte. O acento grave só avisa que os dois viraram um: {c:à}.",
      figura: <FigMistura />,
      corrige: [
        [
          "Crase é a fusão de preposição mais artigo",
          "crase é a fusão da preposição “a” com outro “a”: artigo, demonstrativo ou o “a” inicial de “aquele” e “a qual”",
          "A definição antiga só cobria um dos quatro casos e não explicava “àquele”, que nem tem artigo.",
        ],
      ],
      regra: [
        "**O segundo “a” pode ser:** o artigo {t:a, as} (“à lei”); o demonstrativo {t:a, as} = aquela (“à de verde”); o começo de {t:aquele, aquela, aquilo}; ou o “a” de {t:a qual, as quais}.",
        "**Preposição sozinha não dá crase. Artigo sozinho também não.** É por isso que decorar “antes de feminino tem crase” falha: feminino é pista de artigo, e não garante a preposição.",
      ],
      ex: [
        {
          f: "[Obedeceu|v|pede “a”|1] [às|c|a + as] regras do local.",
          p: [
            ["Obedeceu", "Quem obedece, obedece **a** alguma coisa. Está aqui a primeira peça."],
            ["às", "“**As** regras do local” são regras definidas. O artigo é a segunda peça."],
          ],
          m: "troque por masculino: “Obedeceu **aos** regulamentos”. Apareceram as duas peças separadas, “a” e “os”.",
        },
        {
          f: [
            ["ok", "[Conhece|v|sem preposição] [as|t|artigo] regras do local."],
            ["no", "Conhece [às|e|sobra acento] regras do local."],
          ],
          p: [
            ["Conhece", "Quem conhece, conhece alguma coisa. Não há preposição."],
            ["as", "Só existe a peça amarela. No masculino, “conhece **os** regulamentos”."],
          ],
        },
        {
          f: "[Obedeceu|v|pede “a”|1] [a|r|preposição] regras antigas.",
          p: [
            ["a", "Está no singular e “regras” no plural. Logo não é artigo, é só preposição."],
            ["regras antigas", "Sentido geral: regras quaisquer. No masculino, “obedeceu **a** regulamentos antigos”."],
          ],
          m: "“Obedeceu às regras antigas” também existe e fala daquelas regras já conhecidas. Muda o sentido, não a correção.",
        },
        {
          f: [
            ["ok", "O rapaz [foi|v|pede “a”|1] [à|c|a + a] cozinha."],
            ["no", "Ela [enxugou|v|sem preposição] [à|e|sobra acento] louça."],
          ],
          fonte: "VUNESP, Sorocaba, 2020 (reduzido)",
          p: [
            ["foi", "Ir **a** algum lugar."],
            ["enxugou", "Enxugar alguma coisa. “Louça” é feminino e tem artigo, mas falta a preposição."],
          ],
          mt: "Perceba:",
          m: "as duas palavras são femininas e as duas têm artigo. O verbo é que separa o certo do errado.",
        },
        {
          f: [
            ["no", "As organizações possibilitam [à|e|sobra acento] convivência com o semiárido."],
            ["ok", "As organizações [possibilitam|v|sem preposição] [a|t|artigo] convivência com o semiárido."],
          ],
          fonte: "Distrator da VUNESP, TJ-SP, Oficial de Justiça, 2023 (reduzido)",
          p: [
            ["possibilitam", "Possibilitar alguma coisa. Objeto direto."],
          ],
          m: "“possibilitam **à** família uma vida digna” tem crase. Agora há destinatário: possibilitar algo **a** alguém.",
        },
        {
          f: "Esta é a casa [à qual|c|a + a qual|1] me [referi|v|pede “a”].",
          p: [
            ["referi", "Referir-se **a** alguma coisa. A preposição sobe para antes do relativo."],
            ["à qual", "A segunda peça é o “a” de “a qual”."],
          ],
          m: "“Esta é a casa **a qual** comprei” não tem crase, porque comprar não pede preposição.",
        },
      ],
    },
    {
      id: "teste-masculino",
      titulo: "O teste do masculino, passo a passo",
      curto: "Teste do masculino",
      oque:
        "Troco a palavra feminina por uma masculina parecida e observo o que aparece. Serve para separar as peças que a escrita fundiu.",
      figura: <FigTeste />,
      passos: [
        "**Apareceu “ao” ou “aos”?** Havia preposição e artigo. Na feminina, “à” ou “às”.",
        "**Apareceu só “o” ou “os”?** Havia só artigo. Na feminina, “a” ou “as” sem acento.",
        "**Apareceu só “a”?** Havia só preposição. Na feminina, “a” sem acento.",
      ],
      ex: [
        {
          f: [
            ["ok", "Muitos não encontram emprego, o que é um [ônus|a|pede “a”|1] [à|c|a + a] Nação."],
            ["inf", "…o que é um ônus [ao|r|a + o] País."],
          ],
          fonte: "Alternativa correta da VUNESP, TJ-SP, Escrevente, 2023 (reduzida)",
          p: [
            ["ônus", "Ônus **a** alguém. Quem pede a preposição aqui é um substantivo, e não um verbo."],
            ["ao", "Deu “ao”: crase confirmada."],
          ],
        },
        {
          f: [
            ["ok", "Estamos [presenciando|v|sem preposição] [a|t|artigo] fadiga do material."],
            ["inf", "Estamos presenciando [o|t|artigo] desgaste do material."],
          ],
          fonte: "Lacuna da VUNESP, TJ-SP, Escrevente, 2024",
          p: [
            ["presenciando", "Presenciar algo. Parecido com “assistir a”, mas sem preposição."],
            ["o", "Deu só “o”: sem crase."],
          ],
          m: "“Estamos assistindo **à** fadiga” tem crase. O sentido é quase o mesmo, a regência é outra.",
        },
        {
          f: [
            ["ok", "Os novos métodos de [combate|a|pede “a”|1] [às|c|a + as] queimadas falharam."],
            ["inf", "Os novos métodos de combate [aos|r|a + os] incêndios falharam."],
          ],
          fonte: "Lacuna da VUNESP, TJ-SP, Escrevente, 2024 (adaptado)",
          p: [
            ["combate", "O verbo “combater” não pede preposição, o nome “combate” pede. Família igual, regência diferente."],
          ],
        },
        {
          f: [
            ["ok", "Uma inspiração [a|r|preposição] [milhões|n|masculino] de pessoas."],
            ["no", "Uma inspiração [à|e|não há artigo] milhões de pessoas."],
          ],
          fonte: "Lacuna da VUNESP, TJ-SP, Escrevente, 2025 (adaptado)",
          p: [
            ["milhões", "Já é masculino. Não preciso trocar nada: “**a** milhões”, só preposição."],
            ["pessoas", "É feminino, mas está longe. Quem encosta no “a” é “milhões”."],
          ],
        },
        {
          f: [
            ["ok", "O sentimento é [prejudicial|a|pede “a”|1] [à|c|a + a] pessoa que o esconde."],
            ["inf", "O sentimento é prejudicial [ao|r|a + o] indivíduo que o esconde."],
          ],
          fonte: "VUNESP, TJ-SP, Escrevente, 2021 (adaptado)",
          p: [
            ["prejudicial", "Adjetivo que pede “a”."],
            ["à pessoa que o esconde", "A oração “que o esconde” define a pessoa. Por isso há artigo."],
          ],
          m: "“prejudicial **a** quem o esconde” perde o acento. “Quem” não aceita artigo.",
        },
      ],
      duvida: [
        "Onde o teste deixa de servir",
        "Ele trata da fusão com artigo. Não funciona com locuções fixas (“às pressas”), com horas nem com “à moda de”. E a palavra masculina escolhida precisa ter o mesmo sentido, definido ou geral, senão o artigo aparece ou some por minha causa.",
      ],
    },
  ],
};

/* ================================================================== */
export const grupoObrigatoria: GrupoT = {
  id: "crase-obrigatoria",
  titulo: "Crase obrigatória",
  casos: [
    {
      id: "regencia-artigo",
      titulo: "Um termo pede “a” e o seguinte tem artigo",
      curto: "Regência + artigo",
      oque:
        "É o caso central. Um verbo, substantivo ou adjetivo exige a preposição, e o feminino seguinte vem com artigo.",
      regra: [
        "**O que observar primeiro:** a palavra que vem antes do “a”. É nela que a banca mexe. A VUNESP troca o verbo e pergunta se a crase se mantém.",
      ],
      ex: [
        {
          f: [
            ["ok", "Veículos eletrificados [chegaram|v|pede “a”|1] [às|c|a + as] ruas em 2022."],
            ["ok", "Veículos eletrificados [foram|v|pede “a”|1] [às|c|a + as] ruas em 2022."],
            ["ok", "Veículos eletrificados [tomaram|v|sem preposição] [as|t|artigo] ruas em 2022."],
          ],
          fonte: "VUNESP, TJ-SP, Escrevente, 2023: qual verbo mantém a crase?",
          p: [
            ["foram", "Ir a. Era a resposta."],
            ["tomaram", "Tomar algo. A crase some junto com a preposição."],
          ],
          m: "com “circularam”, seria “circularam **pelas** ruas”. A preposição é outra.",
        },
        {
          f: "Os pilares são o [respeito|a|pede “a”|1] [à|c|a + a] lei e a [obediência|a|pede “a”|3] [às|c|a + as] instituições.",
          fonte: "Alternativa correta da VUNESP, 2018 (reduzida)",
          p: [
            ["respeito", "Respeito **a** algo. O verbo “respeitar” não pede preposição: “respeitar a lei”."],
            ["obediência", "Aqui verbo e nome combinam: obedecer **a**, obediência **a**."],
          ],
        },
        {
          f: "O futebol [sobrepõe-se|v|pede “a”|1] [às|c|a + as] artes.",
          fonte: "Alternativa correta da VUNESP, TJ-SP, Escrevente, 2010 (reduzida)",
          p: [
            ["sobrepõe-se", "Uma coisa se sobrepõe **a** outra. O “se” é parte do verbo e não atrapalha."],
          ],
        },
        {
          f: "O sentido da expressão pode [levar|v|pede “a”|1] [à|c|a + a] compreensão equivocada.",
          fonte: "Alternativa correta da VUNESP, TJ-SP, Oficial de Justiça, 2023 (reduzida)",
          p: [
            ["levar", "Levar **a** um resultado."],
            ["compreensão", "Feminino com artigo. No masculino: “levar **ao** entendimento equivocado”."],
          ],
          m: "“levar **a** compreender mal” perde o acento, pois “compreender” é verbo.",
        },
        {
          f: "Os problemas estão [relacionados|a|pede “a”|1] [à|c|a + a] pandemia.",
          fonte: "Lacuna da VUNESP, TJ-SP, Escrevente, 2021 (adaptado)",
          p: [
            ["relacionados", "Relacionado **a** algo. Particípios e adjetivos também comandam preposição."],
          ],
        },
        {
          f: "Calvin [recorre|v|pede “a”|1] [à|c|a + a] biblioteca para fazer seus trabalhos.",
          fonte: "Alternativa correta da VUNESP, FITO, 2020 (reduzida)",
          p: [
            ["recorre", "Recorrer **a** algo."],
          ],
          m: "as erradas usavam “busca”, “vê”, “frequenta” e “imagina”, todos sem preposição. Quatro femininos iguais, quatro verbos que não pedem “a”.",
        },
      ],
    },
    {
      id: "aquele",
      titulo: "Àquele, àquela, àquilo",
      oque:
        "Quando o termo anterior pede “a”, essa preposição se funde com o “a” inicial de “aquele, aquela, aquilo”. Vale também diante de masculino.",
      regra: [
        "**Teste:** troco por “este, esta, isto”. Se aparecer “**a** este”, há crase. Se aparecer só “este”, não há.",
      ],
      corrige: [
        [
          "(AQUELA) trocada por (A ESTÁ)",
          "“aquela” trocada por “a esta”",
          "“Está” é verbo. O demonstrativo é “esta”, sem acento.",
        ],
        [
          "“Chegamos àquele lugar” (Chegamos a esta cidade)",
          "“Chegamos àquele lugar” (Chegamos a este lugar)",
          "A frase do teste precisa manter o mesmo substantivo.",
        ],
      ],
      ex: [
        {
          f: "[Chegamos|v|pede “a”|1] [àquela|c|a + aquela] cidade.",
          p: [
            ["Chegamos", "Chegar **a** algum lugar."],
            ["àquela", "Teste: “Chegamos **a esta** cidade”. Apareceu a preposição."],
          ],
          m: "“Visitamos aquela cidade” dá “Visitamos **esta** cidade”. Sem preposição, sem crase.",
        },
        {
          f: "[Voltou|v|pede “a”|1] [àquele|c|a + aquele] lugar.",
          p: [
            ["àquele", "“Lugar” é masculino, e mesmo assim há crase. A segunda peça é a letra inicial de “aquele”, não um artigo feminino."],
          ],
        },
        {
          f: "O coração [corresponderia|v|pede “a”|1] mesmo [àquela|c|a + aquela] forma bonita dos postais?",
          fonte: "Lacuna da VUNESP, TJ-SP, Escrevente, 2024 (adaptado)",
          p: [
            ["corresponderia", "Corresponder **a** algo."],
            ["mesmo", "Está no meio e não interfere. A preposição passa por cima dele."],
          ],
        },
        {
          f: "É possível [adicionar|v|pede “a”|1] novas cláusulas [àquelas|c|a + aquelas] já estipuladas por lei.",
          fonte: "Alternativa correta da VUNESP, TJM-SP, 2023 (reduzida)",
          p: [
            ["adicionar", "Adicionar uma coisa **a** outra. “Novas cláusulas” é o objeto direto, e “àquelas” é o indireto."],
          ],
        },
        {
          f: "Não me [refiro|v|pede “a”|1] [àquilo|c|a + aquilo] que ele disse.",
          p: [
            ["àquilo", "Teste: “Não me refiro **a isto**”."],
          ],
          m: "“Não esqueço aquilo que ele disse” fica sem acento. Esquecer, sem pronome, não pede preposição.",
        },
        {
          f: [
            ["ok", "[Agradeci|v|pede “a”|1] [àquele|c|a + aquele] vizinho bondoso."],
            ["ok", "[Encontrei|v|sem preposição] [aquele|t|sem preposição] vizinho bondoso."],
          ],
          p: [
            ["Agradeci", "Agradecer **a** alguém."],
            ["Encontrei", "Encontrar alguém."],
          ],
        },
      ],
    },
    {
      id: "locucoes-femininas",
      titulo: "Locuções femininas: conjuntivas, adverbiais e prepositivas",
      curto: "Locuções femininas (CAP)",
      oque:
        "Expressões fixas com núcleo feminino levam acento por tradição: “às pressas, à noite, à medida que, à procura de”. O atalho “CAP” do caderno lembra os três tipos: Conjuntiva, Adverbial e Prepositiva.",
      regra: [
        "**Onde o atalho falha:** o núcleo tem de ser feminino. “A pé, a prazo, a cavalo, a lápis” não levam acento.",
      ],
      ex: [
        {
          f: "Ele saiu [às pressas|c|adverbial de modo].",
          p: [
            ["às pressas", "Responde a “como?”. Locução adverbial."],
          ],
          m: "“Ele tem as pressas de sempre” não é locução. “As pressas” virou objeto direto.",
        },
        {
          f: "[À medida que|c|conjuntiva] o céu escurece, as flores murcham.",
          p: [
            ["À medida que", "Liga duas orações com ideia de proporção. Locução conjuntiva."],
          ],
          m: "“A medida que ele tomou foi correta” não leva acento. “Medida” quer dizer providência e é o sujeito.",
        },
        {
          f: "Os especialistas estão [à procura de|c|prepositiva] soluções para o tratamento do lixo.",
          fonte: "Alternativa correta da VUNESP, TJ-SP, Escrevente, 2011",
          p: [
            ["à procura de", "Termina em preposição (“de”) e liga um nome. Locução prepositiva."],
          ],
          m: "a mesma prova trazia “andam à pé” e “muito à fazer”. Masculino e verbo não aceitam o acento.",
        },
        {
          f: [
            ["ok", "[Às vezes|c|= de vez em quando] ele se atrasa."],
            ["ok", "[As vezes|t|= as ocasiões] em que se atrasou foram poucas."],
          ],
          p: [
            ["Às vezes", "Tempo. Troque por “de vez em quando”."],
            ["As vezes", "Sujeito de “foram”. Troque por “as ocasiões”."],
          ],
        },
        {
          f: "Não é [à toa|c|adverbial] que se investe tanto na divulgação do produto.",
          fonte: "Lacuna da VUNESP, 2018 (adaptado)",
          p: [
            ["à toa", "Locução adverbial: sem motivo."],
          ],
        },
        {
          f: "Vendemos [à vista|c|núcleo feminino] e [a prazo|r|núcleo masculino].",
          p: [
            ["à vista", "“Vista” é feminino."],
            ["a prazo", "“Prazo” é masculino. Só preposição."],
          ],
          mt: "Perceba:",
          m: "as duas expressões têm a mesma função na frase. O gênero do núcleo é a única diferença.",
        },
        {
          f: "A Ilha Fiscal era um posto alfandegário no Rio de Janeiro, [à época|c|adverbial] capital do Brasil.",
          fonte: "Alternativa correta da VUNESP, EBSERH, 2020",
          p: [
            ["à época", "Locução de tempo: “naquele tempo”."],
          ],
        },
      ],
    },
    {
      id: "horas",
      titulo: "Horas: “das” combina com “às”, “de” combina com “a”",
      curto: "Horas",
      oque:
        "Hora marcada leva crase: “às 10h”. Em intervalo, os dois lados precisam ter a mesma estrutura.",
      figura: <FigHoras />,
      corrige: [
        [
          "De 5h as 6h da manhã",
          "de 5h a 6h",
          "Sem artigo no primeiro lado, não há artigo no segundo. Fica só a preposição “a”.",
        ],
        [
          "Das 14h às 15h da tarde",
          "das 14h às 15h",
          "“14h” já informa que é de tarde. O mesmo vale para “das oito às vinte da tarde”.",
        ],
      ],
      regra: [
        "**Depois de outra preposição** (“para, desde, após, entre, perante”), não há crase: “marcada para as 10h”. A exceção é “até”, que aceita as duas formas.",
      ],
      ex: [
        {
          f: "Ele saiu [às|c|a + as] 10h.",
          p: [
            ["às", "Teste com “meio-dia”: “saiu **ao** meio-dia”. Deu “ao”."],
          ],
        },
        {
          f: "O atendimento é [das|r|de + as] 14h [às|c|a + as] 15h.",
          p: [
            ["das", "“De” com o artigo “as”."],
            ["às", "“A” com o artigo “as”. Os dois lados têm artigo."],
          ],
        },
        {
          f: [
            ["ok", "Trabalhei [de|r|sem artigo] 5h [a|r|sem artigo] 6h por dia."],
            ["no", "Trabalhei de 5h [às|e|par quebrado] 6h por dia."],
          ],
          p: [
            ["de ... a", "Sem artigo nos dois lados. Aqui a frase pode indicar duração: entre cinco e seis horas."],
          ],
          m: "“Trabalhei das 5h às 6h” informa o horário: comecei às cinco e terminei às seis.",
        },
        {
          f: [
            ["ok", "A reunião foi marcada [para|r|já é preposição] [as|t|artigo] 10h."],
            ["ok", "Ele está aqui [desde|r|já é preposição] [as|t|artigo] 8h."],
          ],
          p: [
            ["para", "Já existe uma preposição. A preposição “a” não aparece, então falta a peça azul."],
          ],
        },
        {
          f: [
            ["ok", "O voo chega [à|c|a + a] uma hora da tarde."],
            ["ok", "O voo chega daqui [a|r|preposição] uma hora."],
          ],
          p: [
            ["à uma hora", "É 13h. “Uma” é numeral e a hora é marcada. Troque por “às duas”: “às duas horas da tarde”."],
            ["a uma hora", "É o tempo que falta. Troque por “duas”: “daqui **a** duas horas”."],
          ],
          mt: "Perceba:",
          m: "“nunca há crase antes de uma” é meia verdade. Vale para o artigo indefinido, não para o numeral que marca hora.",
        },
        {
          f: [
            ["no", "A diarista trabalha de segunda [à|e|par quebrado] sábado."],
            ["ok", "A diarista trabalha [de|r|sem artigo] segunda [a|r|sem artigo] sábado."],
          ],
          fonte: "Distrator da VUNESP, Sorocaba, 2020",
          p: [
            ["de segunda", "Sem artigo."],
            ["a sábado", "“Sábado” é masculino, o que já impediria a crase. Mas “de segunda **a** sexta” também não tem, pelo mesmo motivo do intervalo."],
          ],
        },
      ],
    },
    {
      id: "moda-de",
      titulo: "À moda de, à maneira de, escritas ou escondidas",
      curto: "À moda de",
      oque:
        "Quando “à moda de” ou “à maneira de” está subentendido, a crase aparece até antes de nome masculino: “cantava {c:à} Roberto Carlos”.",
      regra: [
        "**Condição:** a expressão tem de caber na frase com o sentido de estilo. Se não couber, vale a regra comum, e masculino não tem crase.",
      ],
      ex: [
        {
          f: "Cantava [à|c|à moda de] [moda de|u] Roberto Carlos.",
          p: [
            ["à", "O acento pertence a “à moda”, que ficou escondida."],
            ["Roberto Carlos", "É masculino, mas o “à” não se liga a ele."],
          ],
        },
        {
          f: [
            ["ok", "Ele escreve [à|c|à moda de] Machado de Assis."],
            ["ok", "Ele se [refere|v|pede “a”|1] [a|r|preposição] Machado de Assis."],
          ],
          p: [
            ["escreve à", "Escreve no estilo de Machado."],
            ["refere a", "Fala de Machado. “À moda de” não cabe."],
          ],
          mt: "Perceba:",
          m: "o nome é o mesmo e o acento muda. Primeiro testo se “à moda de” cabe.",
        },
        {
          f: "Pediu um bife [à|c|à moda] milanesa.",
          p: [
            ["à milanesa", "À moda de Milão. O adjetivo feminino concorda com “moda”."],
          ],
        },
        {
          f: "Fez um gol [à|c|à moda de] Pelé.",
          p: [
            ["à Pelé", "No estilo de Pelé."],
          ],
          m: "“Entregou a bola **a** Pelé” não tem crase. Ali Pelé é quem recebe.",
        },
        {
          f: "Comemos frango [a|r|sem “moda”] passarinho e bife [a|r|sem “moda”] cavalo.",
          p: [
            ["a passarinho", "Nomes fixos de pratos com núcleo masculino. A grafia consagrada é sem acento."],
          ],
        },
        {
          f: "Saiu [à|c|à moda] francesa, sem se despedir.",
          p: [
            ["à francesa", "Modo de sair. “À moda francesa”."],
          ],
          m: "“Saiu a francesa” informa que uma mulher francesa saiu.",
        },
      ],
    },
    {
      id: "paralelismo",
      titulo: "Paralelismo sintático: o que entra de um lado entra do outro",
      curto: "Paralelismo sintático",
      oque:
        "No caderno, este título estava vazio. Paralelismo é manter a mesma estrutura em termos ligados. Na crase, isso significa: se o primeiro termo tem artigo, o segundo também tem.",
      figura: <FigParalelo />,
      regra: [
        "**Como conferir:** cubro o segundo termo e olho o primeiro. Tem artigo? Então o segundo leva artigo, e a crase aparece se houver a preposição “a”. Não tem? Então fica só a preposição.",
      ],
      corrige: [
        [
          "“Prefiro feijão à picanha”",
          "“Prefiro o feijão à picanha” ou “Prefiro feijão a picanha”",
          "O primeiro termo estava sem artigo e o segundo com. O paralelismo pede os dois iguais.",
        ],
      ],
      ex: [
        {
          f: [
            ["ok", "Prefiro [o|t|artigo] feijão [à|c|a + a] picanha."],
            ["ok", "Prefiro feijão [a|r|preposição] picanha."],
            ["no", "Prefiro feijão [à|e|par quebrado] picanha."],
          ],
          p: [
            ["o feijão à picanha", "Com artigo nos dois."],
            ["feijão a picanha", "Sem artigo nos dois."],
          ],
          m: "“Prefiro o feijão **ao** arroz” e “Prefiro feijão **a** arroz” mostram o mesmo par no masculino.",
        },
        {
          f: "[Referiu-se|v|pede “a”] [ao|r|a + o] outro rapaz e [à|c|a + a] outra moça.",
          p: [
            ["ao outro rapaz", "Preposição e artigo no primeiro termo."],
            ["à outra moça", "O verbo está longe, mas continua comandando. Repito a preposição e o artigo."],
          ],
          m: "“Referiu-se ao outro rapaz e **a** outra moça” quebra o par.",
        },
        {
          f: [
            ["ok", "Dedicou-se [à|c|a + a] família e [ao|r|a + o] trabalho."],
            ["ok", "Dedicou-se [a|r|preposição] família e [a|r|preposição] trabalho."],
          ],
          p: [
            ["à ... ao", "Família e trabalho definidos: os dele."],
            ["a ... a", "Sentido geral, sem artigo nos dois."],
          ],
        },
        {
          f: [
            ["ok", "Leia [da|r|de + a] página 10 [à|c|a + a] 20."],
            ["ok", "Leia [as páginas|n|sem “da”] 10 [a|r|preposição] 20."],
          ],
          p: [
            ["da ... à", "“Página” está subentendida no segundo termo: “à página 20”."],
            ["as páginas", "Não há “da” do primeiro lado, então o segundo fica só com a preposição."],
          ],
          m: "“Leia da página 10 a 20” quebra o par. Se o primeiro lado tem artigo, o segundo também precisa ter.",
        },
        {
          f: "A visita vai [da|r|de + a] biblioteca [à|c|a + a] sala de leitura.",
          p: [
            ["da biblioteca", "“De” com artigo."],
            ["à sala", "“A” com artigo."],
          ],
        },
        {
          f: [
            ["no", "Era favorável à reforma e [a|e|quebrou o par] mudança das regras."],
            ["ok", "Era [favorável|a|pede “a”|1] [à|c|a + a] reforma e [à|c|a + a] mudança das regras."],
          ],
          p: [
            ["favorável", "Comanda os dois complementos."],
            ["à mudança", "Se o primeiro tem acento, o segundo, na mesma situação, também tem."],
          ],
        },
      ],
    },
  ],
};
