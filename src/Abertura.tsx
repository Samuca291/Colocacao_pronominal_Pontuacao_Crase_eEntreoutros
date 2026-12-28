import { Frase, Rico, Vere, type Papel } from "./nucleo";
import { FigIncidencia } from "./figuras3";

export function Capa() {
  return (
    <>
      <header className="capa">
        <div className="moldura">
          <h1>Colocação pronominal, crase, regência e pontuação</h1>
          <p>Seu caderno de erros para o TJ-SP, corrigido linha por linha e completado com concordância e sentido das palavras. Cada regra é explicada na própria frase, com as armadilhas que a VUNESP repete.</p>
        </div>
      </header>
      <div className="capa-tira-lugar">
        <div className="capa-tira">
          <Frase s="[Nunca|a|atrai o pronome|1] [me|p|pronome átono] [refiro|v|pede “a”|3] [à|c|a + a] regra sem dar um exemplo." />
        </div>
      </div>
    </>
  );
}

const CORES: [Papel, string, string][] = [
  ["a", "Nunca", "A palavra que comanda: atrai o pronome, pede a preposição ou liga orações."],
  ["p", "me", "O pronome átono, a peça que muda de lugar."],
  ["v", "refiro", "O verbo. Tudo gira em torno dele."],
  ["r", "a", "A preposição, em azul."],
  ["t", "a", "O artigo (ou outro “a”), em amarelo."],
  ["c", "à", "A crase: azul com amarelo dá verde."],
  ["g", ",", "O sinal que está no lugar certo."],
  ["e", "me", "O ponto exato do erro, sempre com ondulado ou fundo vermelho."],
  ["i", "que estuda", "O trecho encaixado, que posso retirar."],
];

const EDITAL: [string, "sim" | "parte" | "nao", string?, string?][] = [
  ["Análise, compreensão e interpretação de textos", "nao"],
  ["Informações literais e inferências possíveis", "nao"],
  ["Ponto de vista do autor", "nao"],
  ["Estruturação do texto: relações entre ideias e coesão", "parte", "oracoes", "conectivos, orações, anáfora"],
  ["Significação contextual de palavras e expressões", "parte", "sinonimos", "o método e seis casos de prova"],
  ["Sinônimos e antônimos", "sim", "sinonimos-antonimos"],
  ["Sentido próprio e figurado", "sim", "figurado"],
  ["Classes de palavras e as relações que estabelecem", "parte", "valor-das-palavras", "pronome, preposição, conjunção, advérbio"],
  ["Concordância verbal e nominal", "sim", "concordancia"],
  ["Regência verbal e nominal", "sim", "regencia"],
  ["Colocação pronominal", "sim", "colocacao-pronominal"],
  ["Crase", "sim", "crase"],
  ["Pontuação", "sim", "pontuacao"],
];

export function Abertura() {
  return (
    <section aria-labelledby="como-ler">
      <h2 className="cap primeiro" id="como-ler">Como ler este caderno</h2>
      <p className="cap-intro">
        Nas frases, cada cor tem uma função e só uma, do começo ao fim. Diante de uma frase nova, tente enxergá-la já colorida.
      </p>
      <dl className="legenda">
        {CORES.map(([r, w, t], i) => (
          <div key={i}>
            <dt><span className={`m p-${r}`}>{w}</span></dt>
            <dd><Rico t={t} /></dd>
          </div>
        ))}
      </dl>
      <p className="txt">
        Ao lado de cada frase há um julgamento por extenso. <Vere v="ok" /> e <Vere v="no" /> seguem a norma-padrão. <Vere v="fac" /> aparece quando duas formas são aceitas com o mesmo sentido. <Vere v="sen" /> avisa que as duas estão certas, mas dizem coisas diferentes. <Vere v="inf" /> é a frase antes da troca pedida.
      </p>
      <p className="txt">
        Embaixo da frase, cada parte aparece entre parênteses com o papel que exerce ali. A linha <strong>“Se mudasse só isto”</strong> troca um detalhe e mostra o efeito. Os exemplos com o nome da banca vêm de provas reais. Os demais foram criados para o estudo.
      </p>

      <h3 className="grupo" id="o-que-cai">O que mais cai em português no TJ-SP</h3>
      <p className="grupo-intro">
        Concordância, colocação, crase, pontuação e regência aparecem uma ou duas vezes por prova cada uma. São poucas, mas decidíveis por regra: quem domina o critério não precisa contar com a sorte.
      </p>
      <FigIncidencia />

      <h3 className="grupo" id="edital">O programa de português do edital e onde ele está aqui</h3>
      <p className="grupo-intro">
        Dos treze itens, sete estão completos e três em parte. Os três primeiros dependem de treino com textos inteiros e ficam fora deste caderno. Concordância, sinônimos, antônimos e sentido figurado não estavam nas suas anotações e foram acrescentados.
      </p>
      <ol className="edital">
        {EDITAL.map(([t, s, id, d]) => (
          <li key={t} className={s}>
            <span>{id ? <a href={`#${id}`}>{t}</a> : t}</span>
            <span className="st">{s === "sim" ? "Completo" : s === "parte" ? <>Em parte: <Rico t={d ?? ""} /></> : "Fora deste caderno"}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
