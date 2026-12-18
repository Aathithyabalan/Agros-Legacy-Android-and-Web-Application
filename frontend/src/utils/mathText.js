// Signs for maths and chemistry in the text of a question:
//   H_{2}O                below the line       10^{−5}, NH_{4}^{+}   above the line
//   {a}/{b}               a fraction           √{3}, √[3]{x}         a root
//   bar{x}                the mean, a line over it
//   ∫{0}{10}, Σ{i=1}{n}   below and above the sign                   lim{t→∞}   below the word
//   matrix{1,2;3,4}       rows end with ;      |matrix{1,2;3,4}|     a determinant
// They can stand inside each other. Other signs are typed as they are: × ÷ ± ≤ ≥ ≠ ≈ ∞ ∂ ∇ ∈ ∪ ∩ θ λ σ π ρ η Δ ° → ⇌

// What is between the { at position i and its own }, and where it ends; null when there is none
function group(text, i) {
  if (text[i] !== '{') return null;
  let open = 0;
  for (let k = i; k < text.length; k += 1) {
    if (text[k] === '{') open += 1;
    if (text[k] === '}') open -= 1;
    if (open === 0) return { inside: text.slice(i + 1, k), end: k + 1 };
  }
  return null;
}

const ONE = { '_': 'sub', '^': 'sup' };

// The sign that starts at position i as { part, end }, or null for an ordinary letter
function signAt(text, i) {
  const c = text[i];
  if (ONE[c]) {
    const g = group(text, i + 1);
    return g && { part: { kind: ONE[c], parts: mathParts(g.inside) }, end: g.end };
  }
  if (c === '√') {
    const degree = /^\[([^\]]+)\]/.exec(text.slice(i + 1));
    const g = group(text, i + 1 + (degree ? degree[0].length : 0));
    return g && { part: { kind: 'root', parts: mathParts(g.inside), ...(degree && { degree: degree[1] }) }, end: g.end };
  }
  if (c === '∫' || c === 'Σ') {
    const low = group(text, i + 1);
    const high = low && group(text, low.end);
    return high && { part: { kind: 'limits', sign: c, low: mathParts(low.inside), high: mathParts(high.inside) }, end: high.end };
  }
  if (text.startsWith('bar{', i)) {
    const g = group(text, i + 3);
    return g && { part: { kind: 'bar', parts: mathParts(g.inside) }, end: g.end };
  }
  if (text.startsWith('lim{', i)) {
    const g = group(text, i + 3);
    return g && { part: { kind: 'limits', sign: 'lim', low: mathParts(g.inside) }, end: g.end };
  }
  const bars = text.startsWith('|matrix{', i);
  if (bars || text.startsWith('matrix{', i)) {
    const g = group(text, i + (bars ? 7 : 6));
    return g && { part: { kind: 'matrix', bars, rows: g.inside.split(';').map((row) => row.split(',').map((cell) => mathParts(cell.trim()))) }, end: g.end + (bars && text[g.end] === '|' ? 1 : 0) };
  }
  const top = group(text, i);
  const bottom = top && text[top.end] === '/' ? group(text, top.end + 1) : null;
  return bottom && { part: { kind: 'fraction', top: mathParts(top.inside), bottom: mathParts(bottom.inside) }, end: bottom.end };
}

// The text as a list of plain strings and signs
export function mathParts(text) {
  const parts = [];
  let plain = '';
  let i = 0;
  while (i < text.length) {
    const sign = signAt(text, i);
    if (sign) {
      if (plain) parts.push(plain);
      plain = '';
      parts.push(sign.part);
      i = sign.end;
    } else {
      plain += text[i];
      i += 1;
    }
  }
  if (plain) parts.push(plain);
  return parts;
}
