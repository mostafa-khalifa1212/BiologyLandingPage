"use client";

import { useEffect, useRef } from "react";
import { levelSvg } from "@/lib/levels";

/** The Zoomology microscope, slowly zooming through its seven views. Only runs while it's on screen. */
export default function Eye() {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = box.current!, still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let i = 0, t: ReturnType<typeof setInterval> | undefined;
    const show = (n: number) => {
      const old = el.lastElementChild as HTMLElement | null, d = document.createElement("div");
      d.innerHTML = levelSvg(n); el.appendChild(d);
      if (!old || still) { old?.remove(); return; }
      old.animate([{ transform: "scale(1)", opacity: 1 }, { transform: "scale(3.4)", opacity: 0 }], { duration: 900, easing: "cubic-bezier(.6,0,.5,1)", fill: "forwards" }).onfinish = () => old.remove();
      d.animate([{ transform: "scale(.2) rotate(-14deg)", opacity: 0 }, { opacity: 1, offset: 0.5 }, { transform: "none", opacity: 1 }], { duration: 1000, easing: "cubic-bezier(.3,.6,.2,1)" });
    };
    const io = new IntersectionObserver(([e]) => {
      clearInterval(t);
      if (!e.isIntersecting) return;
      if (!el.firstChild) show(i);
      if (!still) t = setInterval(() => { if (!document.hidden) show((i = (i + 1) % 7)); }, 2300);
    });
    io.observe(el);
    return () => { io.disconnect(); clearInterval(t); };
  }, []);
  return <div className="eye"><div className="fov" ref={box} aria-hidden="true" /></div>;
}
