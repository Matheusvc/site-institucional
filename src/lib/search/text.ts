export function normalize(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/2ª|2a\b/g, "segunda")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

const STOPWORDS = new Set(
  (
    "a o as os um uma uns umas de da do das dos e em no na nos nas ao aos para pra pro por com como que " +
    "quero queria preciso precisaria onde eu meu minha meus minhas mim me faco fazer faz ver vejo consigo consegue " +
    "solicito solicitar sobre se qual quais quando posso pode tenho tem ter esta estou isso essa esse este " +
    "ja mais muito sua seu suas seus voce gostaria saber obter pegar tirar ou nao sim la aqui algum alguma"
  ).split(" "),
);

const KEEP_SHORT = new Set(["ir", "dp", "ti", "rg", "ava", "app", "ead", "tcc", "cpa", "pix"]);

const SUFFIXES = [
  "amentos", "imentos", "amento", "imento", "acoes", "icoes", "mente", "acao", "icao",
  "ados", "idos", "ando", "endo", "indo", "ado", "ido", "ar", "er", "ir", "as", "es", "os", "a", "e", "o", "s",
];

export function stem(token: string): string {
  if (token.length <= 4 || /\d/.test(token)) return token;
  for (const suffix of SUFFIXES) {
    if (token.endsWith(suffix) && token.length - suffix.length >= 4) {
      return token.slice(0, -suffix.length);
    }
  }
  return token;
}

export function tokenize(text: string, { keepStopwords = false } = {}): string[] {
  return normalize(text)
    .split(" ")
    .filter((t) => t && (keepStopwords || ((t.length > 2 || KEEP_SHORT.has(t)) && !STOPWORDS.has(t))));
}

export function stems(text: string): string[] {
  return tokenize(text).map(stem);
}

export function editDistance(a: string, b: string, max = 2): number {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  const d: number[][] = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array<number>(b.length).fill(0)]);
  for (let j = 0; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    let rowMin = Infinity;
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
      }
      rowMin = Math.min(rowMin, d[i][j]);
    }
    if (rowMin > max) return max + 1;
  }
  return d[a.length][b.length];
}
