import type { CapituloT } from "./nucleo";
import { FigTrilho, FigAdjunto, FigConjuntos, FigPois, FigSinais } from "./figuras3";

export const cap6: CapituloT = {
  id: "pontuacao",
  titulo: "Pontuação",
  intro:
    "A vírgula não marca pausa para respirar. Ela marca estrutura: separa o que está fora do lugar, o que foi encaixado e o que se repete. Por isso começo pela ordem direta e só depois pergunto o que saiu dela.",
  figura: <FigTrilho />,
  grupos: [
    {
      id: "virgula-proibida",
      titulo: "Onde a vírgula é proibida",
      curto: "Vírgula proibida",
      casos: [
        {
          id: "svc",
          titulo: "Entre sujeito, verbo e complemento (SVC)",
          curto: "Sujeito, verbo, complemento",
          oque:
            "Sujeito, verbo e complemento formam um trilho contínuo. Uma vírgula sozinha entre eles interrompe a frase. Foi o erro que mais encontrei nos distratores de pontuação da VUNESP.",
          regra: [
            "**O que confunde:** entre eles pode haver um **par** de vírgulas, isolando um encaixe. Uma vírgula é erro. Duas, com um trecho que posso retirar, estão certas.",
          ],
          ex: [
            {
              f: [
                ["no", "[Isso|s|sujeito][,|e|sobra] [passou|v|verbo] diante dos meus olhos."],
                ["ok", "[Isso|s|sujeito] [passou|v|verbo] diante dos meus olhos."],
              ],
              p: [["Isso", "Quem passou? Isso. É o sujeito, colado ao verbo."]],
            },
            {
              f: [
                ["no", "[Coldplay|s|sujeito][,|e|sobra] [recebe|v|verbo] Seu Jorge em show debaixo de chuva."],
                ["ok", "Debaixo de chuva[,|g|avisa] [Coldplay|s|sujeito] [recebe|v|verbo] [Seu Jorge|o|objeto] em show que abre maratona no Brasil."],
              ],
              fonte: "VUNESP, TJ-SP, Escrevente, 2023",
              p: [
                ["Coldplay", "Banda, sujeito no singular."],
                ["Debaixo de chuva", "Adjunto deslocado. A vírgula depois dele está certa."],
              ],
              m: "outra errada trazia “Coldplay recebe**,** Seu Jorge”. A vírgula separava o verbo do objeto.",
            },
            {
              f: [
                ["no", "A OMM [ressalta|v|verbo][,|e|sobra] [que há outras questões|o|objeto]."],
                ["ok", "A OMM [ressalta|v|verbo] [que há outras questões|o|objeto]."],
              ],
              fonte: "Distrator da VUNESP, Lins, 2024 (reduzido)",
              p: [["que há outras questões", "“Ressalta isso”. É objeto direto em forma de oração. Continua grudado no verbo."]],
            },
            {
              f: [
                ["no", "[É óbvio|v|predicado][,|e|sobra] [que o clima mudou|s|sujeito]."],
                ["ok", "[É óbvio|v|predicado] [que o clima mudou|s|sujeito]."],
              ],
              fonte: "Distrator da VUNESP, Lins, 2024 (adaptado)",
              p: [["que o clima mudou", "“Isso é óbvio”. A oração é o sujeito, só que veio depois."]],
            },
            {
              f: [
                ["no", "[A ausência de estímulos aos trabalhadores|s|sujeito longo][,|e|sobra] [foi|v|verbo] uma das razões do fracasso."],
                ["ok", "[A ausência de estímulos aos trabalhadores|s|sujeito longo] [foi|v|verbo] uma das razões do fracasso."],
              ],
              fonte: "Distrator da VUNESP, TCE-SP, 2017 (adaptado)",
              p: [["A ausência ... trabalhadores", "O sujeito comprido pede fôlego na leitura, e a vontade é pôr vírgula. A estrutura não permite."]],
            },
            {
              f: "[Stephen Hawking|s|sujeito][,|g|abre] [que contribuiu muito|i|encaixe][,|g|fecha] [era|v|verbo] uma inspiração.",
              fonte: "Alternativa correta da VUNESP, TJ-SP, Escrevente, 2025 (reduzida)",
              p: [
                ["que contribuiu muito", "Retiro e a frase continua: “Stephen Hawking era uma inspiração”."],
              ],
              mt: "Perceba:",
              m: "há vírgula entre sujeito e verbo, e está certa, porque são duas. Conto as vírgulas antes de condenar.",
            },
          ],
        },
      ],
    },
    {
      id: "virgula-termos",
      titulo: "Vírgula entre termos da oração",
      curto: "Vírgula entre termos",
      casos: [
        {
          id: "enumeracao",
          titulo: "Enumeração: termos de mesma função",
          curto: "Enumeração",
          oque: "Vírgulas separam itens que exercem a mesma função na frase. Antes do “e” que fecha a lista, normalmente não há vírgula.",
          ex: [
            {
              f: "Fiz um banquete de macarrão[,|g|separa] carne [e|k|fecha a lista] fígado.",
              p: [["macarrão, carne, fígado", "Três itens com a mesma função: completam “banquete de”."]],
              mt: "Ajuste no exemplo:",
              m: "troquei a última vírgula por “e”. A forma sem “e” é possível e dá ideia de lista aberta.",
            },
            {
              f: "O estádio se encheu de luz[,|g|separa] cores[,|g|separa] fogos de artifício [e|k|fecha] gritaria.",
              fonte: "Do texto da prova VUNESP, TJ-SP, Escrevente, 2023 (adaptado)",
              p: [["fogos de artifício", "É um item só, embora tenha três palavras."]],
            },
            {
              f: "Chegou[,|g|separa] sentou-se[,|g|separa] abriu a prova [e|k|fecha] respirou fundo.",
              p: [["Chegou, sentou-se, abriu", "Enumeração de ações. São orações coordenadas."]],
            },
            {
              f: "Não tinha tempo[,|g|separa] [nem|k|e não] dinheiro[,|g|separa] [nem|k|e não] vontade.",
              p: [["nem", "Quando a conjunção se repete, cada item é separado por vírgula."]],
            },
            {
              f: "Compramos canetas azuis[,|g|item] pretas e vermelhas[;|g|grupo] cadernos grandes e pequenos[;|g|grupo] e réguas.",
              p: [[";", "Quando os itens já têm vírgula dentro, o ponto e vírgula separa os grupos."]],
            },
          ],
        },
        {
          id: "omissao",
          titulo: "Vírgula no lugar do verbo omitido",
          curto: "Verbo omitido",
          oque:
            "Quando o segundo verbo é igual ao primeiro e eu não o repito, a vírgula ocupa o lugar dele. Essa omissão de termo já dito chama-se **zeugma**. Omissão de termo que não apareceu antes é **elipse**.",
          corrige: [
            [
              "vírgula vicária, zeugma ou elipse",
              "vírgula vicária é o sinal; zeugma e elipse são os nomes da omissão",
              "Os três não são sinônimos. Um é a pontuação, os outros dois são o fenômeno.",
            ],
          ],
          ex: [
            {
              f: "Eu [como|v|dito] carne; meu irmão[,|g|= come] [come|u] peixe.",
              p: [
                ["come", "Verbo subentendido. A vírgula está no lugar dele."],
                [";", "Separa as duas orações, porque a segunda já tem vírgula interna."],
              ],
              mt: "Ajuste no exemplo:",
              m: "troquei “meu irmão, não” por “meu irmão, peixe”. Fica visível qual verbo a vírgula substituiu.",
            },
            {
              f: "Ela [prefere|v|dito] cinema; eu[,|g|= prefiro] [prefiro|u] teatro.",
              p: [["prefiro", "O verbo omitido muda de pessoa, mas é o mesmo verbo."]],
            },
            {
              f: "Uns [saíram|v|dito]; outros[,|g|= saíram] não.",
              p: [["outros, não", "“Outros não saíram”. A vírgula é usual e deixa clara a omissão."]],
            },
            {
              f: "Na sala[,|g|= havia] [havia|u] silêncio total.",
              p: [["havia", "O verbo não apareceu antes. É elipse, e não zeugma."]],
            },
            {
              f: [
                ["no", "O diretor[,|e|sobra] [falou|v|verbo presente] pouco; o vice[,|g|= falou] muito."],
                ["ok", "O diretor [falou|v|verbo presente] pouco; o vice[,|g|= falou] muito."],
              ],
              p: [["O diretor", "Aqui o verbo está escrito. A vírgula separaria sujeito e verbo."]],
              mt: "Perceba:",
              m: "a segunda vírgula também fica depois do sujeito, e está certa. A diferença é que lá não há verbo.",
            },
          ],
        },
        {
          id: "aposto",
          titulo: "Aposto",
          oque:
            "É um termo de base nominal que explica, resume ou detalha outro. O **explicativo** vem entre vírgulas. O **especificativo**, que dá nome ao tipo, não.",
          corrige: [
            [
              "Itaperuna, linda cidade que se encontra ao norte de Miracema…, foi descoberta em 3 de março de 1534",
              "exemplos neutros, sem data nem dado histórico",
              "Não consegui confirmar o dado, e um exemplo de gramática não precisa dele.",
            ],
          ],
          ex: [
            {
              f: "Carlos[,|g|abre] [meu amigo|i|explica][,|g|fecha] foi à feira comprar batatas.",
              p: [["meu amigo", "Explica quem é Carlos. Posso retirar ou trocar de lugar: “Meu amigo, Carlos, foi…”."]],
            },
            {
              f: "É assim que [vocês|n|explicado] fazem[,|g|abre] [você e a mamãe|i|explica][,|g|fecha] quando leem.",
              p: [["você e a mamãe", "Explica “vocês”, mesmo longe dele."]],
            },
            {
              f: "Muita gente não gosta de Floriano Peixoto[,|g|abre] [o “Marechal de Ferro”|i|explica].",
              fonte: "Do texto da prova VUNESP, TJ-SP, Assistente Social, 2017",
              p: [["o “Marechal de Ferro”", "No fim da frase, o ponto faz o papel da segunda vírgula."]],
            },
            {
              f: "[O poeta|n|tipo] [Carlos Drummond de Andrade|n|qual] nasceu em Minas Gerais.",
              p: [["Carlos Drummond de Andrade", "Aposto **especificativo**. Diz qual poeta. Sem vírgula."]],
              m: "“Drummond, o poeta, nasceu em Minas” inverte. Agora “o poeta” explica, e as vírgulas voltam.",
            },
            {
              f: "Quero só uma coisa[:|g|anuncia] [sossego|i|detalha].",
              p: [["sossego", "Aposto **enumerativo**, anunciado por dois-pontos."]],
            },
            {
              f: "Livros, cadernos, canetas[,|g|separa] [tudo|i|resume] ficou na sala.",
              p: [["tudo", "Aposto **resumitivo**. O verbo concorda com ele: “ficou”."]],
            },
          ],
        },
        {
          id: "vocativo",
          titulo: "Vocativo",
          oque: "É o chamamento. Não faz parte do sujeito nem do predicado, por isso fica sempre isolado por vírgula, em qualquer posição.",
          ex: [
            {
              f: "[Maria|i|chamamento][,|g|isola] vou ao cinema com a sua irmã.",
              p: [["Maria", "É com quem falo. Quem vai ao cinema sou eu."]],
            },
            {
              f: "Vou[,|g|abre] [Maria|i|chamamento][,|g|fecha] ao cinema.",
              p: [["Maria", "No meio, exige as duas vírgulas."]],
            },
            {
              f: "[João e Maria|i|chamamento][,|g|isola] [casem|v|ordem]-se logo.",
              p: [["João e Maria", "Vocativo com imperativo. Quem casa são eles, mas o sujeito é “vocês”, subentendido."]],
              m: "“João e Maria casem-se logo” parece ter sujeito e verbo no trilho, e a ordem perde o sentido.",
            },
            {
              f: [
                ["sen", "[Doutor|i|chamamento][,|g|isola] o paciente chegou."],
                ["sen", "[O doutor|s|sujeito] [chegou|v|verbo] com o paciente."],
              ],
              p: [["Doutor,", "Alguém avisa o doutor."], ["O doutor", "É sujeito, sem vírgula."]],
            },
            {
              f: [
                ["sen", "Não[,|g|pausa] espere!"],
                ["sen", "Não espere!"],
              ],
              p: [["Não, espere", "Negou algo e pediu que esperasse."], ["Não espere", "Mandou não esperar."]],
              mt: "Perceba:",
              m: "não é vocativo, mas mostra o mesmo poder da vírgula: isolar uma palavra muda o que ela comanda.",
            },
          ],
        },
        {
          id: "adjunto-adverbial",
          titulo: "Adjunto adverbial fora do lugar",
          curto: "Adjunto adverbial",
          oque:
            "O lugar natural do adjunto é o fim da oração. Se ele vai para o início ou para o meio, a vírgula avisa. Se é curto, a vírgula do início é opcional.",
          figura: <FigAdjunto />,
          corrige: [
            [
              "caso tenha menos que 2 advérbios, a vírgula é facultativa; mais de um, obrigatória",
              "adjunto curto deslocado: vírgula opcional; adjunto longo deslocado: use a vírgula",
              "O que conta é a extensão do trecho, e não a quantidade de advérbios. Costuma-se chamar de curto o de duas ou três palavras.",
            ],
            [
              "“Ontem fui comi a melhor sopa”",
              "“Ontem comi a melhor sopa”",
              "Havia dois verbos onde só cabia um.",
            ],
          ],
          ex: [
            {
              f: "Minha amiga [brincou|v|verbo] [no parque|i|no lugar natural].",
              p: [["no parque", "Fim da oração. Sem vírgula."]],
            },
            {
              f: "[No parque|i|deslocado][,|g|avisa] minha amiga [brincou|v|verbo].",
              p: [["No parque", "Curto e no início. A vírgula é aceita e deixa clara a mudança de ordem."]],
            },
            {
              f: [
                ["fac", "[Ontem|i|curto][,|g|opcional] comi a melhor sopa da minha vida."],
                ["fac", "[Ontem|i|curto] comi a melhor sopa da minha vida."],
              ],
              p: [["Ontem", "Um advérbio só. As duas formas estão certas e o sentido não muda."]],
            },
            {
              f: "[No meio da balbúrdia dos amigos|i|longo][,|g|necessária] a concentração no sentir era difícil.",
              fonte: "Alternativa correta da VUNESP, TJ-SP, Escrevente, 2017",
              p: [["No meio da balbúrdia dos amigos", "Seis palavras. Sem a vírgula, o leitor demora a achar o sujeito."]],
            },
            {
              f: "Havia milhões de pessoas que[,|g|abre] [em 2023|i|encaixe][,|g|fecha] viviam assombradas pela fome.",
              fonte: "Alternativa correta da VUNESP, Lins, 2024 (adaptada)",
              p: [["em 2023", "Entrou entre “que” e o verbo. No meio, ou uso as duas vírgulas ou nenhuma."]],
            },
            {
              f: [
                ["no", "Ela[,|e|falta a segunda] na semana passada comprou um carro."],
                ["ok", "Ela[,|g|abre] [na semana passada|i|encaixe][,|g|fecha] comprou um carro."],
              ],
              p: [["na semana passada", "Com uma vírgula só, o sujeito fica separado do verbo."]],
            },
          ],
        },
        {
          id: "predicativo",
          titulo: "Predicativo do sujeito deslocado",
          curto: "Predicativo do sujeito",
          oque:
            "Predicativo do sujeito indica o estado do sujeito naquela ação. Fora do lugar natural, fica isolado por vírgula. Colado ao substantivo e sem vírgula, o adjetivo passa a fazer parte do nome: é adjunto adnominal.",
          ex: [
            {
              f: "Os meninos[,|g|abre] [inquietos|i|estado][,|g|fecha] esperavam a sua vez na fila.",
              p: [["inquietos", "Todos os meninos estavam inquietos naquele momento. Predicativo intercalado."]],
            },
            {
              f: "[Inquietos|i|estado][,|g|avisa] os meninos esperavam a sua vez na fila.",
              p: [["Inquietos", "Mesmo sentido, agora no início."]],
            },
            {
              f: "Os meninos [inquietos|n|característica] esperavam a sua vez na fila.",
              p: [["inquietos", "Sem vírgula, passa a dizer **quais** meninos. É adjunto adnominal."]],
              m: "com as vírgulas, todos esperavam inquietos. Sem elas, só os inquietos esperavam, e pode haver outros.",
            },
            {
              f: "Os meninos esperavam [inquietos|n|estado] na fila.",
              p: [["inquietos", "Depois do verbo, é o lugar natural do predicativo. Sem vírgula."]],
            },
            {
              f: "[Cansada da viagem|i|estado][,|g|avisa] Ana dormiu no sofá.",
              p: [["Cansada da viagem", "Predicativo com complemento. Pode ter leitura de causa: dormiu porque estava cansada."]],
            },
          ],
        },
        {
          id: "explicativas",
          titulo: "Expressões que explicam, corrigem ou exemplificam",
          curto: "Isto é, ou melhor, aliás",
          oque: "“Isto é, ou seja, ou melhor, aliás, por exemplo, a saber, digo” interrompem a frase e ficam entre vírgulas.",
          ex: [
            {
              f: "Meu pai é mecânico[,|g|abre] [isto é|i|explica][,|g|fecha] conserta carros.",
              p: [["isto é", "O que vem depois traduz o que veio antes."]],
            },
            {
              f: "O livro era muito ruim[,|g|abre] [isto é|i|corrige][,|g|fecha] nem deveria ter sido publicado.",
              fonte: "Alternativa correta da VUNESP, TJ-SP, Escrevente, 2025 (reduzida)",
              p: [["isto é", "A banca pediu vírgulas com o mesmo motivo das que isolavam “ou melhor”."]],
              m: "“por isso” era a isca. Também tem duas palavras entre vírgulas, mas indica conclusão.",
            },
            {
              f: "Chegou às dez[,|g|abre] [aliás|i|corrige][,|g|fecha] às onze.",
              p: [["aliás", "Corrige a informação anterior."]],
            },
            {
              f: "Alguns verbos[,|g|abre] [por exemplo|i|exemplifica][,|g|fecha] pedem duas preposições.",
              p: [["por exemplo", "Intercalado entre sujeito e verbo. Par de vírgulas."]],
            },
            {
              f: "É bilíngue[,|g|abre] [ou seja|i|explica][,|g|fecha] fala duas línguas.",
              p: [["ou seja", "Começa com “ou”, mas não é alternativa. Introduz um esclarecimento."]],
            },
          ],
        },
      ],
    },
    {
      id: "virgula-oracoes",
      titulo: "Vírgula entre orações",
      curto: "Vírgula entre orações",
      casos: [
        {
          id: "oracao-adverbial",
          titulo: "Oração adverbial: antes, no meio ou depois da principal",
          curto: "Oração adverbial",
          oque:
            "É um adjunto adverbial com verbo. Antes da principal, vírgula obrigatória. No meio, duas vírgulas. Depois, a vírgula é opcional na maioria dos casos.",
          corrige: [
            [
              "Na ordem direta, a VUNESP considera errado usar a vírgula; opte por considerar incorreto",
              "na ordem direta, a vírgula é facultativa; não elimine a alternativa só por ela",
              "Não encontrei prova nem documento da banca que confirme essa rejeição. Procuro primeiro o erro que não se discute, como vírgula entre sujeito e verbo.",
            ],
            ["2 ordens: direita e indireta", "2 ordens: direta e indireta", "Só um erro de digitação."],
          ],
          ex: [
            {
              f: [
                ["ok", "[Para conseguir uma bala|i|antes][,|g|obrigatória] voltei a trabalhar."],
                ["no", "[Para conseguir uma bala|i|antes][ ‸|f|falta] voltei a trabalhar."],
              ],
              p: [["Para conseguir uma bala", "Finalidade, no início. A vírgula mostra onde começa a principal."]],
            },
            {
              f: [
                ["fac", "Voltei a trabalhar [a fim de conseguir uma bala|i|depois]."],
                ["fac", "Voltei a trabalhar[,|g|opcional] [a fim de conseguir uma bala|i|depois]."],
              ],
              p: [["a fim de conseguir uma bala", "Lugar natural. Sem vírgula é a forma mais comum."]],
            },
            {
              f: "[Embora estivesse cansado|i|antes][,|g|obrigatória] ele continuou trabalhando.",
              p: [["Embora", "Concessiva deslocada."]],
              m: "“Ele continuou trabalhando, embora estivesse cansado”. Depois da principal, a concessiva costuma manter a vírgula.",
            },
            {
              f: "O cidadão[,|g|abre] [ao exercer seus direitos|i|no meio][,|g|fecha] intervém no governo.",
              fonte: "Do texto da prova VUNESP, TJ-SP, Escrevente, 2023 (adaptado)",
              p: [["ao exercer seus direitos", "= quando exerce. Entrou entre sujeito e verbo, com par de vírgulas."]],
            },
            {
              f: "[Se você me ajudar|i|antes][,|g|obrigatória] estudarei mais.",
              p: [["Se você me ajudar", "Condicional no início."]],
              m: "“Estudarei mais se você me ajudar” dispensa a vírgula.",
            },
            {
              f: "[Porque perdeu o jogo|i|antes][,|g|obrigatória] ele chorou.",
              p: [["Porque perdeu o jogo", "Causal no início. Aqui “porque” não é explicativo."]],
            },
          ],
        },
        {
          id: "oracao-adjetiva",
          titulo: "Oração adjetiva: a vírgula muda quantos são",
          curto: "Oração adjetiva",
          oque:
            "Sem vírgula, a oração **restringe**: fala de uma parte do grupo. Com vírgulas, **explica**: fala do grupo inteiro ou de um ser único.",
          figura: <FigConjuntos />,
          corrige: [
            [
              "“O aluno esperto de malandragem fala baixo”: está implícito o “que é” antes de “esperto”",
              "“esperto” é adjetivo comum; adjetiva sem relativo só existe com verbo: “O aluno **aprovado** no concurso”",
              "Sem verbo não há oração. “Aprovado” é particípio e forma uma adjetiva reduzida.",
            ],
          ],
          ex: [
            {
              f: [
                ["sen", "Minha irmã [que mora em São Paulo|i|restringe] é atleta."],
                ["sen", "Minha irmã[,|g|abre] [que mora em São Paulo|i|explica][,|g|fecha] é atleta."],
              ],
              p: [
                ["sem vírgula", "Tenho mais de uma irmã, e falo da que mora em São Paulo."],
                ["com vírgulas", "Tenho uma irmã só. O trecho é informação a mais."],
              ],
              mt: "Ajuste no exemplo:",
              m: "no caderno era “minha mulher”. Troquei por “minha irmã”, para que “ter mais de uma” soe natural.",
            },
            {
              f: "Stephen Hawking[,|g|abre] [que contribuiu muito com a Universidade de Cambridge|i|explica][,|g|fecha] era uma inspiração.",
              fonte: "Alternativa correta da VUNESP, TJ-SP, Escrevente, 2025 (reduzida)",
              p: [["Stephen Hawking", "Nome próprio de um ser único. Não dá para restringir, então a oração é explicativa."]],
            },
            {
              f: [
                ["no", "Os efeitos do aquecimento que[,|e|lugar errado] todos já conhecem[,|g|fecha] agravam a fome."],
                ["ok", "Os efeitos do aquecimento[,|g|abre] [que todos já conhecem|i|explica][,|g|fecha] agravam a fome."],
              ],
              fonte: "Distrator da VUNESP, Lins, 2024 (reduzido)",
              p: [["que", "Abre a oração adjetiva. A vírgula vem antes dele, nunca depois."]],
            },
            {
              f: "Os candidatos [que estudam|i|restringe] passam.",
              p: [["que estudam", "Só esses passam. Com vírgulas, a frase diria que todos os candidatos estudam."]],
            },
            {
              f: "O homem[,|g|abre] [que é mortal|i|explica][,|g|fecha] teme a morte.",
              p: [["que é mortal", "Vale para todos os homens. Sem vírgulas, sugeriria que existem homens imortais."]],
            },
            {
              f: "O aluno [aprovado no concurso|i|restringe] tomou posse.",
              p: [["aprovado", "= que foi aprovado. Adjetiva reduzida, restritiva, sem vírgula."]],
            },
          ],
          duvida: [
            "Tirar as vírgulas de uma explicativa deixa a frase errada?",
            "Às vezes deixa a frase correta, mas com outro sentido. Se o enunciado pergunta sobre correção, uma resposta. Se pergunta sobre manter o sentido, outra. Leio o comando com atenção.",
          ],
        },
        {
          id: "virgula-e",
          titulo: "Vírgula antes de “e”",
          oque:
            "Se o “e” liga ações do mesmo sujeito, em regra não há vírgula. Se os sujeitos são diferentes, a vírgula é aceita e ajuda a leitura.",
          corrige: [
            [
              "conjunção ligando orações de mesmo sujeito: vírgula proibida",
              "isso vale para o “e” que soma; “mas, porém, portanto, logo, pois” levam vírgula mesmo com sujeito igual",
              "“Estudou, mas não passou” tem um só sujeito e precisa da vírgula.",
            ],
            [
              "“Indo a padaria percebi, e Vagner comendo também”",
              "“Fui à padaria, e Vagner ficou em casa”",
              "Faltava a crase em “à padaria”, e as duas orações não se completavam.",
            ],
          ],
          ex: [
            {
              f: "[Casei|v|eu] [e|k|soma] [fui|v|eu] à festa.",
              p: [["e", "Mesmo sujeito (“eu”) nas duas ações. Sem vírgula."]],
            },
            {
              f: [
                ["fac", "[Eu|s|sujeito 1] fui à padaria[,|g|aceita] [e|k|soma] [Vagner|s|sujeito 2] ficou em casa."],
                ["fac", "[Eu|s|sujeito 1] fui à padaria [e|k|soma] [Vagner|s|sujeito 2] ficou em casa."],
              ],
              p: [["Vagner", "Sujeito novo. A vírgula evita que eu leia “fui à padaria e Vagner”, como se fossem dois lugares."]],
            },
            {
              f: "Todos os locais tendem a se parecer[,|g|aceita] [e|k|soma] dessa vez [a globalização|s|sujeito 2] tem tudo a ver com isso.",
              fonte: "Alternativa correta da VUNESP, 2022 (adaptada)",
              p: [["a globalização", "Sujeito diferente de “todos os locais”. A banca validou essa vírgula."]],
            },
            {
              f: "Estudou muito[,|g|contraste] [e|a|= mas] não passou.",
              p: [["e", "Aqui tem valor de “mas”. A vírgula marca a oposição."]],
              mt: "Perceba:",
              m: "o sujeito é o mesmo, e a vírgula está certa. O critério do sujeito vale para o “e” que soma.",
            },
            {
              f: "[E|k|repetido] ri[,|g|separa] [e|k|repetido] chora[,|g|separa] [e|k|repetido] canta.",
              p: [["E ... e ... e", "Repetição do “e” para dar ênfase. Vírgula entre os membros."]],
            },
          ],
        },
        {
          id: "adversativas",
          titulo: "Mas, porém, portanto: vírgula antes e, se deslocadas, dos dois lados",
          curto: "Mas, porém, portanto",
          oque:
            "Antes de adversativa e conclusiva há vírgula. “Porém, contudo, no entanto, portanto” podem ir para o meio da oração, e então ficam entre vírgulas. “Mas” não se desloca.",
          ex: [
            {
              f: "Queria correr[,|g|separa] [mas|a|contraste] me faltava ânimo.",
              p: [["mas", "Fica sempre no início da sua oração, sem vírgula depois."]],
            },
            {
              f: "Queria correr[;|g|separa] faltava-me[,|g|abre] [porém|a|deslocada][,|g|fecha] ânimo.",
              p: [["porém", "Foi para depois do verbo. Par de vírgulas."], [";", "Ponto e vírgula, porque a segunda oração já tem vírgulas."]],
            },
            {
              f: "Achava os sinos frios; admirava-os[,|g|abre] [no entanto|a|deslocada][,|g|fecha] quando tocavam.",
              fonte: "Alternativa correta da VUNESP, TJ-SP, Escrevente, 2024 (reduzida)",
              p: [["no entanto", "Conjunção deslocada. Mesmo sentido se viesse no início."]],
            },
            {
              f: "Vou correr de tarde; [já|a|contraste] Márcio vai varrer a casa.",
              p: [["já", "= por outro lado. Marca a troca de assunto. Não indica tempo."]],
            },
            {
              f: [
                ["ok", "Estudou; [portanto|a|conclusão][,|g|isola] está tranquilo."],
                ["ok", "Estudou; está[,|g|abre] [portanto|a|deslocada][,|g|fecha] tranquilo."],
              ],
              p: [["portanto", "No início ou no meio, é a mesma conclusão."]],
            },
            {
              f: [
                ["no", "Estudou, [mas|a|contraste][,|e|sobra] não passou."],
                ["ok", "Estudou, [mas|a|contraste][,|g|abre] [infelizmente|i|encaixe][,|g|fecha] não passou."],
              ],
              p: [["mas,", "Vírgula depois de “mas” só se houver um encaixe em seguida."]],
            },
          ],
        },
        {
          id: "pois",
          titulo: "“Pois”: a posição muda o sentido",
          oque:
            "Antes do verbo, “pois” explica ou indica causa. Depois do verbo, entre vírgulas, conclui: vale “portanto”.",
          figura: <FigPois />,
          corrige: [
            [
              "Conjunções causais (pois, já que, visto que) terão 2 vírgulas quando deslocadas",
              "“pois” deslocado para depois do verbo deixa de ser causal e passa a ser conclusivo; “já que” e “visto que” não se deslocam assim",
              "A VUNESP cobrou exatamente isto no TJ-SP 2023, e a resposta era “conclusão”.",
            ],
            [
              "“Dito ele, pois, que faria a avaliação no veículo…”",
              "“Cidadão é, pois, o natural de uma cidade”",
              "A frase original não formava período completo. Usei a da própria prova.",
            ],
          ],
          ex: [
            {
              f: "Cidadão [é|v|verbo][,|g|abre] [pois|a|= portanto][,|g|fecha] o natural de uma cidade.",
              fonte: "VUNESP, TJ-SP, Escrevente, 2023",
              p: [["pois", "Depois do verbo e entre vírgulas. Conclui o que foi dito antes."]],
            },
            {
              f: "Leve o guarda-chuva[,|g|separa] [pois|a|= porque] [vai|v|verbo] chover.",
              p: [["pois", "Antes do verbo da sua oração. Explica o conselho."]],
            },
            {
              f: "Faltou[,|g|separa] [pois|a|= porque] [estava|v|verbo] doente.",
              p: [["pois", "Antes do verbo. Motivo da falta."]],
            },
            {
              f: "Ele estava doente; [faltou|v|verbo][,|g|abre] [pois|a|= portanto][,|g|fecha] ao trabalho.",
              p: [["pois", "As mesmas informações, na ordem inversa. O “pois” foi para depois do verbo e passou a concluir."]],
              mt: "Compare com o anterior:",
              m: "lá, “pois” trazia a causa. Aqui, traz a consequência. A palavra não mudou, só a posição.",
            },
            {
              f: "O prazo acabou; não [há|v|verbo][,|g|abre] [pois|a|= portanto][,|g|fecha] o que discutir.",
              p: [["pois", "Troque por “portanto” e o sentido fica igual. É a confirmação."]],
            },
          ],
        },
        {
          id: "consecutiva",
          titulo: "Consecutiva: tão… que, tanto… que",
          curto: "Consecutiva",
          oque:
            "Quando “tão, tanto, tal, tamanho” anuncia um “que” de consequência, as duas partes formam um bloco, e em regra não há vírgula entre elas.",
          ex: [
            {
              f: "A chuva estava [tão|a|intensidade|1] forte [que|a|consequência] inundou a rua.",
              p: [["tão", "Cria a expectativa de um resultado."], ["que inundou a rua", "O resultado."]],
            },
            {
              f: "O diretor falou [tanto|a|intensidade|1] [que|a|consequência] terminou a apresentação afônico.",
              fonte: "VUNESP, TJ-SP, Escrevente, 2023 (reduzido)",
              p: [["tanto que", "As duas palavras estão juntas, e a relação é a mesma."]],
            },
            {
              f: "Sentiu [tamanho|a|intensidade|1] susto [que|a|consequência] deixou cair o copo.",
              p: [["tamanho", "= tão grande."]],
            },
            {
              f: "Teve [tal|a|intensidade|1] surpresa [que|a|consequência] não falou nada.",
              p: [["tal", "= tão grande."]],
            },
            {
              f: "Choveu muito[,|g|separa] [de modo que|a|consequência] a rua inundou.",
              p: [["de modo que", "Sem o “tão” anunciando, a consequência vem solta e a vírgula é natural."]],
              mt: "Perceba:",
              m: "“consecutiva não tem vírgula” vale para o par “tão… que”. Com “de modo que, de forma que”, ela aparece.",
            },
          ],
        },
      ],
    },
    {
      id: "outros-sinais",
      titulo: "Ponto e vírgula, dois-pontos, travessão e aspas",
      curto: "Outros sinais",
      casos: [
        {
          id: "sinais",
          titulo: "Quando a vírgula não basta",
          oque:
            "Não estava no caderno. A banca pergunta se um sinal pode ser trocado por outro e se o sentido se mantém. Preciso saber a função de cada um.",
          figura: <FigSinais />,
          ex: [
            {
              f: "Uns chegaram cedo[;|g|separa blocos] outros, só ao meio-dia.",
              p: [[";", "Separa orações quando uma delas já tem vírgula."]],
            },
            {
              f: [
                ["no", "O edital exige[:|e|corta o trilho] diploma e registro."],
                ["ok", "O edital exige [diploma e registro|o|objeto]."],
              ],
              p: [["exige:", "“Diploma e registro” é objeto de “exige”. Os dois-pontos cortam o trilho."]],
              m: "“O edital exige dois documentos: diploma e registro” está certo. O objeto já apareceu, e a lista é aposto.",
            },
            {
              f: "Ninguém [–|g|abre] [muito menos eles|i|encaixe] [–|g|fecha] suspeitava de nada.",
              fonte: "Adaptado da VUNESP, TJM-SP, 2017: a troca de vírgulas por travessões era correta",
              p: [["muito menos eles", "Dois travessões fazem o papel de duas vírgulas, com mais destaque."]],
            },
            {
              f: "O relatório (entregue ontem) tem erros.",
              p: [["entregue ontem", "Parênteses isolam uma informação secundária. Podem ser trocados por vírgulas."]],
            },
            {
              f: "Anunciaram uma [“parceria estratégica ampla”|n|fala de outro].",
              fonte: "Do texto da prova VUNESP, TJ-SP, Escrevente, 2024",
              p: [["aspas", "Marcam palavras de outra pessoa. Também servem para ironia, gíria e título de obra."]],
            },
            {
              f: "Só havia uma saída[:|g|anuncia] recorrer.",
              p: [[":", "Anunciam uma explicação, uma lista ou uma fala."]],
            },
          ],
          prova: {
            fonte: "VUNESP, Prefeitura de Lins, 2024",
            enunciado: "Assinale a alternativa em que a pontuação está em conformidade com a norma-padrão da língua portuguesa.",
            alts: [
              ["A", "É óbvio[,|e|sobra] que a mudança climática não é a causa primária dessa massa de desvalidos.", "Separa o predicado do sujeito, que é a oração do “que”."],
              ["B", "Havia cerca de 333 milhões de pessoas que[,|g|abre] em 2023[,|g|fecha] viviam assombrados pela fome.", "Adjunto encaixado, com as duas vírgulas.", true],
              ["C", "Em seu relatório, a OMM ressalta[,|e|sobra] que há outras questões no epicentro do problema.", "A primeira vírgula está certa. A segunda separa o verbo do objeto."],
              ["D", "Os efeitos do aquecimento global que[,|e|lugar errado] todos já conhecem, agravam a questão da fome.", "A vírgula deveria vir antes do “que”."],
            ],
            fecho:
              "Mais uma vez há uma vírgula certa antes da errada, em C. O método é o mesmo da crase: conferir todas.",
          },
        },
      ],
    },
  ],
};
