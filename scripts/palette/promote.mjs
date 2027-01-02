// Copies palette/euclid-palette.json into tokens/tokens.json as the palette tokens, in place of the ones there.
// Each note gives the step's APCA contrast (Lc) as text on white and on #121212, and marks the family's natural step.
// The semantic roles are left alone: check their contrast by hand after a palette change.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { apcaContrast, parseHex } from './color.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const file = join(root, 'tokens/tokens.json');
const tokens = JSON.parse(readFileSync(file, 'utf8'));
const palette = JSON.parse(readFileSync(join(root, 'palette/euclid-palette.json'), 'utf8'));
const lc = (text, bg) => Math.abs(apcaContrast(parseHex(text), parseHex(bg))).toFixed(0);

const steps = Object.entries(palette.families).flatMap(([family, f]) =>
  Object.entries(f.steps).map(([step, s]) => ({
    name: `${family}-${step}`,
    value: s.css,
    usage:
      `Euclid ${family} ${step}${Number(step) === f.natural.step ? `, the natural step of ${family}` : ''}. ` +
      `As text: Lc ${lc(s.hex, '#FFFFFF')} on white, Lc ${lc(s.hex, '#121212')} on #121212 (background, dark). ` +
      `White text on it: Lc ${Math.abs(s.text.white).toFixed(0)}. Palette reference: charts, illustration, tags and extended status hues; not a replacement for the semantic roles.`,
  })),
);
const isStep = (t) => /^(?!surface-)[a-z]+-\d+$/.test(t.name);
const kept = tokens.color.tokens.filter((t) => !isStep(t));
const at = kept.findIndex((t) => t.name === 'black');
tokens.color.tokens = [...kept.slice(0, at), ...steps, ...kept.slice(at)];
writeFileSync(file, JSON.stringify(tokens, null, 2) + '\n');
console.log(`promoted ${steps.length} steps in ${Object.keys(palette.families).length} families to tokens/tokens.json`);
