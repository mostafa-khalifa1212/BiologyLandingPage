'use client';
import { Children, Fragment, isValidElement, useEffect, useRef, type CSSProperties, type ReactNode } from 'react';

/** Marks every [data-in] element when it scrolls into view, so the CSS can draw, drop or raise it. Lives once in the layout. */
export default function Motion() {
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      const el = e.target as HTMLElement;
      if (e.isIntersecting) { el.dataset.in = '1'; el.dataset.live = ''; if (!el.classList.contains('doodle')) io.unobserve(el); } else delete el.dataset.live;
    }), { rootMargin: '0px 0px -9% 0px' });
    const scan = (n: ParentNode) => n.querySelectorAll<HTMLElement>('[data-in]:not([data-in="1"])').forEach((e) => io.observe(e));
    scan(document);
    const mo = new MutationObserver((ms) => ms.forEach((m) => m.addedNodes.forEach((n) => { if (n instanceof Element) { if (n.matches('[data-in]:not([data-in="1"])')) io.observe(n); scan(n); } })));
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); };
  }, []);
  return null;
}

/** Text whose words rise out of the line one by one. Elements inside (like the circled word) count as one word. */
export function Words({ as: T = 'h2', children, className = '', d = 0 }: { as?: 'h1' | 'h2' | 'h3' | 'p'; children: ReactNode; className?: string; d?: number }) {
  let i = 0;
  const w = (n: ReactNode) => <span className="wd" key={i}><span style={{ '--i': i++ } as CSSProperties}>{n}</span></span>;
  return (
    <T data-in className={`words ${className}`} style={{ '--d': `${d}ms` } as CSSProperties}>
      {Children.map(children, (c) => {
        if (typeof c === 'string') return c.split(/(\s+)/).map((s, k) => (s.trim() ? w(s) : s ? <Fragment key={'s' + k}> </Fragment> : null));
        if (isValidElement(c) && c.type !== 'br') { const el = c as React.ReactElement<{ className?: string; children?: ReactNode }>; return <span className={el.props.className}>{w(el.props.children)}</span>; }
        return c;
      })}
    </T>
  );
}

/** Four pen strokes that draw a box around the parent (which needs position: relative). */
export const InkBox = () => <span className="ib" aria-hidden="true"><i /><i /><i /><i /></span>;
export const SheetBg = () => <span className="sheet-bg" aria-hidden="true"><i><i /></i><i><i /></i></span>;

/** Runs `cb` with how far an element has scrolled past, at most once per frame. */
export function useScroll(ref: React.RefObject<HTMLElement | null>, cb: (r: DOMRect, vh: number) => void) {
  const fn = useRef(cb); fn.current = cb;
  useEffect(() => {
    let q = 0;
    const run = () => { q = 0; if (ref.current) fn.current(ref.current.getBoundingClientRect(), window.innerHeight); };
    const ask = () => { q ||= requestAnimationFrame(run); };
    run(); addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask);
    const ro = new ResizeObserver(ask); if (ref.current) { ro.observe(ref.current); [...ref.current.children].forEach((c) => ro.observe(c)); }
    return () => { cancelAnimationFrame(q); ro.disconnect(); removeEventListener('scroll', ask); removeEventListener('resize', ask); };
  }, [ref]);
}

/** Binder pages that stay put while the next one slides over them, tilting away as they're covered. */
export function Stack({ children }: { children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  useScroll(box, (_, vh) => {
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const p = [...box.current!.querySelectorAll<HTMLElement>(':scope > .page')];
    const top = p.map((e) => { const t = Math.min(104, vh - e.offsetHeight - 24); e.style.setProperty('--top', t + 'px'); return t; });
    p.forEach((e, i) => {
      const next = p[i + 1]; if (!next || still) return;
      const from = top[i] + e.offsetHeight, y = next.getBoundingClientRect().top;
      const k = Math.min(1, Math.max(0, (from - y) / Math.max(1, from - Math.max(top[i + 1], 0))));
      e.style.setProperty('--cover', k.toFixed(3)); e.style.transform = k ? `rotate(${(-5 * k).toFixed(2)}deg) scale(${(1 - 0.05 * k).toFixed(3)})` : '';
    });
  });
  return <div className="stack wrap" ref={box}>{children}</div>;
}
export function Page({ label, n, id, children }: { label: string; n: string; id?: string; children: ReactNode }) {
  return (
    <section className="page" id={id}>
      <span className="grid" aria-hidden="true" />
      <span className="holes" aria-hidden="true">{[0, 1, 2, 3, 4].map((i) => <i key={i} />)}</span>
      <div className="page-h"><span>{label}</span><b>{n}</b></div>
      <div className="page-b">{children}</div>
      <div className="page-f" />
    </section>
  );
}
