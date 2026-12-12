import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { Glass } from 'glisse';

/**
 * A real <a> sitting on a Glisse Glass surface.
 * Glisse's Button always renders a <button>, so links keep their anchor semantics
 * (open in new tab, copy link, keyboard) and borrow the glass material.
 */
export function GlassLink({
  children,
  className,
  radius = 999,
  ...rest
}: AnchorHTMLAttributes<HTMLAnchorElement> & { children: ReactNode; radius?: number }) {
  return (
    <Glass className={className ? 'gl-link ' + className : 'gl-link'} style={{ borderRadius: radius }}>
      <a {...rest}>{children}</a>
    </Glass>
  );
}
