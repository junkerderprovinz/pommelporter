import { shake } from "./selectModel.ts";

// A switch is one control with its words, so the whole of it shakes.
const FRAME = ".glim-toggle";

let wired = false;

function answer(control: HTMLElement | null): void {
  if (control) shake(control.closest<HTMLElement>(FRAME) ?? control);
}

/**
 * Shakes a disabled control when someone presses it, so the press is answered
 * instead of ignored. A disabled button fires no click, but browsers still send
 * its pointerdown. A control only marked `aria-disabled` gets its click, from a
 * key too. Later calls do nothing.
 */
export function shakeDisabledControls(): void {
  if (wired || typeof document === "undefined") return;
  wired = true;
  document.addEventListener(
    "pointerdown",
    (e) => {
      if (e.button !== 0) return;
      const hit = e.target as Element;
      answer(hit.closest<HTMLElement>(":disabled") ?? hit.closest(FRAME)?.querySelector<HTMLElement>(":disabled") ?? null);
    },
    true,
  );
  document.addEventListener("click", (e) => answer((e.target as Element).closest<HTMLElement>('[aria-disabled="true"]')), true);
}
