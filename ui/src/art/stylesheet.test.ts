import { describe, expect, it } from 'vitest';
import index from '../index.css?raw';
import { emptyFolderSvg, installedSvg, uninstalledSvg } from './pictures';

const sheets = import.meta.glob<string>('./*.css', { query: '?raw', import: 'default', eager: true });
const engine = sheets['./glimstone-art.css'] ?? '';

const LEVELS = [':root', ":root[data-motion='wild']", ":root[data-motion='off']", ":root[data-motion='storm']"];

// The art dials each innermost rule with exactly this selector declares.
function dials(selector: string): string[] {
  const found = new Set<string>();
  for (const [, sel, body] of engine.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    if (sel!.trim() !== selector) continue;
    for (const [, dial] of body!.matchAll(/(--motion-art-[a-z-]+)\s*:/g)) found.add(dial!);
  }
  return [...found].sort();
}

describe('the picture stylesheet', () => {
  it('is loaded with the app', () => {
    expect(index).toMatch(/@import '\.\/art\/glimstone-art\.css';/);
  });

  it('paints every colour role the pictures use', () => {
    const roles = new Set(
      [installedSvg(), uninstalledSvg(), emptyFolderSvg()].flatMap((svg) => [...svg.matchAll(/glim-art-(?:fill|stroke)-[a-z-]+/g)].map((m) => m[0])),
    );
    expect(roles.size).toBeGreaterThan(0);
    for (const role of roles) expect(engine, role).toMatch(new RegExp(`\\.${role} \\{`));
  });

  it('answers every art dial at every motion level', () => {
    const lively = dials(":root[data-motion='wild']");
    expect(lively.length).toBeGreaterThanOrEqual(6);
    for (const level of LEVELS) expect(dials(level), level).toEqual(lively);
  });

  it('keys no rule off a lively level, so a level added above still moves', () => {
    expect(engine).not.toMatch(/data-motion=['"](?:wild|storm)['"]\][^{,]*\s[.:[]/);
    expect(engine).not.toMatch(/data-motion=['"]subtle['"]/);
  });

  it('plays the assembly only where the system allows motion', () => {
    const gate = engine.search(/@media \(prefers-reduced-motion: no-preference\) \{\s*\/\*/);
    expect(gate).toBeGreaterThan(0);
    expect(engine.slice(0, gate)).not.toMatch(/animation:/);
  });
});
