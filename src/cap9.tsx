import type { CapituloT } from "./nucleo";
import { FigFigurado, FigPreposicoes } from "./figuras5";

export const cap9: CapituloT = {
  id: "sentido",
  titulo: "Sentido das palavras no texto",
  curto: "Sentido das palavras",
  intro:
    "Também é capítulo novo, para cobrir os itens 5 a 8 do edital. Vocabulário é o segundo assunto mais cobrado em português no TJ-SP. A banca quase nunca pergunta o que a palavra significa sozinha: ela pergunta o que significa ali.",
  grupos: [
    {
      id: "sinonimos-antonimos",
      titulo: "Sinônimos, antônimos e sentido figurado",
      curto: "Sinônimos e figurado",
      casos: [
        {
          id: "sinonimos",
          titulo: "Sinônimo é o que cabe na frase",
          curto: "Sinônimos no contexto",
          oque:
            "Sinônimo é a palavra que pode ocupar o lugar da outra naquele trecho, sem mudar o sentido. Fora do trecho, as duas podem nem se parecer.",
          passos: [
            "**Cubro a palavra** e leio a frase com um espaço vazio.",
            "**Digo com minhas palavras** o que caberia ali.",
            "**Só então olho as alternativas** e testo cada uma no lugar.",
          ],
          ex: [
            {
              f: "Suas contribuições deixaram um legado [indelével|n|= permanente].",
              fonte: "VUNESP, TJ-SP, Escrevente, 2025",
              p: [["indelével", "O que não se apaga. Da mesma família de “delir” (apagar)."]],
              m: "“efêmero”, que estava em outra alternativa, é o oposto: dura pouco.",
            },
            {
              f: "É a condição jurídica que podem [ostentar|n|= exibir] as pessoas físicas.",
              fonte: "VUNESP, TJ-SP, Escrevente, 2023",
              p: [["ostentar", "Fora do texto, lembra vaidade. Aqui é ter à vista, apresentar. A alternativa “vangloriar-se” usava o sentido mais comum como isca."]],
            },
            {
              f: "O serviço da torre estava [confiado|n|= entregue] ao velho Emílio.",
              fonte: "VUNESP, TJ-SP, Escrevente, 2024",
              p: [["confiado", "Entregue à responsabilidade dele. Não tem a ver com “ter confiança” no sentido de otimismo."]],
            },
            {
              f: "Ficava ali, sem dar atenção ao [burburinho|n|= tumulto] da cidade.",
              fonte: "VUNESP, TJ-SP, Escrevente, 2024 (adaptado)",
              p: [["burburinho", "Ruído confuso de muita gente. O próprio som da palavra ajuda."]],
            },
            {
              f: "O fato de ser cidadão [propicia|n|= permite] a cidadania, que [implica|n|= pressupõe] submissão à autoridade.",
              fonte: "VUNESP, TJ-SP, Escrevente, 2023 (reduzido)",
              p: [
                ["propicia", "Cria condições para."],
                ["implica", "Traz como exigência. Em “implicar **com** alguém”, o sentido seria outro."],
              ],
            },
            {
              f: "O calor piora quando se impõe [para valer|n|= de verdade].",
              fonte: "VUNESP, TJ-SP, Escrevente, 2024 (adaptado)",
              p: [["para valer", "Expressão inteira com um sentido só. Não adianta traduzir “valer” separado."]],
            },
          ],
        },
        {
          id: "antonimos",
          titulo: "Antônimo é o oposto naquele sentido",
          curto: "Antônimos",
          oque:
            "Antônimo é a palavra de sentido contrário. Como uma palavra pode ter vários sentidos, primeiro descubro qual está em uso e só depois procuro o contrário.",
          ex: [
            {
              f: "Sou muito [conciso|n|× prolixo]!",
              fonte: "VUNESP, TJ-SP, Escrevente, 2024",
              p: [["conciso", "Usa poucas palavras. O contrário é “prolixo”, que usa palavras demais."]],
            },
            {
              f: "Quem não atuar nas redes se tornará [obsoleto|n|× hodierno].",
              fonte: "VUNESP, TJ-SP, Escrevente, 2024 (adaptado)",
              p: [["obsoleto", "Ultrapassado. O contrário é atual, moderno, que a banca apresentou como “hodierno”, palavra pouco comum."]],
              mt: "Perceba:",
              m: "às vezes a dificuldade não está na palavra do texto, e sim na resposta. Por isso elimino primeiro as que conheço.",
            },
            {
              f: "A realidade cruel desse crime se mostra [implacável|n|× compassiva].",
              fonte: "VUNESP, TJ-SP, Escrevente, 2025 (reduzido)",
              p: [["implacável", "Que não perdoa nem alivia. O contrário é quem tem compaixão."]],
              m: "“impassiva” estava entre as alternativas. Parece com “compassiva” na forma e quer dizer sem emoção.",
            },
            {
              f: "A vítima citou traços [genéricos|n|sem detalhe]; os transeuntes fizeram uma descrição [minuciosa|n|com detalhe].",
              fonte: "VUNESP, TJ-SP, Escrevente, 2024 (reduzido)",
              p: [["genéricos ... minuciosa", "A oposição pode ligar palavras de gênero e número diferentes. O que conta é a ideia."]],
            },
            {
              f: "Uns [sonegam|n|escondem]; outros preferem [declarar|n|revelam].",
              fonte: "Par cobrado pela VUNESP, TJ-SP, Escrevente, 2021",
              p: [["sonegam ... declarar", "Opostos no assunto de impostos. Fora dele, o contrário de “declarar” seria “calar”."]],
            },
          ],
        },
        {
          id: "figurado",
          titulo: "Sentido próprio e sentido figurado",
          oque:
            "No sentido próprio (denotação), a palavra diz o que o dicionário registra primeiro. No figurado (conotação), ela empresta uma característica sua a outra coisa.",
          figura: <FigFigurado />,
          regra: [
            "**Pergunta que resolve:** se eu levar a frase ao pé da letra, ela vira um absurdo ou outra cena? Então é figurado.",
          ],
          ex: [
            {
              f: "A plateia assistiu sob uma [chuva|n|figurado] de fitas coloridas.",
              fonte: "Do texto da prova VUNESP, TJ-SP, Escrevente, 2023 (reduzido)",
              p: [["chuva", "Não choveu. As fitas caíam em grande quantidade, como gotas."]],
              m: "“A plateia assistiu sob uma chuva fina” usa o sentido próprio.",
            },
            {
              f: "Davam a ela doces e beijos que não havia [mãos a medir|n|figurado].",
              fonte: "VUNESP, TJ-SP, Escrevente, 2024: resposta na questão de sentido figurado",
              p: [["mãos a medir", "Expressão antiga: era tanto que não dava conta. Ninguém media nada."]],
            },
            {
              f: "As metrópoles [estrebucham|n|= afligem-se] entre dois extremos.",
              fonte: "VUNESP, TJ-SP, Escrevente, 2024 (adaptado)",
              p: [["estrebucham", "Estrebuchar é debater-se. Cidade não se debate: a palavra atribui a ela uma reação de ser vivo."]],
            },
            {
              f: "A seca ameaça matar [de sede|n|próprio] os moradores.",
              fonte: "Do texto da prova VUNESP, TJ-SP, Escrevente, 2024 (adaptado)",
              p: [["de sede", "A cena é forte, mas literal. Exagero e gravidade não bastam para ser figurado."]],
              mt: "Perceba:",
              m: "“Morri de sede no treino” seria figurado, porque quem fala está vivo.",
            },
            {
              f: [
                ["sen", "Ele quebrou o [gelo|n|próprio] com um martelo."],
                ["sen", "Ele quebrou o [gelo|n|figurado] com uma piada."],
              ],
              p: [["gelo", "Na primeira, água congelada. Na segunda, o clima frio entre as pessoas. O resto da frase é que decide."]],
            },
          ],
        },
      ],
    },
    {
      id: "valor-das-palavras",
      titulo: "O valor das preposições e dos advérbios",
      curto: "Preposições e advérbios",
      casos: [
        {
          id: "valor-preposicoes",
          titulo: "Preposições: a relação que elas criam",
          curto: "Valor das preposições",
          oque:
            "Preposição liga duas palavras e diz que relação existe entre elas: causa, finalidade, posse, companhia. A mesma preposição pode criar relações diferentes.",
          figura: <FigPreposicoes />,
          ex: [
            {
              f: "Fugia [a|r|finalidade] meter-se na torre [com|r|companhia] o avô e esquecia, [pelos|r|causa] velhos amigos de bronze, as pessoas da cidade.",
              fonte: "VUNESP, TJ-SP, Escrevente, 2024 (adaptado): “finalidade, companhia e causa”",
              p: [
                ["a", "= **para** se meter na torre."],
                ["com", "Junto do avô."],
                ["pelos", "= **por causa dos** velhos amigos, os sinos."],
              ],
            },
            {
              f: "Sobem os óbitos [por|r|causa] problemas respiratórios.",
              fonte: "VUNESP, TJ-SP, Escrevente, 2024",
              p: [["por", "= em razão de."]],
              m: "“Passou **por** Santos” indica lugar. “Foi eleito **por** todos” indica quem elegeu.",
            },
            {
              f: "A seca ameaça matar [de|r|causa] sede os moradores.",
              fonte: "VUNESP, TJ-SP, Escrevente, 2024 (adaptado)",
              p: [["de", "A sede é o que mata. Não é posse nem matéria."]],
              m: "“copo **de** vidro” é matéria, “copo **de** Ana” é posse, “falar **de** política” é assunto.",
            },
            {
              f: "Viajou pelo Brasil [para|r|finalidade] divulgar ideias.",
              fonte: "Alternativa correta da VUNESP, TJ-SP, Escrevente, 2023 (reduzida)",
              p: [["para", "= a fim de. Diante de verbo no infinitivo, “para” indica objetivo."]],
              m: "“Viajou **para** o Brasil” indica destino.",
            },
            {
              f: [
                ["sen", "Cortou o papel [com|r|instrumento] a tesoura."],
                ["sen", "Cortou o papel [com|r|modo] cuidado."],
              ],
              p: [["com a tesoura", "Com o quê? Instrumento."], ["com cuidado", "Como? Modo."]],
              mt: "Perceba:",
              m: "a preposição é a mesma. A pergunta que a frase responde é que muda.",
            },
          ],
        },
        {
          id: "valor-adverbios",
          titulo: "Advérbios: a circunstância que eles acrescentam",
          curto: "Valor dos advérbios",
          oque:
            "Advérbio informa tempo, modo, lugar, intensidade, afirmação, negação, dúvida ou inclusão. A banca pede a circunstância “correta e respectivamente”, com três ou quatro na mesma questão.",
          ex: [
            {
              f: "Isso não quer dizer, [claro|n|afirmação], que o momento seja brilhante.",
              fonte: "VUNESP, TJ-SP, Escrevente, 2023 (reduzido)",
              p: [["claro", "= certamente. Em geral é adjetivo (“dia claro”), mas aqui reforça a frase inteira."]],
            },
            {
              f: "O rendimento aumentou [recentemente|n|tempo], mas [ainda|n|tempo] é o menor em cinco anos.",
              fonte: "VUNESP, TJ-SP, Escrevente, 2023 (adaptado)",
              p: [
                ["recentemente", "Quando? Há pouco. O final “-mente” não indica sempre modo."],
                ["ainda", "= até agora."],
              ],
              m: "“Está cansado e **ainda** vai trabalhar” muda para inclusão: “além disso”.",
            },
            {
              f: "As médias, [ademais|n|inclusão], escondem desigualdades.",
              fonte: "VUNESP, TJ-SP, Escrevente, 2023",
              p: [["ademais", "= além disso. Acrescenta um argumento."]],
            },
            {
              f: "[Talvez|n|dúvida] ele chegue [bem|n|intensidade] tarde.",
              p: [["Talvez", "Dúvida. Leva o verbo ao subjuntivo: “chegue”."], ["bem", "= muito. Em “dormiu bem”, seria modo."]],
            },
            {
              f: [
                ["sen", "Ela falou [só|n|= somente] com o juiz."],
                ["sen", "Ela ficou [só|n|= sozinha] na sala."],
              ],
              p: [["só", "Na primeira, exclusão: com mais ninguém. Na segunda, é adjetivo e varia: “ficaram **sós**”."]],
            },
          ],
          duvida: [
            "Por mais que a palavra termine em “-mente”, ainda preciso fazer a pergunta.",
            "“Rapidamente” responde a “como?”. “Recentemente” responde a “quando?”. “Provavelmente” indica dúvida. O final é igual, a circunstância não.",
          ],
        },
      ],
    },
  ],
};
