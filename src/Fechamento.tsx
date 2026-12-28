import type { CapituloT } from "./nucleo";
import { Rico } from "./nucleo";

const DECISOES: [string, string, string, string][] = [
  ["“Se” conjunção ou pronome?", "Troque por “caso”. Se couber, é conjunção e pode abrir a frase.", "Se chover, avise-me.", "reconhecer"],
  ["Próclise ou as duas?", "Há sujeito expresso, mas ele próprio é “ninguém, todos, tudo”? Então só próclise.", "Ninguém se queixou.", "sujeito-expresso"],
  ["O advérbio atrai?", "Só se não houver vírgula entre ele e o verbo.", "Hoje se decide. Hoje, decide-se.", "adverbios"],
  ["Mesóclise ou próclise no futuro?", "Atrativo vence sempre. Sem ele, veja se há sujeito antes.", "Não se realizará. Realizar-se-á.", "meso"],
  ["Onde o pronome não entra na locução?", "Nunca depois de particípio. Com atrativo, nunca com hífen no meio.", "Não se deve fazer. Não deve fazer-se.", "loc-inf-ger-com"],
  ["“O” ou “lhe”?", "O verbo pede “a”? Se não pede, é “o”, mesmo que seja pessoa.", "Aguardavam-na. Obedeciam-lhe.", "od-oi"],
  ["“Lo”, “no” ou “o”?", "Olhe a última letra do verbo que está junto do pronome.", "Comprá-lo, compram-no, compra-o.", "lo-la"],
  ["“À” ou “a”?", "Troque por masculino. Só “ao” confirma a crase.", "À lei, ao código.", "teste-masculino"],
  ["“À” diante de possessivo?", "Primeiro confirme a preposição. Só depois o acento é opcional.", "Referiu-se à/a sua ideia. Defendeu a sua ideia.", "possessivo"],
  ["“A que” ou “à que”?", "Há um substantivo escondido? Então é “à que”.", "A peça a que assisti. Igual à que comprei.", "relativos-crase"],
  ["Há preposição antes do “que”?", "Reponha o nome em ordem direta e veja o que o verbo pede.", "O cargo a que aspiro.", "relativo-preposicao"],
  ["Quem comanda o verbo?", "Corte tudo o que tem preposição antes. O que sobra é o núcleo.", "A sensação dos moradores aumentou.", "cv-nucleo"],
  ["“Haverá” ou “haverão”?", "Com sentido de existir, “haver” não vai ao plural.", "Haverá onze shows. Existirão onze shows.", "cv-haver"],
  ["“Bastante” ou “bastantes”?", "Troque por “muito”. Se virar “muitos”, varia.", "Bastantes interesses. Bastante cansados.", "cn-palavras"],
  ["Uma vírgula ou duas?", "Entre sujeito e verbo, só um par. Uma sozinha é erro.", "Hawking, que contribuiu muito, era uma inspiração.", "svc"],
  ["A vírgula muda o sentido da adjetiva?", "Sem vírgula, parte do grupo. Com vírgulas, o grupo todo.", "Os candidatos que estudam passam.", "oracao-adjetiva"],
  ["“Pois” causa ou conclusão?", "Depois do verbo e entre vírgulas, vale “portanto”.", "Cidadão é, pois, o natural de uma cidade.", "pois"],
];

const FONTES: [string, string, string][] = [
  ["Colocação pronominal em Cunha e Cintra (transcrição no Ciberdúvidas)", "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/a-colocacao-dos-pronomes-atonos/11366", "Futuro, infinitivo, locuções, pausa e particularidades do Brasil."],
  ["Celso Cunha, Gramática, edição Lexikon no site do Aulete", "https://www.aulete.com.br/gram/cap09-03-pronomes_de_tratamento", "Mesma doutrina, com exemplos brasileiros."],
  ["Comparação entre Bechara, Cunha e Cintra e Rocha Lima (Soletras, UERJ)", "https://www.e-publicacoes.uerj.br/index.php/soletras/article/download/4835/3565", "Onde os três concordam e onde divergem."],
  ["Respostas a recursos do IMPARH, com trechos de Cegalla e Bechara", "https://concursos.fortaleza.ce.gov.br/images/Respostas_Recursos_LinguaPortuguesa_Edital_97_2026_SDHDS_Superior.pdf", "Lista de atração de Cegalla e o infinitivo com negativa."],
  ["Luft, Rocha Lima e Bechara sobre “implicar” (UnB)", "https://bdm.unb.br/bitstream/10483/33891/1/2022_RobertaFernandesDeAlmeidaNobrePaim_tcc.pdf", "Regência direta e a inovação “implicar em”."],
  ["“A distância” e “à distância” entre os gramáticos (Clube do Português)", "https://www.clubedoportugues.com.br/crase-distancia-x-distancia/", "Quem aceita e quem não aceita o acento."],
  ["Prova do TJ-SP, Escrevente, 2023, com gabarito", "https://www.indagacao.com.br/2024/09/prova-concurso-de-escrevente-tecnico-judiciario-2023-com-gabarito.html", "Colocação, crase, regência, pontuação e “pois”."],
  ["Prova do TJ-SP, Escrevente, setembro de 2024, comentada", "https://ceisc.com.br/blog/post/confira-o-gabarito-extraoficial-do-concurso-para-escrevente-do-tj-sp!", "Pronomes, crase e regência."],
  ["Prova do TJ-SP, Escrevente, novembro de 2024, comentada", "https://ceisc.com.br/blog/post/confira-o-gabarito-extraoficial-de-escrevente-do-tj-sp-para-comarca-da-capital", "Mesóclise, relativos e pontuação."],
  ["Prova do TJ-SP, Escrevente, 2025, com gabarito", "https://jrconcursos.com.br/simulado-de-escrevente-tecnico-judiciario-tj-sp-vunesp-02/", "Mesóclise, “lhes”, “à qual” e vírgulas."],
  ["Contagem de questões do TJ-SP de 2017 a 2025", "https://concurseirorpg.com.br/guias/provas-anteriores-escrevente-tjsp-vunesp", "Base do gráfico de incidência."],
];

export function Fechamento({ capitulos }: { capitulos: CapituloT[] }) {
  const trocas = capitulos.flatMap((c) => c.grupos.flatMap((g) => g.casos.filter((k) => k.corrige).map((k) => ({ cap: c, caso: k }))));
  const total = trocas.reduce((n, t) => n + t.caso.corrige!.length, 0);
  return (
    <>
      <section aria-labelledby="decisoes">
        <h2 className="cap" id="decisoes">As decisões mais fáceis de trocar</h2>
        <p className="cap-intro">Para a véspera da prova. Cada linha traz a dúvida, o detalhe que a resolve e uma frase para lembrar.</p>
        <div className="tab-rola">
          <table className="tab pilha">
            <thead><tr><th style={{ width: "28%" }}>Dúvida</th><th style={{ width: "40%" }}>O que decide</th><th>Frase</th></tr></thead>
            <tbody>
              {DECISOES.map(([d, q, f, id]) => (
                <tr key={d}><td><a href={`#${id}`} style={{ fontWeight: 700, color: "var(--petroleo)" }}>{d}</a></td><td><Rico t={q} /></td><td className="sv">{f}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="correcoes">
        <h2 className="cap" id="correcoes">O que mudou em relação ao caderno original</h2>
        <p className="cap-intro">São {total} correções. Vale reler as antigas uma vez: desaprender a regra errada também faz parte da revisão. Erros de digitação que não afetavam a regra foram ajustados sem entrar na lista.</p>
        {capitulos.map((c) => {
          const meus = trocas.filter((t) => t.cap === c);
          if (!meus.length) return null;
          return (
            <div key={c.id}>
              <h4 className="caso" style={{ marginTop: "3rem" }}>{c.curto ?? c.titulo}</h4>
              <ul className="trocas">
                {meus.flatMap(({ caso }) => caso.corrige!.map(([de, para], i) => (
                  <li key={caso.id + i}>
                    <del><Rico t={de} /></del>
                    <ins><Rico t={para} /></ins>
                    <a href={`#${caso.id}`}>{caso.curto ?? caso.titulo}</a>
                  </li>
                )))}
              </ul>
            </div>
          );
        })}
      </section>

      <section aria-labelledby="fontes">
        <h2 className="cap" id="fontes">Fontes e limites</h2>
        <p className="txt">O programa do TJ-SP que consultei não indica gramática de referência. Usei as quatro que mais apareceram em respostas de bancas e materiais de concurso, Cunha e Cintra, Bechara, Rocha Lima e Cegalla, e Celso Luft para regência. Conferi cada regra com gabaritos da VUNESP quando encontrei questão sobre o ponto.</p>
        <p className="txt">Li as gramáticas por transcrições e estudos disponíveis na internet, e não nas edições impressas. Parte dos comentários das provas de 2021 e 2024 vem de gabaritos de cursos. Quando as gramáticas divergem ou não achei posição da banca, o texto diz isso no próprio caso.</p>
        <ul className="fontes">
          {FONTES.map(([n, u, d]) => (
            <li key={u}><a href={u} target="_blank" rel="noreferrer">{n}</a><br /><Rico t={d} /></li>
          ))}
        </ul>
      </section>
    </>
  );
}
