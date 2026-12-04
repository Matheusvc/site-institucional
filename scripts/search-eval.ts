import { search } from "../src/lib/search/engine";
import { getStaticIndex } from "../src/lib/search/corpus";

const CASES: [query: string, expectedTop3: string[]][] = [
  ["Quero trancar minha matrícula.", ["/servicos/trancamento-de-matricula"]],
  ["Como faço para mudar de curso?", ["/servicos/mudanca-de-curso"]],
  ["Onde vejo minhas notas?", ["/servicos/portal-do-aluno", "/servicos/retificacao-e-registro-de-nota", "/vida-academica"]],
  ["Preciso de uma declaração de vínculo.", ["/servicos/declaracao-de-situacao-academica"]],
  ["Como faço segunda chamada?", ["/servicos/segunda-chamada"]],
  ["Quero negociar minha mensalidade.", ["/servicos/negociacao-de-debitos"]],
  ["Como solicito meu histórico?", ["/servicos/historico-escolar"]],
  ["Onde encontro os livros da biblioteca?", ["/servicos/pesquisa-ao-acervo"]],
  ["Como consigo uma ficha catalográfica?", ["/servicos/ficha-catalografica"]],
  ["Preciso falar com meu coordenador.", ["/servicos/falar-com-coordenacao"]],
  ["tranacmento", ["/servicos/trancamento-de-matricula"]],
  ["segunda via do boleto", ["/servicos/boleto-e-segunda-via"]],
  ["reprovei numa materia", ["/servicos/dependencia-e-adaptacao"]],
  ["paguei duas vezes", ["/servicos/ressarcimento"]],
  ["estou doente vou faltar", ["/servicos/exercicios-domiciliares"]],
  ["esqueci a senha da biblioteca", ["/servicos/senha-da-biblioteca"]],
];

const index = getStaticIndex();
let failures = 0;
for (const [query, expected] of CASES) {
  const top = search(index, query, 3).map((h) => h.doc.href.split("#")[0].split("?")[0]);
  const ok = expected.some((e) => top.includes(e));
  if (!ok) failures++;
  console.log(`${ok ? "✔" : "✘"} ${query.padEnd(42)} → ${top.join(" | ") || "(nada)"}`);
}
console.log(`\n${CASES.length - failures}/${CASES.length} consultas com o serviço esperado no top 3.`);
process.exit(failures ? 1 : 0);
