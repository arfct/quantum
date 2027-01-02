import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import tokensText from '../tokens/tokens.json?raw';

// Read from disk: vitest replaces imported CSS with an empty module. Tests run from the package root.
const css = readFileSync('src/styles/quantum.css', 'utf8');

const tokens = JSON.parse(tokensText);

/** Declarations of the first rule whose selector is exactly `selector`. */
const rule = (selector: string) => {
  const line = css.split('\n').find((l: string) => l.startsWith(`${selector} {`));
  if (!line) throw new Error(`no rule for ${selector}`);
  return line.slice(selector.length);
};
const shadow = (name: string) => tokens.shadow.tokens.find((t: { name: string }) => t.name === name);

describe('styles', () => {
  it('a dialog fits the window and scrolls its content, not its title or actions', () => {
    expect(rule('.q-dialog')).toContain('max-height: 100%');
    expect(rule('.q-dialog__content')).toContain('overflow-y: auto');
    expect(rule('.q-dialog__title')).toContain('flex: none');
    expect(rule('.q-dialog__actions')).toContain('flex: none');
  });

  it('bars and colour regions are flush', () => {
    expect(rule('.q-bottom-nav')).not.toContain('box-shadow');
    expect(rule('.q-bottom-nav::before')).toContain('var(--divider)');
    expect(rule('.q-card__media')).not.toContain('box-shadow');
  });

  it('contained buttons and FABs cast a shadow derived from their own fill', () => {
    expect(rule('.q-btn--contained')).toContain('--q-fill: var(--primary-fill)');
    expect(rule('.q-btn--contained')).toContain('box-shadow: var(--shadow-fill-2)');
    expect(rule('.q-btn--contained:active')).toContain('var(--shadow-fill-8)');
    expect(rule('.q-fab')).toContain('--q-fill: var(--fab)');
    expect(rule('.q-fab')).toContain('box-shadow: var(--shadow-fill-6)');
    expect(rule('.q-fab:active')).toContain('var(--shadow-fill-12)');
  });

  it('disabled filled controls have no shadow; text and outlined buttons are flat', () => {
    expect(rule('.q-btn--contained:disabled')).toContain('box-shadow: none');
    expect(rule('.q-fab:disabled')).toContain('box-shadow: none');
    expect(rule('.q-btn')).not.toContain('box-shadow:');
    expect(rule('.q-btn--outlined')).not.toContain('box-shadow');
  });

  it('fill shadow tokens derive from --q-fill and have a value per theme', () => {
    for (const n of [2, 4, 6, 8, 12]) {
      const t = shadow(`shadow-fill-${n}`);
      expect(t.scope).toBe('fill');
      expect(t.value).toContain('color-mix(in srgb, var(--q-fill, var(--primary-fill)), black var(--shadow-fill-shade))');
      expect(t.value).not.toMatch(/rgba?\(/);
    }
    expect(shadow('shadow-fill-shade').value).toBe('25%');
    for (const name of ['shadow-fill-key', 'shadow-fill-ambient']) {
      expect(Object.keys(shadow(name).value)).toEqual(['light', 'dark']);
    }
  });

  it('icon weight is a token', () => {
    expect(tokens.icon.tokens.find((t: { name: string }) => t.name === 'icon-weight').value).toBe('300');
    expect(rule('.q-icon')).toContain('--q-icon-wght: var(--icon-weight)');
  });

  it('corner radii are 6px on small components and 8px on medium ones', () => {
    const radius = (name: string) => tokens.radius.tokens.find((t: { name: string }) => t.name === name).value;
    expect(radius('shape-small')).toBe('6px');
    expect(radius('shape-medium')).toBe('8px');
  });

  it('cards are flat with a hairline unless elevated', () => {
    expect(rule('.q-card')).toContain('border: 1px solid var(--divider)');
    expect(rule('.q-card')).not.toContain('box-shadow');
    expect(rule('.q-card--elevated')).toContain('box-shadow: var(--shadow-1)');
  });

  it('button labels are sentence case and buttons are 36px tall', () => {
    for (const s of ['.q-btn', '.q-fab--extended']) expect(rule(s)).not.toContain('uppercase');
    expect(rule('.q-btn')).toContain(' height: 36px');
  });

  it('labels in buttons, segments, chips and FABs are centred on their capitals', () => {
    expect(rule('  .q-label')).toContain('text-box: trim-both cap alphabetic');
    expect(rule('.q-label')).toContain('line-height: 20px');
    for (const f of ['Button', 'SegmentedControl', 'Chip', 'Fab']) expect(readFileSync(`src/components/${f}.tsx`, 'utf8')).toContain('q-label');
  });

  it('text fields have a full border and the switch thumb fits its track', () => {
    expect(rule('.q-field__box::before')).toContain('border: 1px solid var(--outline)');
    expect(css).not.toContain('.q-field__box::after');
    expect(rule('.q-switch__track')).toContain('height: 24px');
    expect(rule('.q-switch__thumb')).toContain('width: 32px; height: 20px');
    expect(rule('.q-switch input:checked ~ .q-switch__track')).toContain('var(--primary-fill)');
  });

  it('palette tokens are the generated Euclid palette', () => {
    const { families } = JSON.parse(readFileSync('palette/euclid-palette.json', 'utf8'));
    const value = (name: string) => tokens.color.tokens.find((t: { name: string }) => t.name === name)?.value;
    for (const [family, f] of Object.entries<{ steps: Record<string, { css: string }> }>(families))
      for (const [step, s] of Object.entries(f.steps)) expect(value(`${family}-${step}`)).toBe(s.css);
    // Fills sit at their hue's natural step.
    expect(value('primary-fill').light).toBe(`{blue-${families.blue.natural.step}}`);
    expect(value('fab').light).toBe(`{red-${families.red.natural.step}}`);
  });
});
