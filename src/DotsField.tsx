// Dots Engine (https://dotsengine.dev/) dot field. Source copied into ./components/ui/dot-matrix*;
// license: MIT + Commons Clause, see ./components/ui/DOTS-ENGINE-LICENSE.md.
import { useEffect, useRef, useState } from 'react';
import { DotMatrix } from './components/ui/dot-matrix/dot-matrix';

const SPACING = 22; // px between dots

export default function DotsField({
  pattern = 'plasma',
  spacing = SPACING,
  color,
  speed = 0.3,
  floor = 0.3,
  className,
}: {
  pattern?: 'plasma' | 'pulse' | 'breathe';
  spacing?: number;
  color?: string;
  speed?: number;
  floor?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [grid, setGrid] = useState<{ cols: number; rows: number } | null>(null);
  const [reduced, setReduced] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => {
      const r = el.getBoundingClientRect();
      setGrid({
        cols: Math.ceil(r.width / spacing) + 1,
        rows: Math.ceil(r.height / spacing) + 1,
      });
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMq = () => setReduced(mq.matches);
    onMq();
    mq.addEventListener('change', onMq);
    const io = new IntersectionObserver((es) => setVisible(es.some((e) => e.isIntersecting)));
    io.observe(el);
    return () => {
      ro.disconnect();
      io.disconnect();
      mq.removeEventListener('change', onMq);
    };
  }, [spacing]);

  return (
    <div ref={ref} className={className ? 'dots-field ' + className : 'dots-field'} aria-hidden="true">
      {grid && (
        <DotMatrix
          pattern={pattern}
          lattice={{ cols: grid.cols, rows: grid.rows }}
          size={grid.rows * spacing}
          color={color ?? 'var(--dots-color)'}
          look={{ glow: 0, floor, speed }}
          state={reduced || !visible ? 'paused' : 'running'}
        />
      )}
    </div>
  );
}
