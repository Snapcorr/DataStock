const CYRILLIC: Record<string, string> = {
  А: "A",
  В: "B",
  Е: "E",
  К: "K",
  М: "M",
  Н: "H",
  О: "O",
  Р: "P",
  С: "C",
  Т: "T",
  Х: "X",
  У: "Y",
};

/** Same number with or without dashes, spaces, dots, slashes, or case. */
export function normalizeCatalog(input: string): string {
  const upper = input.toUpperCase();
  let out = "";
  for (const ch of upper) {
    const mapped = CYRILLIC[ch];
    if (mapped) {
      out += mapped;
      continue;
    }
    if (/[A-Z0-9]/.test(ch)) out += ch;
  }
  return out;
}
