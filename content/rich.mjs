// Converts the simple rich-text marker used in seed.mjs into Sanity "Portable Text" blocks.
let n = 0;
const key = () => `k${(n++).toString(36)}${Math.random().toString(36).slice(2, 8)}`;

export function toBlocks(lines) {
  return lines.map((raw) => {
    const bullet = raw.startsWith('- ');
    const text = bullet ? raw.slice(2) : raw;
    const markDefs = [];
    const children = [];
    let last = 0;
    for (const m of text.matchAll(/\[([^\]]+)\]\(([^)]+)\)/g)) {
      if (m.index > last) children.push({ _type: 'span', _key: key(), text: text.slice(last, m.index), marks: [] });
      const k = key();
      markDefs.push({ _type: 'link', _key: k, href: m[2] });
      children.push({ _type: 'span', _key: key(), text: m[1], marks: [k] });
      last = m.index + m[0].length;
    }
    if (last < text.length || !children.length) children.push({ _type: 'span', _key: key(), text: text.slice(last), marks: [] });
    return { _type: 'block', _key: key(), style: 'normal', markDefs, children, ...(bullet ? { listItem: 'bullet', level: 1 } : {}) };
  });
}

export const newKey = key;
