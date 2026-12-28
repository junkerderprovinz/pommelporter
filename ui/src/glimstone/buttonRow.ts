// How wide the buttons of a row stand depends on their words, so whether they
// fit is measured rather than set as a breakpoint.

const ARMED = ".glim-confirm-button--armed";
const WRAP = ".glim-confirm-button-wrap";

const boxesOf = (els: Iterable<Element>) => [...els].map((el) => el.getBoundingClientRect()).filter((b) => b.height > 0);

function onOneLine(row: HTMLElement): boolean {
  const boxes = boxesOf(row.querySelectorAll(".glim-btn"));
  return Math.max(...boxes.map((b) => b.top)) < Math.min(...boxes.map((b) => b.bottom));
}

/**
 * Keeps a row of buttons on one line while it can: `data-row-fit` takes the
 * larger glyphs of a window's foot back to the words' size ("glyphs"), moves
 * the buttons closer together ("tight"), then drops the glyphs beside the words
 * too ("words"), and a row that none of it helps wraps at its normal size. A
 * question without room in the row lies over its line (`data-row-asks`), so a
 * second press on the same spot confirms. Returns the teardown.
 */
export function watchButtonRowFit(row: HTMLElement | null): () => void {
  return watchRow(row, ["glyphs", "tight", "words"]);
}

/**
 * Lays a question without room in the row over its line, as watchButtonRowFit
 * does, and leaves the buttons at rest as they are, for a row that wraps or
 * whose glyphs say how something went. Returns the teardown.
 */
export function watchButtonRowAsk(row: HTMLElement | null): () => void {
  return watchRow(row, []);
}

function watchRow(row: HTMLElement | null, fits: string[]): () => void {
  if (!row) return () => {};
  const box = row.parentElement!;
  // How large each ConfirmButton rests, which its wrapper keeps free while the question lies over the row.
  const places = new WeakMap<Element, { width: string; height: string }>();
  let boxHeight = 0;
  let over: HTMLElement | undefined;

  const rest = () => {
    delete row.dataset.rowFit;
    for (const fit of fits) if (!onOneLine(row)) row.dataset.rowFit = fit;
    if (!onOneLine(row)) delete row.dataset.rowFit;
    for (const wrap of row.querySelectorAll(WRAP)) {
      const { width, height } = getComputedStyle(wrap.querySelector(".glim-btn")!);
      places.set(wrap, { width, height });
    }
    boxHeight = box.offsetHeight;
  };

  const cover = (asking: HTMLElement) => {
    over = asking;
    row.dataset.rowAsks = "";
    Object.assign(asking.style, places.get(asking));
    const place = asking.getBoundingClientRect();
    const under = [...row.querySelectorAll<HTMLElement>(`.glim-btn:not(${ARMED})`)].filter((b) => {
      const { top, bottom } = b.getBoundingClientRect();
      return top < place.bottom && bottom > place.top;
    });
    for (const b of under) b.dataset.rowUnder = "";
    const line = boxesOf([asking, ...under]);
    const top = Math.min(...line.map((b) => b.top));
    const bottom = Math.max(...line.map((b) => b.bottom));
    const left = Math.min(...line.map((b) => b.left));
    const right = Math.max(...line.map((b) => b.right));
    const own = row.getBoundingClientRect();
    const around = box.getBoundingClientRect();
    const { direction, paddingInlineStart } = getComputedStyle(row);
    const start = parseFloat(getComputedStyle(box).paddingInlineStart) + parseFloat(paddingInlineStart);
    const rtl = direction === "rtl";
    const at = {
      top: top - own.top,
      bottom: own.bottom - bottom,
      end: rtl ? left - own.left : own.right - right,
      width: right - left,
      height: bottom - top,
      room: (rtl ? around.right - left : right - around.left) - start,
    };
    for (const [name, px] of Object.entries(at)) asking.style.setProperty(`--ask-${name}`, `${px}px`);
  };

  const measure = () => {
    if (!row.getClientRects().length) return;
    over?.removeAttribute("style");
    over = undefined;
    delete row.dataset.rowAsks;
    for (const b of row.querySelectorAll("[data-row-under]")) b.removeAttribute("data-row-under");
    const asking = row.querySelector(ARMED)?.closest<HTMLElement>(WRAP);
    if (!asking) rest();
    // A line beside the row can move above it for the question, which only the box's height shows.
    else if (places.has(asking) && (!onOneLine(row) || box.offsetHeight !== boxHeight)) cover(asking);
  };

  measure();
  const size = new ResizeObserver(measure);
  size.observe(box);
  const buttons = new MutationObserver(measure);
  buttons.observe(row, { subtree: true, childList: true, characterData: true, attributeFilter: ["class"] });
  void row.ownerDocument.fonts?.ready.then(measure);
  return () => {
    size.disconnect();
    buttons.disconnect();
  };
}
