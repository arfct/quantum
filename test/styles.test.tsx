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
  it('a dialog fits the window and scrolls its body, not its header or footer', () => {
    expect(rule('.q-dialog')).toContain('max-height: 100%');
    expect(rule('.q-dialog__body')).toContain('overflow-y: auto');
    expect(rule('.q-dialog__header')).toContain('flex: none');
    expect(rule('.q-dialog__footer')).toContain('flex: none');
  });

  it('bars and colour regions are flush', () => {
    expect(rule('.q-bottom-nav')).not.toContain('box-shadow');
    expect(rule('.q-bottom-nav::before')).toContain('var(--divider)');
    expect(rule('.q-card__media')).not.toContain('box-shadow');
  });

  it('solid buttons, solid icon buttons and FABs cast a shadow derived from their own fill', () => {
    expect(rule('.q-btn--solid')).toContain('--q-fill: var(--default-fill)');
    expect(rule('.q-btn--inverse.q-btn--solid')).toContain('--q-fill: var(--inverse-fill)');
    expect(rule('.q-btn--theme.q-btn--solid')).toContain('--q-fill: var(--primary-fill)');
    expect(rule('.q-btn--solid')).toContain('box-shadow: var(--shadow-fill-2)');
    expect(rule('.q-btn--solid:active')).toContain('var(--shadow-fill-8)');
    expect(rule('.q-btn--danger.q-btn--solid')).toContain('--q-fill: var(--error-fill)');
    expect(rule('.q-icon-btn--solid')).toContain('box-shadow: var(--shadow-fill-2)');
    for (const s of ['.q-btn--solid', '.q-icon-btn--solid', '.q-fab']) expect(tokens.shadow.fillScope).toContain(s);
    expect(rule('.q-fab')).toContain('--q-fill: var(--fab)');
    expect(rule('.q-fab')).toContain('box-shadow: var(--shadow-fill-6)');
    expect(rule('.q-fab:active')).toContain('var(--shadow-fill-12)');
  });

  it('disabled filled controls have no shadow; other buttons are flat', () => {
    expect(rule('.q-btn--solid[data-disabled]:not(.q-btn--loading)')).toContain('box-shadow: none');
    expect(rule('.q-fab:disabled')).toContain('box-shadow: none');
    expect(rule('.q-btn')).not.toContain('box-shadow:');
    for (const v of ['outline', 'borderless']) expect(rule(`.q-btn--${v}`)).not.toContain('box-shadow');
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
    for (const f of ['Button', 'SegmentedControl', 'Chip', 'Fab', 'Select', 'Menu']) expect(readFileSync(`src/components/${f}.tsx`, 'utf8')).toContain('q-label');
  });

  it('text fields have a full border and the switch thumb fits its track', () => {
    expect(rule('.q-field__box::before')).toContain('border: 1px solid var(--outline)');
    expect(css).not.toContain('.q-field__box::after');
    expect(rule('.q-switch')).toContain('--q-switch-w: 54px; --q-switch-h: 24px; --q-switch-thumb: 32px');
    expect(rule('.q-switch__thumb')).toContain('width: var(--q-switch-thumb); height: calc(var(--q-switch-h) - 4px)');
    expect(rule('.q-switch__thumb')).toContain('background: var(--white)');
    expect(rule('.q-switch .q-switch__track[data-checked]')).toContain('var(--q-switch-on)');
    expect(rule('.q-switch')).toContain('--q-switch-on: var(--default-fill)');
    expect(rule('.q-switch--theme')).toContain('--q-switch-on: var(--primary-fill)');
  });

  it('a select shares the menu sheet and rows', () => {
    const select = readFileSync('src/components/Select.tsx', 'utf8');
    for (const name of ['q-menu-positioner', "'q-menu'", "'q-menu__item'", 'q-menu__check', 'q-menu__separator']) expect(select).toContain(name);
    expect(css).not.toContain('.q-select__item');
  });

  it('status colours are tokens: sky for information, amber for warnings', () => {
    const value = (name: string) => tokens.color.tokens.find((t: { name: string }) => t.name === name)?.value;
    expect(JSON.stringify(value('info'))).toContain('sky-');
    expect(JSON.stringify(value('warning'))).toContain('amber-');
    expect(JSON.stringify(value('error-fill'))).toContain('red-');
  });

  it('motion stops under reduced motion and forced colours are handled', () => {
    expect(css).toMatch(/@media \(prefers-reduced-motion: reduce\)/);
    expect(css).toMatch(/@media \(forced-colors: active\)/);
  });

  it('palette tokens are the generated Euclid palette', () => {
    const { families } = JSON.parse(readFileSync('palette/euclid-palette.json', 'utf8'));
    const value = (name: string) => tokens.color.tokens.find((t: { name: string }) => t.name === name)?.value;
    for (const [family, f] of Object.entries<{ steps: Record<string, { css: string }> }>(families))
      for (const [step, s] of Object.entries(f.steps)) expect(value(`${family}-${step}`)).toBe(s.css);
    // Fills sit at their hue's natural step.
    expect(value('primary-fill').light).toBe(`{blue-${families.blue.natural.step}}`);
    // Default controls are black and white from the untinted neutral family, and swap with the theme.
    expect(value('default-fill')).toEqual({ light: '{neutral-950}', dark: '{neutral-50}' });
    expect(value('inverse-fill')).toEqual({ light: '{neutral-50}', dark: '{neutral-950}' });
    expect(value('fab').light).toBe(`{red-${families.red.natural.step}}`);
    // The accent is indigo: its natural step with white in light theme, a light step with black in dark.
    expect(value('secondary')).toEqual({ light: `{indigo-${families.indigo.natural.step}}`, dark: '{indigo-300}' });
    expect(value('on-secondary')).toEqual({ light: '#ffffff', dark: '#000000' });
  });

  it('the chosen option of a select and the checked row of a menu both show the check', () => {
    expect(css).toContain('.q-menu__check[data-checked], .q-menu__check[data-selected] { visibility: visible; }');
  });
});
