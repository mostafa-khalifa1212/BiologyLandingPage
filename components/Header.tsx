"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useCourseRegisterModal } from "@/components/CourseRegisterModal";

const LINKS = [["#results", "results"], ["#free-notes", "notes"], ["#classroom", "classroom"], ["#about", "about"], ["https://zoomology.vercel.app/", "play zoomology"]] as const;

export default function Header() {
  const { openCourseRegister } = useCourseRegisterModal();
  const [open, setOpen] = useState(false);
  const el = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const off = (e: PointerEvent) => !el.current?.contains(e.target as Node) && setOpen(false);
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", off); addEventListener("keydown", k);
    return () => { document.removeEventListener("pointerdown", off); removeEventListener("keydown", k); };
  }, [open]);
  const out = (h: string) => (h.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {});
  return (
    <header className="hdr">
      <div className="wrap top">
        <Link className="logo" href="/" aria-label="Mostafa Khalifa AL Biology, home">
          <img src="/logo-light.png" alt="" width={46} height={46} />
          <b>Mostafa Khalifa<small>AS and A2 Biology</small></b>
        </Link>
        <nav aria-label="Main">
          {LINKS.map(([h, t]) => <a key={h} className="linkish wide" href={h} {...out(h)}>{t}</a>)}
          <button type="button" className="pill hot reg" onClick={openCourseRegister}>Register</button>
          <div className="menu narrow" ref={el}>
            <button type="button" className="pill" aria-expanded={open} aria-label="Menu" onClick={() => setOpen((o) => !o)}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" d="M4 7h16M4 12h16M4 17h11" /></svg>
            </button>
            {open && <div className="menu-pop">{LINKS.map(([h, t]) => <a key={h} href={h} {...out(h)} onClick={() => setOpen(false)}>{t}</a>)}</div>}
          </div>
        </nav>
      </div>
    </header>
  );
}
