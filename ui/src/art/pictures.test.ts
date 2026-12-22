import { describe, expect, it } from 'vitest';
import windowCard from '../components/WindowCard.tsx?raw';
import { emptyFolderSvg, installedSvg, uninstalledSvg } from './pictures';

const parts = (svg: string) => [...svg.matchAll(/data-part="([^"]+)"(?: class="([^"]+)")?/g)].map((m) => `${m[1]} ${m[2] ?? ''}`.trim());

// How deep each part sits among the groups around it, so a part inside another part shows.
function partDepths(svg: string) {
  const depths: number[] = [];
  let parts = 0;
  const open: boolean[] = [];
  for (const m of svg.matchAll(/<g\b([^>]*)>|<\/g>/g)) {
    if (m[0] === '</g>') {
      if (open.pop()) parts--;
      continue;
    }
    const isPart = /data-part=/.test(m[1]!);
    if (isPart) depths.push(parts);
    open.push(isPart);
    if (isPart) parts++;
  }
  return depths;
}

describe('the pictures of the installer', () => {
  it('finish an install with the app on the screen and a seal whose tick draws itself', () => {
    const svg = installedSvg();
    expect(svg).toContain('class="glim-art glim-art-scene own-art"');
    expect(parts(svg)).toEqual(['computer glim-art-l1', 'window glim-art-l2', 'seal glim-art-l5', 'tick glim-art-l6', 'glint-1 glim-art-l7', 'glint-2 glim-art-l7']);
    expect(svg).toMatch(/data-part="seal" class="glim-art-l5"><g class="glim-art-pop">/);
    expect(svg).toMatch(/data-part="tick" class="glim-art-l6"><g class="glim-art-draw">/);
  });

  it('finish an uninstall with the window gone into the bin', () => {
    expect(parts(uninstalledSvg())).toEqual(['computer glim-art-l1', 'bin glim-art-l2', 'window glim-art-l5', 'glint-1 glim-art-l7']);
  });

  it('let their glints twinkle and the sparks of an empty folder circle in place', () => {
    expect(installedSvg().match(/glim-art-pop glim-art-twinkle/g)).toHaveLength(2);
    expect(emptyFolderSvg().match(/<g class="glim-art-pop"><g class="glim-art-orbit">/g)).toHaveLength(2);
  });

  it('never put one part inside another and paint in the palette only', () => {
    for (const svg of [installedSvg(), uninstalledSvg(), emptyFolderSvg()]) {
      expect(partDepths(svg).every((d) => d === 0)).toBe(true);
      expect(svg).not.toMatch(/(fill|stroke)="#/);
    }
  });

  it('keep the clips of two copies apart', () => {
    const ids = [...(uninstalledSvg() + uninstalledSvg()).matchAll(/ id="([^"]+)"/g)].map((m) => m[1]);
    expect(ids.length).toBeGreaterThan(0);
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe('the logo at the top of the window', () => {
  it('stands free, with no tile under it', () => {
    expect(windowCard).not.toMatch(/AppTile|tile-lit|tile-shade/);
  });
});
