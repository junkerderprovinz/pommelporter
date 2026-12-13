// The installer's own pictures: the finish of an install and of an uninstall, and an empty folder in the chooser. Each
// comes together once on mount and its accents keep moving after.
import { useMemo } from 'react';
import { body, disc, glint, kit, orbit, part, picture, pop, rect } from './art';

const BOX = [0, 0, 200, 150] as const;

const seal = (x: number, y: number, r: number) =>
  part('seal', 5, pop(disc(x, y, r, 'ok')))
  + part('tick', 6, `<g class="glim-art-draw"><path d="M${x - r * .42} ${y + r * .02}L${x - r * .1} ${y + r * .34}L${x + r * .46} ${y - r * .3}" pathLength="1" fill="none" stroke-width="${(r * .22).toFixed(1)}" stroke-linecap="round" stroke-linejoin="round" class="glim-art-stroke-cut"/></g>`);

const glints = part('glint-1', 7, pop(glint(170, 30, 9), 'twinkle')) + part('glint-2', 7, pop(glint(28, 40, 6), 'twinkle'));

/** The app set up on the computer: its window on the screen and a green seal. */
export const installedSvg = () => picture(BOX,
  part('computer', 1, kit('computer', 92, 74, 136))
  + part('window', 2, body(50, 30, 84, 56, 7, 'accent') + rect(50, 30, 84, 13, 6, 'accent-shade'))
  + seal(150, 108, 24) + glints);

/** The computer cleared: its screen empty and the app's window gone into the bin beside it. */
export const uninstalledSvg = () => picture(BOX,
  part('computer', 1, kit('computer', 78, 74, 124))
  + part('bin', 2, kit('bin', 162, 98, 62))
  + part('window', 5, pop(`<g transform="rotate(-16 162 60)">${body(140, 46, 44, 30, 5, 'accent')}${rect(140, 46, 44, 9, 4, 'accent-shade')}</g>`))
  + part('glint-1', 7, pop(glint(30, 34, 7), 'twinkle')));

/** A folder with nothing in it, and two round sparks circling beside it. */
export const emptyFolderSvg = () => picture([18, 8, 164, 123],
  part('folder', 1, kit('folder', 100, 80, 124, ['folder-back', 'folder-front']))
  + part('mote-1', 5, orbit(disc(172, 24, 4.5, 'accent'))) + part('mote-2', 6, orbit(disc(184, 48, 5.5, 'accent'))));

/** A picture drawn once per mount, so its clips are its own and a redraw does not assemble it again. */
export function Picture({ draw, className }: { draw: () => string; className?: string }) {
  const svg = useMemo(draw, [draw]);
  return <span className={className} aria-hidden="true" dangerouslySetInnerHTML={{ __html: svg }} />;
}
