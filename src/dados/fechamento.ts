/** Edital, lista final de decisões e fontes. */

export type ItemEdital = { t: string; riscado?: boolean; onde: { t: string; id: string }[] };

export const edital: ItemEdital[] = [
  { t: "Análise, compreensão e interpretação de diversos tipos de textos verbais, não verbais, literários e não literários.", onde: [] },
  { t: "Informações literais e inferências possíveis.", onde: [] },
  { t: "Ponto de vista do autor.", onde: [] },
  {
    t: "Estruturação do texto: relações entre ideias; recursos de coesão.",
    onde: [
      { t: "Catáfora e anáfora", id: "coesao" },
      { t: "Orações", id: "oracoes" },
    ],
  },
  { t: "Significação contextual de palavras e expressões.", onde: [] },
  { t: "Sinônimos e antônimos.", onde: [] },
  { t: "Sentido próprio e figurado das palavras.", onde: [] },
  {
    t: "Classes de palavras: emprego e sentido que imprimem às relações que estabelecem: substantivo, adjetivo, artigo, numeral, pronome, verbo, advérbio, preposição e conjunção.",
    onde: [
      { t: "Locuções", id: "locucoes" },
      { t: "Pois", id: "pois" },
    ],
  },
  { t: "Concordância verbal e nominal.", riscado: true, onde: [] },
  { t: "Regência verbal e nominal.", onde: [{ t: "Regência verbal", id: "regencia" }] },
  { t: "Colocação pronominal.", riscado: true, onde: [{ t: "Colocação pronominal", id: "colocacao" }] },
  { t: "Crase.", riscado: true, onde: [{ t: "Crase", id: "crase" }] },
  { t: "Pontuação.", riscado: true, onde: [{ t: "Pontuação", id: "pontuacao" }] },
];

export const decisoes: { x: string; id: string }[] = [
  { x: "Advérbio não exige pronome. Ele só decide o lugar do pronome que já existe.", id: "negativas-e-adverbios" },
  { x: "No futuro com sujeito antes, valem próclise e mesóclise. Só a ênclise é errada.", id: "mesoclise" },
  { x: "Frase de desejo leva próclise, menos quando o verbo abre a frase.", id: "desejo-e-exclamacao" },
  { x: "_Não_ atrai, mas o infinitivo aceita ênclise mesmo assim: _para não fitá-lo_.", id: "infinitivo" },
  { x: "Infinitivo aceita pronome depois. Particípio, nunca.", id: "locucao-participio" },
  { x: "_Assisti ao filme_ vira _assisti a ele_, e não _assisti-lhe_.", id: "lhe" },
  { x: "_Já que_ gruda no motivo. _Por isso_ gruda no resultado.", id: "locucao-conjuntiva" },
  { x: "Lugar com artigo não basta: _Amava a Paris das luzes_ não tem quem peça o _a_.", id: "nomes-de-lugar" },
  { x: "_De 5h a 6h_ ou _das 5h às 6h_. Nunca uma ponta de cada.", id: "horas" },
  { x: "_Até_ aceita as duas grafias. _Após_ aceita só _a_.", id: "ate-e-apos" },
  { x: "Cardinal costuma dispensar artigo. Ordinal feminino aceita: _à primeira colocada_.", id: "numerais-crase" },
  { x: "Pago **a conta** e pago **ao credor**. Coisa entra direto, pessoa entra com _a_.", id: "agradecer-perdoar-pagar" },
  { x: "Uma vírgula entre sujeito e verbo é erro. Um par de vírgulas é encaixe.", id: "svc" },
  { x: "“Mesmo sujeito, sem vírgula” vale para o _e_. Com _mas_, a vírgula fica.", id: "conjuncao-coordenativa" },
  { x: "Sem verbo não há oração, por mais que eu consiga imaginar um _que é_.", id: "oracao-adjetiva" },
  { x: "_Pois_ antes do verbo explica. Entre vírgulas, depois do verbo, conclui.", id: "pois" },
];

export type Fonte = { nome: string; uso: string; url: string };

export const gramaticas: Fonte[] = [
  {
    nome: "Celso Cunha & Lindley Cintra, Nova Gramática do Português Contemporâneo",
    uso: "Colocação pronominal, transcrita no Ciberdúvidas",
    url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/a-colocacao-dos-pronomes-atonos/11366",
  },
  {
    nome: "Celso Cunha, Gramática Básica (Lexikon)",
    uso: "Pontuação, conjunções deslocadas e “pois”",
    url: "https://www.aulete.com.br/gram/cap19-01-sinais_que_marcam_sobretudo_a_pausa",
  },
  {
    nome: "Bechara, Cunha & Cintra e Rocha Lima comparados",
    uso: "Artigo da revista Soletras (UERJ) sobre a posição do pronome",
    url: "https://www.e-publicacoes.uerj.br/index.php/soletras/article/download/4835/3565",
  },
  {
    nome: "Manual de revisão da FUNAG",
    uso: "Trechos de Cunha & Cintra sobre vírgula; pronome solto na locução",
    url: "https://funag.gov.br/manual/index.php?title=V%C3%ADrgula",
  },
  {
    nome: "Curso “O emprego da vírgula em 4 lições”, STF",
    uso: "Oração adverbial depois da principal, com base em Piacentini",
    url: "https://ead.stf.jus.br/cursos/empregodavirgula/aula4/index.php?pg=20",
  },
  {
    nome: "Artigo da revista Veredas (UFJF) sobre o verbo chegar",
    uso: "Intransitivo na tradição, transitivo circunstancial em Luft",
    url: "https://periodicos.ufjf.br/index.php/veredas/article/download/25085/14116",
  },
  {
    nome: "Monografia da UnB sobre conjunções em Bechara e em Cunha & Cintra",
    uso: "“Por isso” e “por conseguinte” entre as conclusivas",
    url: "https://bdm.unb.br/bitstream/10483/8970/1/2014_CamilaCiarliniGoulartDosSantos.pdf",
  },
  {
    nome: "Clube do Português",
    uso: "Quem aceita e quem recusa o acento em “à distância”",
    url: "https://www.clubedoportugues.com.br/crase-distancia-x-distancia/",
  },
  {
    nome: "Fernando Pestana, “Miopia normativa”",
    uso: "Vírgula antes de “e”; regência de pagar e visar em Luft e Borba",
    url: "https://profpest.substack.com/p/miopia-normativa-f32",
  },
];

export const provas: Fonte[] = [
  {
    nome: "Edital nº 02/2026 do TJ-SP, descrito por Pablo Jamilk",
    uso: "Os 13 itens de Português do Anexo VIII",
    url: "https://pablojamilk.com.br/o-que-cai-de-portugues-no-tj-sp/",
  },
  {
    nome: "TJ-SP 2021, Escrevente (caderno de prova)",
    uso: "Questões 4, 15, 16 e 21",
    url: "https://arquivos.qconcursos.com/prova/arquivo_prova/85467/vunesp-2021-tj-sp-escrevente-tecnico-judiciario-prova.pdf",
  },
  {
    nome: "TJ-SP 2023, Escrevente (gabarito comentado, Ceisc)",
    uso: "Questões 5, 10, 12, 13 e 22",
    url: "https://ceisc.com.br/blog/post/confira-o-gabarito-extraoficial-de-concurso-para-escrevente-do-tj-sp",
  },
  {
    nome: "TJ-SP 2024, Escrevente (gabarito comentado, Ceisc)",
    uso: "Questões 15, 16, 18, 22 e 24, na numeração da versão 3",
    url: "https://ceisc.com.br/blog/post/confira-o-gabarito-extraoficial-do-concurso-para-escrevente-do-tj-sp!",
  },
  {
    nome: "TJ-SP 2025, Escrevente (QConcursos)",
    uso: "Questão da mesóclise, “lembrar-se-ão”",
    url: "https://www.qconcursos.com/questoes-de-concursos/questoes/00e76ff7-d6",
  },
  {
    nome: "Vestibular Unesp 2017",
    uso: "Enunciado que cita Bechara",
    url: "https://estudavest.com.br/questoes/?id=139423",
  },
  {
    nome: "Provas da área policial, 2018 (Estratégia Concursos)",
    uso: "“Não pode-se dizer” como alternativa errada",
    url: "https://concursos.estrategia.com/portal/questoes-vunesp-provas-area-policial-2018/",
  },
];
