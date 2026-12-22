// GlimStone's house pictures, drawn as markup: the svg carries ART, each part comes in from its own depth and its payoff
// (pop, draw) sits on a group inside it. Things are drawn from the front in the picture palette, each body split on its
// diagonal into a lit upper left and a shaded lower right. The pieces in kit/ are the ones BombVault, ArrowLoop and
// CannonCommander draw from.

const ART = 'glim-art glim-art-scene own-art';

export type Tone = 'accent' | 'stone' | 'ok';
export type KitName = 'bin' | 'computer' | 'folder';

const SOURCES = import.meta.glob<string>('./kit/*.svg', { query: '?raw', import: 'default', eager: true });

const n = (v: number) => +v.toFixed(2);

let made = 0;
// A name no other picture on the page uses, for the clips inside one drawing.
export const uid = (stem = 'art') => `${stem}${++made}`;

/** A part of a picture: one layer of the assembly, never nested in another. */
export const part = (name: string, layer: number, inner: string) =>
  `<g data-part="${name}"${layer ? ` class="glim-art-l${layer}"` : ''}>${inner}</g>`;

/** The payoff of a part, on an unclassed wrapper inside it. A small accent drifts on after it once it has landed, and a
 *  glint twinkles on a beat of its own. */
export const pop = (inner: string, after: 'idle' | 'twinkle' | false = false) =>
  `<g class="glim-art-pop${after ? ` glim-art-${after}` : ''}">${inner}</g>`;
/** A round spark that circles in place at an even speed once it has popped. */
export const orbit = (inner: string) => `<g class="glim-art-pop"><g class="glim-art-orbit">${inner}</g></g>`;

/** The whole picture, in the box it is drawn in. */
export const picture = (box: readonly number[], inner: string, cls = '') =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box.join(' ')}" class="${ART}${cls ? ` ${cls}` : ''}" aria-hidden="true" focusable="false">${inner}</svg>`;

// The lit half of a rounded rectangle: the part above its diagonal from the top right corner to the bottom left one,
// which crosses both corners' arcs.
function litHalf(x: number, y: number, w: number, h: number, rx: number): string {
  const r = Math.min(rx, w / 2, h / 2);
  if (r <= 0) return `M${x} ${y}H${x + w}L${x} ${y + h}Z`;
  const t = (r * (w + h - Math.sqrt(2 * w * h))) / (w * w + h * h);
  return `M${n(x + w - t * w)} ${n(y + t * h)}A${r} ${r} 0 0 0 ${n(x + w - r)} ${y}H${n(x + r)}A${r} ${r} 0 0 0 ${x} ${n(y + r)}`
    + `V${n(y + h - r)}A${r} ${r} 0 0 0 ${n(x + t * w)} ${n(y + h - t * h)}Z`;
}

const fill = (role: string) => `class="glim-art-fill-${role}"`;

/** A body: a rounded rectangle in a tone, its lower right half in the tone's shade. */
export const body = (x: number, y: number, w: number, h: number, r: number, tone: Tone = 'stone') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" ${fill(`${tone}-shade`)}/><path d="${litHalf(x, y, w, h, r)}" ${fill(tone)}/>`;

/** A round body, lit on its upper left half. */
export function disc(cx: number, cy: number, r: number, tone: Tone = 'stone') {
  const k = r / Math.SQRT2;
  return `<circle cx="${cx}" cy="${cy}" r="${r}" ${fill(`${tone}-shade`)}/>`
    + `<path d="M${n(cx - k)} ${n(cy + k)}A${r} ${r} 0 0 1 ${n(cx + k)} ${n(cy - k)}Z" ${fill(tone)}/>`;
}

/** A flat rectangle in one role, for openings and small marks. */
export const rect = (x: number, y: number, w: number, h: number, r: number, role: string) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" ${fill(role)}/>`;

/** A four-pointed glint by its middle, as GlimStone's safe throws them. */
export const glint = (x: number, y: number, r: number, role = 'accent') =>
  `<path d="M${x} ${y - r}Q${x} ${y} ${x + r} ${y}Q${x} ${y} ${x} ${y + r}Q${x} ${y} ${x - r} ${y}Q${x} ${y} ${x} ${y - r}Z" ${fill(role)}/>`;

interface Piece { box: number[]; groups: [string, string][]; defs: string }
const pieces = new Map<string, Piece>();

// The kit's files are flat: an optional defs block and the named groups side by side, so a count of open and closed
// groups finds where each one ends without a DOM, which the tests do not have.
function read(name: KitName): Piece {
  const known = pieces.get(name);
  if (known) return known;
  const text = SOURCES[`./kit/${name}.svg`]!;
  const groups: [string, string][] = [];
  for (let at = text.indexOf('<g data-kit="'); at >= 0; at = text.indexOf('<g data-kit="', at + 1)) {
    let depth = 0, end = at;
    for (const m of text.slice(at).matchAll(/<g[\s>]|<\/g>/g)) {
      depth += m[0] === '</g>' ? -1 : 1;
      if (!depth) { end = at + m.index! + 4; break; }
    }
    groups.push([text.slice(at + 13, text.indexOf('"', at + 13)), text.slice(at, end)]);
  }
  const made = {
    box: text.match(/viewBox="([^"]+)"/)![1]!.split(' ').map(Number),
    defs: text.match(/<defs>.*?<\/defs>/)?.[0] ?? '',
    groups,
  };
  pieces.set(name, made);
  return made;
}

/** A piece of the kit centred on x, y and `width` wide, whole or only its named groups. It is a group rather than a
 *  nested svg, since Firefox misplaces the box of a nested svg and a pop or turn would swing about that box. */
export function kit(name: KitName, x: number, y: number, width: number, only?: readonly string[]) {
  const { box, groups, defs } = read(name);
  const scale = width / box[2]!;
  const height = box[3]! * scale;
  const inner = defs + groups.filter(([g]) => !only || only.includes(g)).map(([, s]) => s).join('');
  return `<g transform="translate(${n(x - width / 2)} ${n(y - height / 2)}) scale(${+scale.toFixed(4)}) translate(${-box[0]!} ${-box[1]!})">`
    + `${inner.replaceAll('__ID__', uid('kit'))}</g>`;
}
