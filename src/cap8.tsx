import type { CapituloT } from "./nucleo";
import { FigHaver, FigNucleo } from "./figuras5";

export const cap8: CapituloT = {
  id: "concordancia",
  titulo: "Concordância verbal e nominal",
  curto: "Concordância",
  intro:
    "Este capítulo é novo. O item estava no edital que abre o seu caderno, mas não havia anotação sobre ele. E é o tópico de gramática que mais caiu para Escrevente. A pergunta é sempre a mesma: esta palavra se ajusta a quem?",
  figura: <FigNucleo />,
  grupos: [
    {
      id: "concordancia-verbal",
      titulo: "Concordância verbal",
      casos: [
        {
          id: "cv-nucleo",
          titulo: "O verbo concorda com o núcleo do sujeito",
          curto: "Verbo e núcleo do sujeito",
          oque:
            "Núcleo é a palavra principal do sujeito, a que sobra quando retiro os complementos. O verbo se ajusta a ela em número e pessoa, esteja perto ou longe, antes ou depois.",
          passos: [
            "**Pergunto “quem?” ou “o quê?” ao verbo.** A resposta é o sujeito inteiro.",
            "**Corto o que vem com preposição.** O que sobra é o núcleo.",
            "**Comparo só essas duas palavras.** O resto da frase não entra na conta.",
          ],
          ex: [
            {
              f: "No Rio Solimões, [faltam|v|plural|1] [condições|s|núcleo] de sobrevivência aos peixes.",
              fonte: "Alternativa correta da VUNESP, TJ-SP, Escrevente, 2024 (reduzida)",
              p: [
                ["condições", "O que falta? Condições. É o sujeito, depois do verbo."],
                ["faltam", "Plural, por causa de “condições”. “Solimões” e “peixes” não influenciam."],
              ],
              m: "“Falta **condição** de sobrevivência aos peixes” fica no singular.",
            },
            {
              f: [
                ["no", "A sensação de abandono dos moradores [aumentaram|e|olhou para “moradores”]."],
                ["ok", "A [sensação|s|núcleo] de abandono dos moradores [aumentou|v|singular|0]."],
              ],
              p: [
                ["sensação", "“De abandono” e “dos moradores” têm preposição. Cortados os dois, sobra o núcleo."],
                ["moradores", "É a palavra mais próxima do verbo, e é por isso que engana."],
              ],
            },
            {
              f: [
                ["no", "Orlando Pantera [transpõem|e|plural] para a canção o sentir das gentes dos campos."],
                ["ok", "[Orlando Pantera|s|núcleo] [transpõe|v|singular|0] para a canção o sentir das gentes dos campos."],
              ],
              fonte: "Distrator da VUNESP, TJ-SP, Escrevente, 2025 (reduzido)",
              p: [
                ["transpõe", "Uma pessoa só. “Transpõem” é a forma do plural, e na fala as duas soam quase iguais."],
              ],
              m: "o mesmo cuidado vale para “ele **tem**, eles **têm**”, “ele **mantém**, eles **mantêm**”. O acento é a marca do plural.",
            },
            {
              f: [
                ["no", "[Existe|e|singular] sentimentos que abafam a alma."],
                ["ok", "[Existem|v|plural|1] [sentimentos|s|núcleo] que [abafam|v|plural|1] a alma."],
              ],
              fonte: "Adaptado da VUNESP, TJ-SP, Escrevente, 2021",
              p: [
                ["Existem", "O sujeito veio depois. Ordem direta: “Sentimentos existem”."],
                ["abafam", "O “que” retoma “sentimentos”. O verbo concorda com o nome retomado."],
              ],
            },
            {
              f: [
                ["no", "A plateia [acompanharam|e|plural] uma introdução apoteótica."],
                ["ok", "A [plateia|s|coletivo] [acompanhou|v|singular|0] uma introdução apoteótica."],
              ],
              fonte: "Distrator da VUNESP, TJ-SP, Escrevente, 2023 (reduzido)",
              p: [["plateia", "Coletivo: muita gente na ideia, singular na forma. O verbo olha a forma."]],
            },
          ],
          duvida: [
            "Por mais que o plural esteja encostado no verbo, ainda preciso achar o núcleo.",
            "Uma palavra com preposição antes (“dos moradores”) nunca é núcleo do sujeito. Se eu cortar primeiro e comparar depois, a isca some. Só em “a maioria de” e expressões parecidas o verbo pode acompanhar o especificador.",
          ],
        },
        {
          id: "cv-haver",
          titulo: "Haver, fazer e existir",
          oque:
            "“Haver” com sentido de existir e “fazer” indicando tempo não têm sujeito. Ficam no singular. “Existir” tem sujeito e concorda normalmente.",
          figura: <FigHaver />,
          ex: [
            {
              f: [
                ["no", "No Brasil, [haverão|e|não tem sujeito] 11 shows na maratona."],
                ["ok", "No Brasil, [haverá|v|singular] 11 shows na maratona."],
              ],
              fonte: "Distrator da VUNESP, TJ-SP, Escrevente, 2023 (reduzido)",
              p: [["haverá", "= existirá. “11 shows” é objeto, não sujeito."]],
              m: "“**Existirão** 11 shows” vai ao plural. O sentido é o mesmo, e a concordância é outra.",
            },
            {
              f: [
                ["no", "Embora já [hajam|e|não tem sujeito] algoritmos para isso, muito mais está por vir."],
                ["ok", "Embora já [haja|v|singular] algoritmos para isso, muito mais está por vir."],
              ],
              fonte: "Distrator da VUNESP, IPSM, 2018 (adaptado)",
              p: [["haja", "Subjuntivo de “haver”. A regra vale em qualquer tempo e modo: “houve problemas”, “havia dúvidas”."]],
            },
            {
              f: [
                ["no", "[Fazem|e|tempo decorrido] dez anos que passei no concurso."],
                ["ok", "[Faz|v|singular] dez anos que passei no concurso."],
              ],
              p: [["Faz", "Indica tempo decorrido. Não há quem pratique a ação."]],
              m: "“Os alunos **fazem** dez exercícios” tem sujeito, e o verbo concorda.",
            },
            {
              f: [
                ["ok", "[Deve haver|v|singular] outras soluções."],
                ["ok", "[Devem existir|v|plural|1] outras [soluções|s|núcleo]."],
              ],
              p: [
                ["Deve haver", "O auxiliar herda a impessoalidade de “haver” e fica no singular."],
                ["Devem existir", "“Existir” tem sujeito, e quem flexiona é o auxiliar."],
              ],
            },
            {
              f: "Os [candidatos|s|núcleo] já [haviam saído|v|plural|0] quando o sinal tocou.",
              p: [["haviam", "Aqui “haver” é auxiliar e equivale a “tinham”. Não significa existir, então concorda."]],
              mt: "Perceba:",
              m: "“haver nunca vai ao plural” é falso. Troco por “existir” e por “ter”: se couber “existir”, singular. Se couber “ter”, concorda.",
            },
          ],
        },
        {
          id: "cv-composto",
          titulo: "Sujeito composto",
          oque:
            "Dois núcleos antes do verbo pedem plural. Depois do verbo, há duas opções: plural ou concordância com o núcleo mais próximo.",
          ex: [
            {
              f: [
                ["no", "A universidade e o mundo todo se [lembrará|e|singular] de Stephen Hawking."],
                ["ok", "A [universidade|s|1º] e o [mundo|s|2º] todo [lembrar-se-ão|v|plural|0,1] de Stephen Hawking."],
              ],
              fonte: "VUNESP, TJ-SP, Escrevente, 2025 (reduzido)",
              p: [["universidade ... mundo", "Dois núcleos, antes do verbo. Só plural."]],
            },
            {
              f: "[Apresentaram-se|v|plural|1,2] em São Paulo [Coldplay|s|1º] e [Seu Jorge|s|2º].",
              fonte: "Alternativa correta da VUNESP, TJ-SP, Escrevente, 2023 (reduzida)",
              p: [["Apresentaram-se", "O sujeito composto veio depois. O plural é a escolha mais comum."]],
              m: "“**Apresentou-se** Coldplay e Seu Jorge” também é aceito, com o verbo olhando só o primeiro.",
            },
            {
              f: "[Interessa|v|singular|1] à China o [prolongamento|s|mais próximo] da guerra e a [sustentação|s|2º] do regime.",
              fonte: "Alternativa correta da VUNESP, TJ-SP, Escrevente, 2024 (reduzida)",
              p: [
                ["Interessa", "Singular, concordando com “prolongamento”. É a opção que parece errada e não é."],
                ["sustentação", "O segundo núcleo não obriga o plural quando está depois do verbo."],
              ],
              mt: "Perceba:",
              m: "com o sujeito na frente, a liberdade acaba: “O prolongamento da guerra e a sustentação do regime **interessam** à China”.",
            },
            {
              f: [
                ["no", "Para os cabo-verdianos, o país e os seus ritmos [conta|e|singular] com um amor sem paralelo."],
                ["ok", "Para os cabo-verdianos, o [país|s|1º] e os seus [ritmos|s|2º] [contam|v|plural|0,1] com um amor sem paralelo."],
              ],
              fonte: "Distrator da VUNESP, TJ-SP, Escrevente, 2025 (adaptado)",
              p: [["contam", "Dois núcleos antes. “Para os cabo-verdianos” não participa."]],
            },
            {
              f: [
                ["ok", "Pedro [ou|k|exclui] Ana [presidirá|v|singular] a sessão."],
                ["ok", "Pedro [ou|k|soma] Ana [podem ajudar|v|plural] você."],
              ],
              p: [
                ["presidirá", "Só um dos dois vai presidir. Exclusão, singular."],
                ["podem ajudar", "Qualquer um dos dois serve. A ideia se aplica a ambos."],
              ],
            },
          ],
        },
        {
          id: "cv-especiais",
          titulo: "A maioria, porcentagem, mais de um, que e quem",
          curto: "Expressões que confundem",
          oque:
            "Nestas expressões, a forma e a ideia não coincidem. Algumas aceitam duas concordâncias, outras só uma.",
          ex: [
            {
              f: [
                ["fac", "A [maioria|s|núcleo] dos candidatos [faltou|v|singular|0]."],
                ["fac", "A maioria dos [candidatos|s|especificador] [faltaram|v|plural|0]."],
              ],
              p: [
                ["faltou", "Concorda com “maioria”, na forma."],
                ["faltaram", "Concorda com “candidatos”, na ideia. Vale também para “parte de”, “metade de”, “grande número de”."],
              ],
              m: "“A maioria **faltou**”, sem o especificador, só aceita o singular.",
            },
            {
              f: "Nada menos que 16,4% dos [jovens|s|especificador] não a [conseguem|v|plural|0].",
              fonte: "Do texto da prova VUNESP, TJ-SP, Escrevente, 2023 (reduzido)",
              p: [["jovens", "Com porcentagem, o verbo costuma concordar com o nome que vem depois do “de”."]],
              m: "“16,4% da **população** não a consegue” fica no singular, porque o nome é singular.",
            },
            {
              f: "[Mais de um|s|expressão] candidato [faltou|v|singular].",
              p: [["Mais de um", "A ideia é de dois ou mais, e mesmo assim o verbo fica no singular. “Mais de **dois** candidatos faltaram”."]],
            },
            {
              f: "São [poucos|s|retomado] que [mantêm|v|plural|0] uma relação com o sentir das gentes.",
              fonte: "Alternativa correta da VUNESP, TJ-SP, Escrevente, 2025 (reduzida)",
              p: [["mantêm", "O “que” retoma “poucos”. Plural, com acento circunflexo."]],
            },
            {
              f: [
                ["ok", "Fui [eu|s|retomado] [que|k|relativo] [fiz|v|1ª pessoa|0]."],
                ["ok", "Fui eu [quem|s|sujeito] [fez|v|3ª pessoa|0]."],
              ],
              p: [
                ["que fiz", "“Que” passa a pessoa de “eu” para o verbo."],
                ["quem fez", "“Quem” é o próprio sujeito e leva o verbo para a 3ª pessoa."],
              ],
            },
            {
              f: "Ela foi uma das [candidatas|s|retomado] que mais [estudaram|v|plural|0].",
              p: [["estudaram", "Entre as que mais estudaram, ela é uma. O plural é a forma mais recomendada."]],
            },
          ],
        },
        {
          id: "cv-ser",
          titulo: "Verbo “ser” com horas, datas e quantidades",
          curto: "Verbo “ser”",
          oque:
            "“Ser” muitas vezes não concorda com o sujeito, e sim com o que vem depois. É o único verbo que faz isso com frequência.",
          ex: [
            {
              f: [
                ["no", "[Foi|e|singular] 15 minutos de atraso."],
                ["ok", "[Foram|v|plural|1] 15 [minutos|s|quantidade] de atraso."],
              ],
              fonte: "Distrator da VUNESP, TJ-SP, Escrevente, 2023 (reduzido)",
              p: [["Foram", "Tempo expresso em número plural. O verbo acompanha “minutos”."]],
            },
            {
              f: "[É|v|singular] uma hora; daqui a pouco [são|v|plural] duas.",
              p: [["É ... são", "Concorda com o numeral das horas. “É meio-dia”, “são doze horas”."]],
            },
            {
              f: [
                ["ok", "Hoje [são|v|plural] dez de maio."],
                ["ok", "Hoje [é|v|singular] dia dez de maio."],
              ],
              p: [["são dez", "Concorda com o número."], ["é dia", "A palavra “dia” aparece e leva o verbo ao singular."]],
            },
            {
              f: "Cinco reais [é|v|singular] [pouco|n|avaliação].",
              p: [["é pouco", "Com “pouco, muito, suficiente”, a quantia é vista como um bloco só."]],
            },
            {
              f: "O problema [são|v|plural|1] os [prazos|s|predicativo].",
              p: [["prazos", "Entre um singular e um plural de coisas, “ser” prefere o plural."]],
              m: "“O problema **era** ele” fica no singular. Se um dos lados é pessoa, ela vence.",
            },
          ],
        },
      ],
    },
    {
      id: "concordancia-nominal",
      titulo: "Concordância nominal",
      casos: [
        {
          id: "cn-regra",
          titulo: "Adjetivo e particípio acompanham o nome",
          curto: "Adjetivo e particípio",
          oque:
            "Artigo, adjetivo, pronome e particípio se ajustam em gênero e número ao substantivo a que se referem. O erro aparece quando os dois estão distantes.",
          ex: [
            {
              f: "As [águas|n|feminino plural] abundantes foram [reduzidas|n|feminino plural|0] a um riacho fantasma.",
              fonte: "Alternativa correta da VUNESP, TJ-SP, Escrevente, 2024 (reduzida)",
              p: [["reduzidas", "Particípio com “ser” varia. Acompanha “águas”."]],
              m: "com “ter” e “haver”, o particípio não varia: “A seca **tinha reduzido** as águas”.",
            },
            {
              f: [
                ["no", "A imposição de um modelo veio sendo [construído|e|olhou para “modelo”] ao longo do tempo."],
                ["ok", "A [imposição|n|feminino] de um modelo veio sendo [construída|n|feminino|0] ao longo do tempo."],
              ],
              fonte: "Distrator da VUNESP, TJ-SP, Escrevente, 2023 (adaptado)",
              p: [["imposição", "É o núcleo. “Modelo” tem preposição antes e serve de isca, como na concordância verbal."]],
            },
            {
              f: [
                ["no", "Ouviam-se os instrumentos sendo [tocado|e|singular] pela banda."],
                ["ok", "Ouviam-se os [instrumentos|n|masculino plural] sendo [tocados|n|masculino plural|0] pela banda."],
              ],
              fonte: "Distrator da VUNESP, TJ-SP, Escrevente, 2023 (adaptado)",
              p: [["tocados", "Os instrumentos é que são tocados."]],
            },
            {
              f: [
                ["no", "[Está ameaçado|e|dois erros] pelos computadores muitos dos empregos."],
                ["ok", "[Estão|v|plural|2] [ameaçados|n|plural|2] pelos computadores [muitos|s|núcleo] dos empregos."],
              ],
              fonte: "Distrator da VUNESP, IPSM, 2018 (reduzido)",
              p: [["muitos", "Sujeito no fim da frase. Comanda o verbo e o particípio ao mesmo tempo."]],
            },
            {
              f: "Os [tormentos|n|masculino] e a [angústia|n|feminino] [inerentes|n|plural|0,1] à criação são alvo de queixa.",
              fonte: "Adaptado de alternativa da VUNESP, PM-SP, 2017",
              p: [["inerentes", "Refere-se aos dois nomes. Com gêneros diferentes, o adjetivo vai para o masculino plural (aqui a forma é a mesma nos dois gêneros)."]],
              m: "“Os tormentos e a angústia **profundos**” se refere aos dois. “A angústia **profunda**” se refere só ao mais próximo.",
            },
            {
              f: "A [relação|n|feminino] [luso-japonesa|n|só o último varia|0] difere do [comércio|n|masculino] [sino-brasileiro|n|só o último varia|2].",
              fonte: "Lacunas da VUNESP, TJ-SP, Escrevente, 2024 (adaptado)",
              p: [["luso-japonesa", "Em adjetivo composto, só o último elemento concorda. O primeiro não se altera."]],
            },
          ],
        },
        {
          id: "cn-palavras",
          titulo: "Meio, bastante, anexo, obrigado, é proibido",
          curto: "Palavras que ora variam, ora não",
          oque:
            "A mesma palavra pode acompanhar um substantivo, e então varia, ou modificar um verbo ou adjetivo, e então fica parada.",
          regra: [
            "**Teste:** troque por “muito”. Se sair “muitos” ou “muitas”, a palavra varia. Se continuar “muito”, não varia.",
          ],
          ex: [
            {
              f: [
                ["ok", "Tinham [bastantes|n|= muitos|1] [interesses|n|plural] comerciais."],
                ["ok", "Estavam [bastante|n|= muito] cansados."],
              ],
              fonte: "Primeira frase: alternativa correta da VUNESP, TJ-SP, Escrevente, 2024 (reduzida)",
              p: [
                ["bastantes", "Acompanha “interesses”. “**Muitos** interesses”."],
                ["bastante", "Intensifica “cansados”. “**Muito** cansados”."],
              ],
              mt: "Perceba:",
              m: "“bastantes” soa estranho e está certo. A banca conta com essa estranheza.",
            },
            {
              f: [
                ["ok", "Era meio-dia e [meia|n|= meia hora]."],
                ["ok", "A testemunha estava [meio|n|= um pouco] nervosa."],
              ],
              fonte: "Primeira frase: lacuna da VUNESP, TJ-SP, Escrevente, 2025",
              p: [["meia", "Meia **hora**. Concorda com o nome subentendido."], ["meio", "= um pouco. Advérbio, não varia. “Meia nervosa” é erro."]],
            },
            {
              f: "Trouxeram [duzentos e cinquenta|n|masculino|1] [gramas|n|masculino] de um asteroide.",
              fonte: "Lacuna da VUNESP, TJ-SP, Escrevente, 2025 (adaptado)",
              p: [["gramas", "Unidade de peso é masculina: **o** grama. “A grama” é a do jardim."]],
            },
            {
              f: [
                ["ok", "Seguem [anexas|n|feminino plural|1] as [certidões|n|feminino plural]."],
                ["ok", "Seguem [em anexo|n|não varia] as certidões."],
              ],
              p: [["anexas", "É adjetivo e concorda."], ["em anexo", "É locução e fica fixa."]],
            },
            {
              f: [
                ["ok", "É [proibido|n|sem artigo] entrada de animais."],
                ["ok", "É [proibida|n|com artigo|1] [a entrada|n|definida] de animais."],
              ],
              p: [["proibido", "“Entrada” sem artigo, em sentido geral. Masculino singular."], ["proibida", "“**A** entrada”. O artigo define o nome e obriga a concordância."]],
              m: "o mesmo vale para “é necessário paciência” e “é necessária **a** paciência”.",
            },
            {
              f: "“Muito [obrigada|n|feminino|1]”, disse [ela|s|quem agradece] [mesma|n|feminino|1].",
              p: [["obrigada", "Concorda com quem agradece. Homem diz “obrigado”, mulher diz “obrigada”."], ["mesma", "= própria. Acompanha “ela”."]],
            },
          ],
          prova: {
            fonte: "VUNESP, TJ-SP, Escrevente, 2023",
            enunciado: "A concordância verbal e a concordância nominal atendem à norma-padrão em:",
            alts: [
              ["A", "[Foi|e|“foram”] 15 minutos de atraso até os músicos subirem ao palco, onde se [resgatou|e|“resgataram”] os maiores hits da banda…", "“15 minutos” e “os maiores hits” pedem plural."],
              ["B", "No Brasil, [haverão|e|“haverá”] 11 shows na maratona do Coldplay, e o de São Paulo deu início a ela com uma exuberante apresentação, muito bem [recebido|e|“recebida”] pelos fãs.", "“Haver” com sentido de existir fica no singular. E a apresentação é que foi bem recebida."],
              ["C", "Em uma introdução apoteótica, [apresentaram-se|v|plural] em São Paulo Coldplay e Seu Jorge, para celebrar o último disco da admirada banda que [está|v|singular] em maratona pelo Brasil.", "Sujeito composto depois do verbo, no plural. “Que” retoma “banda”, no singular.", true],
              ["D", "A plateia [acompanharam|e|“acompanhou”] uma introdução apoteótica, pois uma chuva de fitas coloridas e bolas gigantes [tinham|e|“tinha”] caído no local…", "Os núcleos são “plateia” e “chuva”, os dois no singular."],
              ["E", "[Ouvia-se|e|“ouviam-se”] os instrumentos sendo [tocado|e|“tocados”] pelos integrantes da banda…", "“Instrumentos” comanda o verbo e o particípio."],
            ],
            fecho: "Em D, “fitas” e “bolas” estão encostadas no verbo, mas têm preposição antes. É a mesma isca de “dos moradores”.",
          },
        },
      ],
    },
  ],
};
