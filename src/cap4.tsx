import type { CapituloT } from "./nucleo";
import { FigRegencia, FigRelativo, TabNominal } from "./figuras3";
import { TabVerbal } from "./figuras4";

export const cap4: CapituloT = {
  id: "regencia",
  titulo: "Regência verbal e nominal",
  curto: "Regência",
  intro:
    "Regência é a relação entre uma palavra e o complemento que ela pede, com ou sem preposição. É a base da crase e da escolha entre “o” e “lhe”. O problema é que a fala engana: digo “assisti o jogo”, mas a norma-padrão pede “ao jogo”.",
  figura: <FigRegencia />,
  grupos: [
    {
      id: "regencia-sentido",
      titulo: "Verbos que mudam de regência quando mudam de sentido",
      curto: "Muda o sentido, muda a regência",
      casos: [
        {
          id: "assistir",
          titulo: "Assistir",
          oque: "Com sentido de ver, pede a preposição “a”. Com sentido de ajudar, não pede. Com sentido de caber, pede “a”.",
          corrige: [
            [
              "No sentido de olhar, cabe preposição",
              "no sentido de ver ou presenciar, a preposição “a” é exigida",
              "“Cabe” dá ideia de opção. Em prova, é obrigatória.",
            ],
          ],
          ex: [
            {
              f: [
                ["ok", "[Assisti|v|vi|1] [àquele|c|a + aquele] filme."],
                ["no", "Assisti [aquele|e|falta “a”] filme."],
              ],
              p: [
                ["Assisti", "= vi, presenciei. Transitivo indireto."],
                ["àquele", "“Assisti **a este** filme”. Preposição confirmada."],
              ],
            },
            {
              f: "O médico [assistiu|v|ajudou] [o paciente|o|direto] a noite toda.",
              p: [
                ["assistiu", "= prestou assistência. Transitivo direto."],
              ],
              m: "“O médico assistiu **ao** paciente” seria lido como “viu o paciente”, ou pelo menos ficaria ambíguo.",
            },
            {
              f: "Esse direito [assiste|v|cabe|1] [a|r|preposição] todos os réus.",
              p: [
                ["assiste", "= cabe, pertence. O sujeito é uma coisa (“esse direito”)."],
              ],
              m: "aqui “lhe” é possível: “Esse direito **lhe** assiste”.",
            },
            {
              f: "A plateia [assistiu|v|viu|1] [ao|r|a + o] show sob uma chuva de fitas.",
              fonte: "Inspirado no texto da prova VUNESP, TJ-SP, Escrevente, 2023",
              p: [["ao show", "Masculino. O “a” aparece separado do artigo e fica fácil de ver."]],
            },
            {
              f: [
                ["no", "A audiência [que|e|falta “a”] as partes assistiram terminou tarde."],
                ["ok", "A audiência [a que|r|preposição + que|1] as partes [assistiram|v|viram] terminou tarde."],
              ],
              p: [
                ["a que", "O verbo está depois, mas a preposição que ele pede sobe para antes do “que”."],
              ],
            },
            {
              f: [
                ["no", "O jogo [foi assistido|e|passiva de VTI] por milhares de pessoas."],
                ["ok", "Milhares de pessoas [assistiram|v|viram|1] [ao|r|a + o] jogo."],
              ],
              p: [["foi assistido", "Só verbo com objeto direto forma passiva. “Assistir”, no sentido de ver, não tem."]],
              m: "“O paciente foi assistido pelo médico” está certo. No sentido de ajudar, o verbo é transitivo direto.",
            },
          ],
        },
        {
          id: "aspirar",
          titulo: "Aspirar",
          oque: "Desejar pede “a”. Respirar, sugar, não pede.",
          corrige: [
            [
              "“Aspiro à oficial de justiça”",
              "“Aspiro a oficial de justiça” ou “Aspiro ao cargo de oficial de justiça”",
              "“Oficial de justiça” é o nome de um cargo, sem artigo feminino. Só há preposição.",
            ],
          ],
          ex: [
            {
              f: "[Aspiro|v|desejo|1] [ao|r|a + o] cargo de oficial de justiça.",
              p: [["ao cargo", "“Cargo” é masculino. As duas peças aparecem: “a” e “o”."]],
              m: "“Aspiro **à** vaga de oficial” tem crase, porque “vaga” é feminino com artigo.",
            },
            {
              f: "[Aspiro|v|desejo|1] [a|r|preposição] oficial de justiça.",
              p: [["a oficial", "Nome do cargo usado sem artigo, como em “promovido **a** gerente”."]],
            },
            {
              f: "[Aspirou|v|sugou] [o pó|o|direto] do tapete.",
              p: [["Aspirou", "Sentido físico. Sem preposição."]],
            },
            {
              f: [
                ["no", "As pessoas aspiram [por|e|devia ser “a”] limpeza ideológica."],
                ["ok", "As pessoas [aspiram|v|desejam|1] [a|r|preposição] uma limpeza ideológica."],
              ],
              fonte: "Distrator da VUNESP, TJ-SP, Escrevente, 2023 (reduzido)",
              p: [
                ["por", "Lembra “ansiar **por**”. Sentido parecido, preposição diferente."],
              ],
            },
            {
              f: [
                ["no", "O cargo [que|e|falta “a”] muitos aspiram exige nível médio."],
                ["ok", "O cargo [a que|r|preposição + que|1] muitos [aspiram|v|desejam] exige nível médio."],
              ],
              p: [["a que", "Aspirar **a** algo. A preposição vai para antes do relativo."]],
            },
          ],
        },
        {
          id: "visar",
          titulo: "Visar",
          oque: "Pretender pede “a”. Mirar e dar visto não pedem.",
          regra: [
            "**Antes de infinitivo:** Celso Luft registra que a preposição pode cair: “visa melhorar” e “visa **a** melhorar”. Em 2023, “visam manter” apareceu em uma alternativa da VUNESP cujo erro era outro, de colocação.",
          ],
          ex: [
            {
              f: "[Viso|v|pretendo|1] [à|c|a + a] carreira de bombeiro.",
              p: [["Viso", "= tenho como objetivo."], ["à", "Visar **a** + **a** carreira."]],
            },
            {
              f: "O gerente [visou|v|deu visto] [o cheque|o|direto].",
              p: [["visou", "= assinou, pôs o visto. Sem preposição."]],
            },
            {
              f: "O atirador [visava|v|mirava] [o alvo|o|direto].",
              p: [["visava", "= apontava. Sentido físico, objeto direto."]],
            },
            {
              f: [
                ["no", "Um modelo construído ao longo do tempo, visando [pela|e|devia ser “à”] dominância."],
                ["ok", "Um modelo construído ao longo do tempo, [visando|v|pretendendo|1] [à|c|a + a] dominância."],
              ],
              fonte: "Distrator da VUNESP, TJ-SP, Escrevente, 2023 (reduzido)",
              p: [["pela", "Lembra “lutar **por**”. A banca troca a preposição por outra de sentido próximo."]],
            },
            {
              f: [
                ["fac", "A medida [visa|v|pretende] [reduzir|v|infinitivo] custos."],
                ["fac", "A medida [visa|v|pretende|1] [a|r|preposição] [reduzir|v|infinitivo] custos."],
              ],
              p: [["reduzir", "Antes de infinitivo, as duas formas são aceitas. Nenhuma leva crase, porque é verbo."]],
              m: "“A medida visa **à** redução de custos” usa substantivo. Aí a preposição é a forma segura, com crase.",
            },
          ],
        },
        {
          id: "implicar-proceder",
          titulo: "Implicar, proceder e querer",
          oque:
            "Não estavam no caderno. “Implicar” (acarretar) é direto. “Proceder” (dar início) pede “a”. “Querer” (gostar) pede “a”.",
          regra: [
            "**Sobre “implicar em”:** Luft e Rocha Lima registram o uso como inovação já difundida. As questões de concurso que encontrei mantêm a forma sem preposição. É a resposta segura.",
          ],
          ex: [
            {
              f: "A cidadania [implica|v|acarreta] [submissão|o|direto] à autoridade.",
              fonte: "Do texto da prova VUNESP, TJ-SP, Escrevente, 2023 (reduzido)",
              p: [
                ["implica", "= traz como consequência. Sem “em”."],
                ["submissão", "Pede “a”: submissão **à** autoridade. A crase vem do nome, não do verbo."],
              ],
            },
            {
              f: [
                ["no", "A falta de intimação implicou [em|e|sobra] nulidade."],
                ["ok", "A falta de intimação [implicou|v|acarretou] [nulidade|o|direto]."],
              ],
              p: [["em", "Vem por influência de “resultar **em**”."]],
            },
            {
              f: "Ele vive [implicando|v|provocando|1] [com|r|preposição] o colega.",
              p: [["com", "Sentido de provocar. Outra regência, outro significado."]],
            },
            {
              f: "O juiz [procedeu|v|deu início|1] [à|c|a + a] leitura da sentença.",
              p: [["procedeu", "Proceder **a** alguma coisa."]],
              m: "“Essa alegação não procede” não tem complemento. Significa que não tem fundamento.",
            },
            {
              f: [
                ["sen", "A avó [quer|v|deseja] [o neto|o|direto] por perto."],
                ["sen", "A avó [quer|v|ama|1] [ao|r|a + o] neto."],
              ],
              p: [
                ["quer o neto", "Deseja a presença dele."],
                ["quer ao neto", "Tem afeto por ele: “quer-lhe bem”."],
              ],
            },
          ],
        },
      ],
    },
    {
      id: "regencia-fixa",
      titulo: "Verbos de regência fixa que a fala costuma trair",
      curto: "Regência fixa",
      casos: [
        {
          id: "preferir",
          titulo: "Preferir",
          oque: "Prefere-se uma coisa “a” outra. Nada de “do que”, “mais” ou “antes”.",
          ex: [
            {
              f: [
                ["ok", "[Prefiro|v|verbo|2] [dormir|o|direto] [a|r|preposição] andar."],
                ["no", "Prefiro [mais|e|sobra] dormir [do que|e|devia ser “a”] andar."],
              ],
              p: [
                ["a", "Liga os dois termos comparados."],
                ["mais ... do que", "“Preferir” já contém a ideia de “mais”."],
              ],
              m: "“Gosto **mais** de dormir **do que** de andar” está certo. O verbo é outro.",
            },
            {
              f: "[A|r|preposição] andar, [prefiro|v|verbo|0] [dormir|o|direto].",
              p: [["A andar", "O termo preterido foi para a frente. A preposição foi junto."]],
              mt: "Ajuste no exemplo:",
              m: "acrescentei a vírgula depois do termo deslocado, para a leitura ficar clara.",
            },
            {
              f: "Tinha a lata, que [preferia|v|verbo|1] manter bem areada [a|r|preposição] nutrir a raiva.",
              fonte: "Alternativa correta da VUNESP, TJ-SP, Escrevente, 2024 (reduzida)",
              p: [
                ["manter bem areada", "O que ela prefere."],
                ["a nutrir a raiva", "O que ela rejeita. Verbo depois do “a”, logo sem crase."],
              ],
            },
            {
              f: "[Prefiro|v|verbo|2] [a conciliação|o|direto] [ao|r|a + o] litígio.",
              p: [["a conciliação", "Tem artigo."], ["ao litígio", "Também tem. O paralelismo está mantido."]],
            },
            {
              f: "[Prefiro|v|verbo] [estudar|o|direto] de manhã.",
              p: [["estudar", "Só o primeiro termo. A comparação ficou subentendida, e a preposição não aparece."]],
            },
          ],
        },
        {
          id: "pagar-perdoar",
          titulo: "Agradecer, pagar e perdoar",
          oque: "Coisa é objeto direto. Pessoa é objeto indireto com “a”. Podem aparecer juntos.",
          corrige: [
            [
              "“Quero que pague às suas contas”",
              "“Quero que pague as suas contas”",
              "Conta é coisa, logo objeto direto. A frase contradizia a própria regra escrita acima dela.",
            ],
            [
              "“Perdoo a ti de suas maldades para comigo”",
              "“Perdoo-te as maldades”",
              "Perdoa-se a coisa (as maldades) à pessoa (te). O “de” não entra.",
            ],
          ],
          ex: [
            {
              f: "[Agradeço|v|verbo|1] [a|r|preposição] [todos|o|pessoa] aqui presentes.",
              p: [["todos", "Pessoas. Preposição obrigatória."]],
              m: "“Agradeço **a** ajuda de todos”. Agora “ajuda” é coisa, e o “a” é artigo.",
            },
            {
              f: "Quero que [pague|v|verbo] [as|t|artigo] suas [contas|o|coisa].",
              p: [["contas", "Coisa. Sem preposição, sem crase."]],
              m: "“Quero que pague **à** costureira” tem crase, porque é pessoa.",
            },
            {
              f: [
                ["no", "O devedor pagou [o|e|devia ser “ao”] credor."],
                ["ok", "O devedor [pagou|v|verbo|1] [ao|r|a + o] credor."],
              ],
              p: [["credor", "É pessoa: pagar **a** alguém. “Pagou-lhe”, e não “pagou-o”."]],
            },
            {
              f: "[Perdoo|v|verbo]-[te|p|pessoa] [as maldades|o|coisa].",
              p: [["te", "A pessoa, objeto indireto."], ["as maldades", "A coisa, objeto direto."]],
            },
            {
              f: "O banco [perdoou|v|verbo|2] [a dívida|o|coisa] [aos|r|a + os] clientes.",
              p: [["a dívida", "Coisa: vira “a”. “Perdoou-a aos clientes”."], ["aos clientes", "Pessoas: vira “lhes”. “Perdoou-lhes a dívida”."]],
            },
          ],
        },
        {
          id: "chegar-ir",
          titulo: "Chegar e ir; onde e aonde",
          oque:
            "Verbos de movimento com destino pedem “a”, e não “em”. A palavra “aonde” é “a + onde” e só serve para eles.",
          regra: [
            "**“Ir a” ou “ir para”:** “a” costuma sugerir ida com volta, e “para”, mudança ou permanência. É tendência de sentido, não obrigação. O contexto pode mudar a leitura.",
          ],
          corrige: [
            [
              "Chegar: é um verbo transitivo indireto e aceita apenas a preposição “a”",
              "“chegar” pede “a” para o destino; a tradição o classifica como intransitivo com adjunto de lugar",
              "Também existe “chegar de” (origem) e “chegar em” com meio de transporte: “chegou em um táxi”. O que a norma rejeita é “chegar em” para destino.",
            ],
          ],
          ex: [
            {
              f: "José, [chegando|v|movimento|1] [à|c|a + a] terra natal, deparou-se com um mar de pessoas.",
              p: [
                ["chegando", "Destino com “a”."],
                ["à terra natal", "Terra especificada, com artigo."],
              ],
              mt: "Ajuste no exemplo:",
              m: "faltava a vírgula depois de “José”. A oração do gerúndio está encaixada entre o sujeito e o verbo.",
            },
            {
              f: [
                ["no", "Cheguei [em|e|devia ser “a”] São Paulo ontem."],
                ["ok", "[Cheguei|v|movimento|1] [a|r|preposição] São Paulo ontem."],
              ],
              p: [["em", "Forma comum na fala. A norma-padrão cobrada em prova pede “a”."]],
            },
            {
              f: [
                ["no", "[Onde|e|falta “a”] eu me dirijo para obter informações?"],
                ["ok", "[Aonde|r|a + onde|1] eu me [dirijo|v|movimento] para obter informações?"],
              ],
              fonte: "Distrator da VUNESP, TJ-SP, Escrevente, 2023 (reduzido)",
              p: [["dirijo", "Dirigir-se **a** um lugar."]],
              m: "“**Onde** ele mora?” está certo, porque morar pede “em”.",
            },
            {
              f: "A casa [onde|a|em que|1] ele [mora|v|sem movimento] é um refúgio.",
              fonte: "Alternativa correta da VUNESP, TJ-SP, Escrevente, 2023 (reduzida)",
              p: [["mora", "Morar **em**. Lugar fixo, sem destino."]],
            },
            {
              f: [
                ["sen", "[Fui|v|movimento|1] [a|r|preposição] Belo Horizonte."],
                ["sen", "[Fui|v|movimento|1] [para|r|preposição] Belo Horizonte."],
              ],
              p: [["a", "Sugere passagem: já voltei ou vou voltar."], ["para", "Sugere permanência: mudança ou estada longa."]],
            },
            {
              f: "Quero saber [aonde|r|a + onde|1] devemos [chegar|v|movimento].",
              p: [["aonde", "A preposição de “chegar” se juntou a “onde”."]],
            },
          ],
        },
        {
          id: "lembrar-esquecer",
          titulo: "Lembrar e esquecer: com pronome, “de”; sem pronome, nada",
          curto: "Lembrar e esquecer",
          oque:
            "“Esqueci o nome” ou “esqueci-me do nome”. O pronome e a preposição entram juntos ou saem juntos. É ponto novo no caderno e já caiu várias vezes no TJ-SP.",
          ex: [
            {
              f: [
                ["ok", "[Esqueci|v|sem pronome] [o prazo|o|direto]."],
                ["ok", "[Esqueci|v|verbo]-[me|p|pronome|2] [do|r|de + o] prazo."],
                ["no", "Esqueci [do|e|falta o pronome] prazo."],
              ],
              p: [
                ["Esqueci o prazo", "Sem pronome, sem “de”."],
                ["Esqueci-me do prazo", "Com pronome, com “de”."],
              ],
            },
            {
              f: [
                ["no", "A universidade lembrará [de|e|falta o pronome] Stephen Hawking."],
                ["ok", "A universidade [se|p|pronome|2] [lembrará|v|verbo] [de|r|preposição] Stephen Hawking."],
              ],
              fonte: "Adaptado da VUNESP, TJ-SP, Escrevente, 2025",
              p: [["de", "Só entra se o “se” estiver presente."]],
            },
            {
              f: "Ela [lembrou|v|verbo]-[se|p|pronome|2] [de|r|preposição] que tinha a lata.",
              fonte: "Alternativa correta da VUNESP, TJ-SP, Escrevente, 2024 (reduzida)",
              p: [["de que", "Antes de oração, a preposição continua: lembrar-se **de** que."]],
            },
            {
              f: [
                ["no", "Cabe lembrar [de|e|sobra] que a ausência de estímulos pesou."],
                ["ok", "Cabe [lembrar|v|sem pronome] que a ausência de estímulos pesou."],
              ],
              fonte: "Adaptado da VUNESP, TCE-SP, 2017",
              p: [["lembrar", "Sem pronome. O “de” não tem por que aparecer."]],
            },
            {
              f: "[Esqueceu|v|saiu da memória]-[me|p|a mim] [dizer a parte|s|sujeito] relativa a minha mulher.",
              fonte: "Machado de Assis, em prova da VUNESP, TJ-SP, Contador, 2025",
              p: [
                ["Esqueceu-me", "Construção clássica: “dizer isso” é o sujeito que escapou **a mim**."],
                ["me", "Aqui não é o pronome de “esquecer-se”. É objeto indireto."],
              ],
              m: "a banca pediu uma forma equivalente, e a resposta foi “esqueci-me **de**”.",
            },
          ],
        },
        {
          id: "vtdi",
          titulo: "Enviar, disponibilizar, informar: duas peças ao mesmo tempo",
          curto: "Verbos com dois objetos",
          oque:
            "Alguns verbos pedem uma coisa e um destinatário. A coisa vai sem preposição e o destinatário com “a”. “Informar” aceita inverter os papéis.",
          corrige: [
            [
              "“Enviei a carta á Emília”",
              "“Enviei a carta à Emília” (ou “a Emília”)",
              "Acento da crase é o grave. E, antes de nome feminino, ele é opcional.",
            ],
          ],
          ex: [
            {
              f: "[Enviei|v|verbo|2] [a carta|o|coisa] [à|c|a + a] Emília.",
              p: [["a carta", "Objeto direto."], ["à Emília", "Destinatária. “Enviei-lhe a carta”."]],
            },
            {
              f: "Quero que [disponibilize|v|verbo|2] [as caixas|o|coisa] [à|c|a + a] loja de José.",
              p: [["à loja", "Disponibilizar algo **a** alguém ou a algum lugar."]],
            },
            {
              f: "Telejornais [apresentam|v|verbo|1] [à|c|a + a] população [um resumo|o|coisa] dos eventos.",
              fonte: "Alternativa correta da VUNESP, 2019 (reduzida)",
              p: [["à população", "O destinatário veio antes da coisa. A ordem trocou, a regência não."]],
            },
            {
              f: [
                ["ok", "[Informei|v|verbo|2] [o prazo|o|coisa] [ao|r|a + o] candidato."],
                ["ok", "[Informei|v|verbo|2] [o candidato|o|pessoa] [do|r|de + o] prazo."],
                ["no", "Informei [ao|e|duas preposições] candidato [do|e|duas preposições] prazo."],
              ],
              p: [
                ["o prazo ao candidato", "Informar algo **a** alguém."],
                ["o candidato do prazo", "Informar alguém **de** algo."],
              ],
              mt: "Perceba:",
              m: "um dos dois tem de ficar sem preposição. Se os dois têm, a alternativa está errada.",
            },
            {
              f: "O contrato pode [conferir|v|verbo|2] [segurança|o|coisa] [às|c|a + as] partes.",
              p: [["conferir", "= dar. Conferir algo **a** alguém."]],
              m: "“conferir **as** partes do contrato” muda o sentido para verificar. Sem preposição, sem crase.",
            },
          ],
        },
        {
          id: "obedecer-responder",
          titulo: "Obedecer, responder, simpatizar, morar",
          oque: "Quatro verbos comuns com preposição fixa. A fala costuma tirar ou trocar a preposição de cada um.",
          ex: [
            {
              f: "A cidadania [obedece|v|verbo|1] [a|r|preposição] um verdadeiro contrato.",
              fonte: "Do texto da prova VUNESP, TJ-SP, Escrevente, 2023",
              p: [["obedece", "Obedecer **a**. “Desobedecer” também: “desobedeceu **à** ordem”."]],
              m: "apesar de ser transitivo indireto, “obedecer” aceita passiva por tradição: “A lei foi obedecida”.",
            },
            {
              f: "O setor [respondeu|v|verbo|1] [ao|r|a + o] ofício no prazo.",
              p: [["ao ofício", "Responder **a** uma pergunta, a uma carta, a alguém."]],
              m: "“respondeu **que** não tinha verba”. O conteúdo da resposta é objeto direto.",
            },
            {
              f: [
                ["no", "Não havia quem não se [simpatizasse|e|não é pronominal] com a andorinha."],
                ["ok", "Não havia quem não [simpatizasse|v|verbo|1] [com|r|preposição] a andorinha."],
              ],
              fonte: "Adaptado da VUNESP, TJ-SP, Escrevente, 2024",
              p: [["simpatizasse com", "Pede “com” e não leva pronome. “Me simpatizei” é erro duplo."]],
            },
            {
              f: "Ela [reside|v|verbo|1] [na|r|em + a] rua das Flores.",
              p: [["na rua", "Morar, residir e situar-se pedem “em”. “Residente **à** rua” é fórmula de cartório que a norma não recomenda."]],
            },
            {
              f: "As pessoas sabem que [adiro|v|verbo|1] [ao|r|a + o] futebol.",
              fonte: "Alternativa correta da VUNESP, TJ-SP, Escrevente, 2010 (reduzida)",
              p: [["adiro", "Aderir **a**. A banca cobrou também a forma do verbo: eu adiro, e não “adero”."]],
            },
          ],
          extra: <TabVerbal />,
        },
      ],
    },
    {
      id: "regencia-relativo",
      titulo: "A preposição que sobe para antes do “que”",
      curto: "Regência com relativo",
      casos: [
        {
          id: "relativo-preposicao",
          titulo: "O verbo está depois, a preposição aparece antes",
          curto: "Preposição + relativo",
          oque:
            "Quando o pronome relativo é complemento de um verbo que pede preposição, ela vem antes dele: “o filme **a que** assisti”. É erro recorrente nas alternativas de regência da VUNESP.",
          figura: <FigRelativo />,
          passos: [
            "**Separo a oração do relativo.** “que me referi”.",
            "**Reponho o nome no lugar do “que”, em ordem direta.** “me referi **aos** contos”.",
            "**Vejo se surgiu preposição.** Surgiu “a”.",
            "**Levo essa preposição para antes do relativo.** “os contos **a que** me referi”.",
          ],
          ex: [
            {
              f: [
                ["no", "Os contos de fadas [que|e|falta “a”] nos referimos vieram da tradição."],
                ["ok", "Os contos de fadas [a que|r|preposição + que|1] nos [referimos|v|pede “a”] vieram da tradição."],
              ],
              fonte: "Distrator da VUNESP, TJ-SP, Escrevente, 2023 (reduzido)",
              p: [["referimos", "“Nós nos referimos **aos contos**”."]],
            },
            {
              f: "Uma final de Copa é um evento [ao qual|r|a + o qual|1] um observador não pode ficar [indiferente|a|pede “a”].",
              fonte: "Alternativa correta da VUNESP, TJ-SP, Escrevente, 2010 (reduzida)",
              p: [
                ["indiferente", "Quem comanda pode ser um adjetivo: indiferente **a** algo."],
              ],
              m: "“um evento **do qual** ele não pode ficar indiferente” era alternativa errada. A preposição não combina com “indiferente”.",
            },
            {
              f: "São figuras [a que|r|preposição + que|1] se [recorre|v|pede “a”] para fazer a imagem dos rios.",
              fonte: "VUNESP, TJ-SP, Escrevente, 2024 (adaptado)",
              p: [["recorre", "Recorrer **a**. O original tinha “**com que** se costuma fazer”. A troca do verbo trocou a preposição."]],
            },
            {
              f: [
                ["no", "A sensação de estar em lugar [que|e|falta “a”] não pertence é ruim."],
                ["ok", "A sensação de estar em lugar [a que|r|preposição + que|1] não se [pertence|v|pede “a”] é ruim."],
              ],
              fonte: "Distrator da VUNESP, Santo André, 2024 (adaptado)",
              p: [["pertence", "Pertencer **a**."]],
            },
            {
              f: "É um casal [a que|r|preposição + que|1] fui [apresentado|a|pede “a”].",
              fonte: "VUNESP, TJ-SP, Contador, 2025 (adaptado)",
              p: [["apresentado", "Fui apresentado **a** um casal."]],
              m: "o texto dizia “um casal **que conheci**”. Conhecer não pede preposição, e o “a” some.",
            },
            {
              f: [
                ["no", "Escolheram histórias [que|e|falta “a”] hoje se fazem críticas."],
                ["ok", "Escolheram histórias [às quais|c|a + as quais|1] hoje se fazem [críticas|a|pede “a”]."],
              ],
              fonte: "Distrator da VUNESP, TJ-SP, Escrevente, 2023 (adaptado)",
              p: [["críticas", "Fazer críticas **a** algo. Com “as quais”, a preposição se funde e dá crase."]],
              m: "com “que”, seria “histórias **a que** hoje se fazem críticas”, sem acento.",
            },
          ],
          duvida: [
            "Por mais que a frase soe natural, ainda preciso repor o nome no lugar do “que”.",
            "“O livro que eu gosto” soa bem e está errada: gostar **de** o livro, então “o livro **de que** eu gosto”. O ouvido não avisa. O teste da ordem direta avisa.",
          ],
          prova: {
            fonte: "VUNESP, TJ-SP, Escrevente, 2023",
            enunciado: "Assinale a alternativa que atende à norma-padrão de regência nominal e verbal.",
            alts: [
              ["A", "A imposição a um modelo feminino veio sendo construído ao longo do tempo, visando [pela|e|devia ser “à”] dominância de um comportamento.", "Visar **a**. E ainda há concordância errada: “a imposição… construída”."],
              ["B", "A [crítica|a|pede “a”] que se faz [às|c|a + as] princesas suspirosas provavelmente se [respalda|v|pede “em”|3] [no|r|em + o] anseio das pessoas pela [oposição|a|pede “a”|5] [a|r|preposição] um comportamento.", "Crítica **a**, respaldar-se **em**, anseio **por**, oposição **a**. Quatro regências certas em uma frase.", true],
              ["C", "Os contos de fadas [que|e|falta “a”] nos referimos continuamente vieram [em|e|devia ser “a”] nossas vidas pela tradição, [que|e|devia ser “cuja”] a origem foge de nosso conhecimento.", "Três erros: “a que nos referimos”, “vieram a nossas vidas”, “cuja origem foge”."],
              ["D", "Educadores, pais, autores de antologias e editores são responsáveis [das|e|devia ser “pelas”] escolhas das histórias [que|e|falta “a”] hoje se fazem críticas.", "Responsável **por**. E “às quais se fazem críticas”."],
              ["E", "As pessoas têm a pretensão [que|e|falta “de”] os contos sejam atualizados…, pois aspiram [por|e|devia ser “a”] limpeza ideológica.", "Pretensão **de que**. Aspirar **a**."],
            ],
          },
        },
      ],
    },
    {
      id: "regencia-nominal",
      titulo: "Regência nominal: nomes também pedem preposição",
      curto: "Regência nominal",
      casos: [
        {
          id: "nominal",
          titulo: "Substantivos e adjetivos com preposição própria",
          curto: "Nomes e suas preposições",
          oque:
            "Estava ausente no caderno e é item do edital. O raciocínio é igual ao do verbo: “coerente **com** quê?”, “acesso **a** quê?”.",
          ex: [
            {
              f: [
                ["ok", "O gesto é [coerente|a|pede “com”|1] [com|r|preposição] o seu perfil."],
                ["no", "O gesto é coerente [ao|e|devia ser “com”] seu perfil."],
              ],
              fonte: "VUNESP, TJ-SP, Escrevente, 2025 (adaptado)",
              p: [["coerente", "As erradas usavam “coerente ao, perante, sobre, do”. Quatro preposições para testar uma só."]],
            },
            {
              f: "O rapaz mostrava-se [cioso|a|pede “de”|1] [da|r|de + a] atuação do chefe.",
              fonte: "Alternativa correta da VUNESP, TJ-SP, Escrevente, 2024 (reduzida)",
              p: [["cioso", "= zeloso, cuidadoso. Cioso **de** algo."]],
            },
            {
              f: "Ela ficava [ansiosa|a|pede “por”|1] [por|r|preposição] ver aquele objeto luzindo.",
              fonte: "Alternativa correta da VUNESP, TJ-SP, Escrevente, 2024 (reduzida)",
              p: [["ansiosa", "Ansioso **por**. O verbo “ansiar” também pede “por”."]],
            },
            {
              f: [
                ["no", "Os editores são responsáveis [das|e|devia ser “pelas”] escolhas."],
                ["ok", "Os editores são [responsáveis|a|pede “por”|1] [pelas|r|por + as] escolhas."],
              ],
              fonte: "Distrator da VUNESP, TJ-SP, Escrevente, 2023 (reduzido)",
              p: [["pelas", "“Por + as”."]],
            },
            {
              f: [
                ["no", "Têm a pretensão [que|e|falta “de”] os contos sejam atualizados."],
                ["ok", "Têm a [pretensão|a|pede “de”|1] [de|r|preposição] que os contos sejam atualizados."],
              ],
              fonte: "Distrator da VUNESP, TJ-SP, Escrevente, 2023 (reduzido)",
              p: [["de que", "A preposição permanece diante de oração. “Pretensão **disso**”."]],
              mt: "Perceba:",
              m: "o teste do “isso” vale aqui. “A ameaça **disso**”, então “a ameaça **de que** haja apagão”. Essa lacuna caiu no TJ-SP 2021.",
            },
            {
              f: "Os cidadãos estão [suscetíveis|a|pede “a”|1] [a|r|preposição] barulhos em excesso.",
              fonte: "Lacuna da VUNESP (adaptado)",
              p: [["suscetíveis", "Suscetível **a**. “Barulhos” é masculino, então não há crase."]],
            },
          ],
          extra: <TabNominal />,
        },
      ],
    },
  ],
};
