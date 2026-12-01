import type { InputHTMLAttributes } from 'react';

/**
 * A one-line field in GlimStone's field shell: borderless, on a wash that steps
 * up under the pointer and with the keys, and red while `aria-invalid`. Paths
 * keep `dir="ltr"` at the call site, so a right-to-left page does not reorder
 * their separators.
 */
export function TextField({ className = '', ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return <input spellCheck={false} autoComplete="off" {...props} className={`glim-input flex-1 text-start ${className}`} />;
}
