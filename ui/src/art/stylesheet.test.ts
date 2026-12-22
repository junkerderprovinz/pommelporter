import { expect, it } from 'vitest';
import tokens from '../glimstone/tokens.css?raw';
import { emptyFolderSvg, installedSvg, uninstalledSvg } from './pictures';

it('uses only classes GlimStone draws or moves', () => {
  const used = new Set([installedSvg(), uninstalledSvg(), emptyFolderSvg()].flatMap((svg) => svg.match(/glim-art-[a-z0-9-]+/g) ?? []));
  expect(used.size).toBeGreaterThan(0);
  for (const name of used) expect(tokens, name).toMatch(new RegExp(`\\.${name}\\b`));
});
