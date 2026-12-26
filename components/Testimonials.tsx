"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Words } from "@/components/Motion";

type Item = { id: string; name: string; grade?: string; what: string; quote: string; rtl?: boolean; means?: string; w: number; h: number };
/** Real messages from students. First names only. `grade` is set only where the student wrote it or the result slip shows it clearly. */
const ITEMS: Item[] = [
  { id: "marwan", name: "Marwan", grade: "A*", what: "A Level, November 2024", quote: "ALHAMDULLILAH HABSBSHSHYSYDJDNDJXJJD", w: 632, h: 436 },
  { id: "nancy", name: "Nancy", grade: "A", what: "AS Level, June 2026", quote: "الحمد لله انا جيبت A بجد شكرا علي مجهودك معايا", rtl: true, means: "Thank God, I got an A. Really, thank you for all your effort with me.", w: 544, h: 556 },
  { id: "ruba", name: "Ruba", grade: "A*", what: "IGCSE, June 2025", quote: "Thank you, without the push you gave to me to do better i dont know where i would’ve been now", w: 522, h: 832 },
  { id: "rivan", name: "Rivan", what: "IGCSE, June 2025", quote: "Wallahi ur the one I should thank. Thank u a lot for literally everything", w: 516, h: 856 },
  { id: "mohamed", name: "Mohamed", what: "AS Level", quote: "yaam mn8erak kan zamaly tayeh f p2 bardo yaany teslamly walahy", means: "Man, without you I’d still be lost in Paper 2. Honestly, thank you.", w: 738, h: 516 },
  { id: "fatima", name: "Fatima", what: "IGCSE, June 2025", quote: "Thank u so much for helping me", w: 562, h: 332 },
  { id: "rimas", name: "Rimas", grade: "A", what: "IGCSE, June 2025", quote: "A elhamdullah", means: "An A, thank God.", w: 522, h: 556 },
];

export default function Testimonials() {
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const x0 = useRef<number | null>(null);
  const go = useCallback((d: number) => { setDir(d); setI((v) => (v + d + ITEMS.length) % ITEMS.length); }, []);
  useEffect(() => { ITEMS.forEach((t) => { new Image().src = `/proof/${t.id}.webp`; }); }, []);
  const t = ITEMS[i];
  return (
    <section className="wrap sect" id="results">
      <div className="cen board-h"><p className="kicker">testimonials</p><Words>Over two years of results.</Words></div>
      <div className="board night" role="group" aria-roledescription="carousel" aria-label="Messages from students" tabIndex={0}
        onKeyDown={(e) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); }}
        onPointerDown={(e) => { x0.current = e.clientX; }} onPointerUp={(e) => { if (x0.current !== null && Math.abs(e.clientX - x0.current) > 45) go(e.clientX < x0.current ? 1 : -1); x0.current = null; }}>
        <i className="hole a" /><i className="hole b" /><i className="hole c" /><i className="hole d" />
        <div className="bar top-bar"><span>{t.name}</span><span>{t.what}</span></div>
        <div className="shot" key={t.id + "s"} style={{ "--dir": dir } as React.CSSProperties}><img src={`/proof/${t.id}.webp`} width={t.w} height={t.h} alt={`WhatsApp message from ${t.name}`} draggable={false} /></div>
        <figure className={`say${t.grade ? "" : " nograde"}`} key={t.id} aria-live="polite">
          {t.grade && <div className="grade"><span>{t.grade}</span></div>}
          <blockquote dir={t.rtl ? "rtl" : undefined} lang={t.rtl ? "ar" : undefined}>{t.quote}</blockquote>
          {t.means && <p className="means">{t.means}</p>}
        </figure>
        <div className="bar bot-bar">
          <span className="ticks">{ITEMS.map((v, k) => <button key={v.id} type="button" aria-label={`Show ${v.name}`} aria-current={k === i} onClick={() => { setDir(k > i ? 1 : -1); setI(k); }} />)}</span>
          <span className="arrows">
            <button type="button" aria-label="Previous" onClick={() => go(-1)}><svg viewBox="0 0 60 26" aria-hidden="true"><path d="M57 14C40 11 22 13 4 13M4 13c6-1 11-5 15-10M4 13c5 1 11 5 14 10" /></svg></button>
            <button type="button" aria-label="Next" onClick={() => go(1)}><svg viewBox="0 0 60 26" aria-hidden="true"><path d="M3 14c17-3 35-1 53-1M56 13c-6-1-11-5-15-10M56 13c-5 1-11 5-14 10" /></svg></button>
          </span>
        </div>
      </div>
    </section>
  );
}
