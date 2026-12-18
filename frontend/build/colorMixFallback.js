// color-mix() is not understood by Chrome 110 and older, the last Chrome that runs on Windows 7 and 8: there, a declaration that uses it is
// dropped, so a section loses its background or a card its border. This PostCSS step writes a plain fallback before every declaration that
// uses color-mix(); a browser that understands color-mix() simply reads the line after it, so nothing changes for them.
//
// The fallback is the colour with the larger share of the mix, so the result stays readable: "brand 9% with white" falls back to white,
// "brand 86% with white" to brand, "ink 10% with transparent" to transparent. A custom property (--x: color-mix(...)) is not dropped by the
// old browser until it is used, so those get the fallback inside @supports not (color-mix) instead.

const MIX = 'color-mix(';

// The index of the ) that closes the ( at `open`, or -1
function closing(text, open) {
  let depth = 0;
  for (let i = open; i < text.length; i += 1) {
    if (text[i] === '(') depth += 1;
    else if (text[i] === ')') { depth -= 1; if (depth === 0) return i; }
  }
  return -1;
}

// Splits on the commas that are not inside brackets
function topLevelCommas(text) {
  const parts = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < text.length; i += 1) {
    if (text[i] === '(') depth += 1;
    else if (text[i] === ')') depth -= 1;
    else if (text[i] === ',' && depth === 0) { parts.push(text.slice(start, i)); start = i + 1; }
  }
  parts.push(text.slice(start));
  return parts.map((p) => p.trim());
}

// "var(--al-deep) 86%" -> { colour: 'var(--al-deep)', share: 86 }; no percentage -> share null
function colourStop(text) {
  const m = /^(.*?)\s+(\d+(?:\.\d+)?)%$/.exec(text.trim());
  return m ? { colour: m[1].trim(), share: Number(m[2]) } : { colour: text.trim(), share: null };
}

// The colour with the larger share of one color-mix(...) body; a tie goes to the first
export function dominantColour(body) {
  const args = topLevelCommas(body);
  if (args.length !== 3 || !/^in\s/i.test(args[0])) return null;
  const a = colourStop(args[1]);
  const b = colourStop(args[2]);
  let shareA = a.share;
  let shareB = b.share;
  if (shareA === null && shareB === null) { shareA = 50; shareB = 50; }
  else if (shareA === null) shareA = 100 - shareB;
  else if (shareB === null) shareB = 100 - shareA;
  return shareB > shareA ? b.colour : a.colour;
}

/** The value with every color-mix(...) (innermost first) replaced by its dominant colour, or null when one cannot be read */
export function withoutColorMix(value) {
  let out = value;
  for (let guard = 0; guard < 50 && out.includes(MIX); guard += 1) {
    const start = out.lastIndexOf(MIX);
    const open = start + MIX.length - 1;
    const end = closing(out, open);
    if (end < 0) return null;
    const pick = dominantColour(out.slice(open + 1, end));
    if (!pick) return null;
    out = `${out.slice(0, start)}${pick}${out.slice(end + 1)}`;
  }
  return out.includes(MIX) ? null : out;
}

const SUPPORTS = '(color: color-mix(in srgb, red, blue))';

export function colorMixFallback() {
  return {
    postcssPlugin: 'al-color-mix-fallback',
    Once(root, { AtRule, Rule }) {
      const seen = new WeakSet();
      root.walkDecls((decl) => {
        if (seen.has(decl) || !decl.value.includes(MIX)) return;
        seen.add(decl);
        const fallback = withoutColorMix(decl.value);
        if (fallback === null) return;
        if (decl.prop.startsWith('--')) {
          const rule = decl.parent;
          if (rule?.type !== 'rule') return;
          // Inside the rule's own parent, right after it: same selector, later in the file, so it wins where color-mix is unknown
          const holder = new Rule({ selector: rule.selector });
          holder.append({ prop: decl.prop, value: fallback });
          const wrap = new AtRule({ name: 'supports', params: `not ${SUPPORTS}` });
          wrap.append(holder);
          rule.after(wrap);
        } else {
          decl.before(decl.clone({ value: fallback }));
        }
      });
    },
  };
}
colorMixFallback.postcss = true;
