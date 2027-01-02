"use client";

import { type CSSProperties } from "react";
import { useCourseRegisterModal } from "@/components/CourseRegisterModal";
import Doodle from "@/components/Doodle";
import Eye from "@/components/Eye";
import Header from "@/components/Header";
import { InkBox, Page, SheetBg, Stack, Words } from "@/components/Motion";
import { useRegisterModal } from "@/components/RegisterModal";
import Testimonials from "@/components/Testimonials";

const AS = [["cell", "Cell structure"], ["molecule", "Biological molecules"], ["enzyme", "Enzymes"], ["membrane", "Cell membranes and transport"], ["chromo", "The mitotic cell cycle"], ["helix", "Nucleic acids"], ["leaf", "Transport in plants"], ["heart", "Transport in mammals"], ["lungs", "Gas exchange"], ["phage", "Infectious diseases"], ["antibody", "Immunity"]] as const;
const A2 = [["mito", "Energy and respiration"], ["chloro", "Photosynthesis"], ["kidney", "Homeostasis"], ["neuron", "Coordination"], ["punnett", "Inheritance"], ["tree", "Selection and evolution"]] as const;
const WON = [["A*", "A Level", "November 2024"], ["A*", "IGCSE", "June 2025"], ["A", "AS Level", "June 2026"]] as const;
const WA = "https://wa.me/201550881126";
const SOC = [
  ["Instagram", "https://www.instagram.com/mostafakhalifaaa", <path key="i" fill="none" stroke="currentColor" strokeWidth="2" d="M7.5 3h9A4.5 4.5 0 0 1 21 7.5v9a4.5 4.5 0 0 1-4.5 4.5h-9A4.5 4.5 0 0 1 3 16.5v-9A4.5 4.5 0 0 1 7.5 3zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM17.2 6.7v.1" strokeLinecap="round" />],
  ["YouTube", "https://www.youtube.com/@MostafaKhalifaa", <path key="y" fill="currentColor" d="M22 8.2a3 3 0 0 0-2.1-2.3C18 5.4 12 5.4 12 5.4s-6 0-7.9.5A3 3 0 0 0 2 8.2C1.6 10 1.6 12 1.6 12s0 2 .4 3.8A3 3 0 0 0 4.1 18c1.9.6 7.9.6 7.9.6s6 0 7.9-.6a3 3 0 0 0 2.1-2.2c.4-1.8.4-3.8.4-3.8s0-2-.4-3.8zM10 15.2V8.8l5.3 3.2z" />],
  ["WhatsApp", WA, <path key="w" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" d="M3.5 20.5l1.3-4.5A8.7 8.7 0 1 1 8.2 19.3zM9 8.2c-.6 2.8 3.3 7 6.3 6.7l.9-1.7-2-1.2-1 .9c-1-.4-1.9-1.3-2.3-2.3l.9-1-1.1-2z" />],
  ["Email", "mailto:mostafakhalifaa1212@gmail.com", <path key="e" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" d="M3 5.5h18v13H3zM3 6l9 7 9-7" />],
] as const;
const Socials = () => <div className="socs">{SOC.map(([n, h, icon]) => <a key={n} className="soc" href={h} target={h.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true">{icon}</svg>{n}</a>)}</div>;
const v = (o: Record<string, string>) => o as CSSProperties;

function Chapters({ list, from, onFree }: { list: readonly (readonly [string, string])[]; from: number; onFree: () => void }) {
  return (
    <ol className="chs">
      {list.map(([art, t], i) => (
        <li key={t}>
          <Doodle name={art} size={90} delay={(i % 4) * 90} weight={3.7} />
          <span className="no">{String(from + i).padStart(2, "0")}</span>
          <h3>{t}</h3>
          {i === 0 && <button type="button" className="free" onClick={onFree}>free, get it</button>}
        </li>
      ))}
    </ol>
  );
}

const GET = ["live classes", "printed 9700 notes", "past papers and mocks", "revision videos"];
const Tick = ({ i }: { i: number }) => <svg className="tk" viewBox="0 0 40 34" aria-hidden="true" style={v({ "--i": String(i) })}><path pathLength={1} d="M4 19c4 3 7 7 9 12C18 19 26 9 37 3" /></svg>;

/** The offer, written as an exam question that has already been answered and marked. */
function ExamPaper() {
  return (
    <div className="exam" data-in>
      <span className="tapeb" aria-hidden="true" />
      <div className="ex-h"><b>Biology</b><span>AS and A2</span><span>June 2027</span></div>
      <div className="ex-q"><b>1</b><p>State what you get.</p><span aria-hidden="true">[4]</span></div>
      <ul>{GET.map((t, i) => <li key={t} style={v({ "--i": String(i) })}><span>{t}</span><Tick i={i} /></li>)}</ul>
      <div className="ex-q"><b>2</b><p>Suggest when to start.</p><span aria-hidden="true">[1]</span></div>
      <ul><li style={v({ "--i": "4" })}><span>today</span><Tick i={4} /></li></ul>
      <p className="mark" aria-hidden="true"><span>5/5</span></p>
    </div>
  );
}

export default function LandingPage() {
  const { openRegister } = useRegisterModal();
  const { openCourseRegister } = useCourseRegisterModal();
  return (
    <>
      <Header />
      <main>
        <section className="hero sheet" id="hero">
          <SheetBg />
          <div className="hero-t">
            <span className="dash" aria-hidden="true" />
            <div className="offer">
              <p className="tagbox ibx" data-in><InkBox />Cambridge AS and A2 Biology classes</p>
              <Words as="h1" d={120}>Unlock your <span className="circ">A*</span> <br />in AL Biology.</Words>
              <p className="what rise" data-in style={v({ "--d": "460ms" })}>Live classes with Mostafa Khalifa, online or in our own classroom.</p>
              <div className="ctas rise" data-in style={v({ "--d": "580ms" })}>
                <button type="button" className="big" onClick={openCourseRegister}>Register for June 2027</button>
                <button type="button" className="linkish" onClick={() => openRegister("a2")}>or get a free chapter</button>
              </div>
              <p className="hand rise" data-in style={v({ "--d": "700ms" })}>Biology AL is hard yea? Well, not anymore.</p>
            </div>
            <ExamPaper />
          </div>
          <div className="won">
            {WON.map(([g, l, s], i) => (
              <div key={s} className="ibx" data-in style={v({ "--d": `${i * 220}ms` })}><InkBox /><p className="g"><span>{g}</span></p><p className="l">{l}<small>{s}</small></p></div>
            ))}
          </div>
        </section>

        <Testimonials />

        <section className="ticker rip" aria-label="What we cover">
          <div className="tick">{[0, 1].map((k) => <span key={k} aria-hidden={k === 1}>{[...AS, ...A2].map(([, t]) => [<b key={t}>{t}</b>, <i key={t + "i"} />])}</span>)}</div>
        </section>

        <section className="wrap sect split" id="free-notes">
          <div>
            <p className="kicker">the notes</p>
            <Words>Written for 9700. Printed. Bound.</Words>
            <div className="ctas"><button type="button" className="big" onClick={() => openRegister("both")}>Get a free chapter</button></div>
          </div>
          <figure className="pic drop" data-in style={v({ "--from": "15deg", "--r": "2.6deg" })}><img src="/photos/notes.webp" width={834} height={1110} alt="A pile of spiral-bound AS Biology notes" loading="lazy" /></figure>
        </section>

        <Stack>
          <Page label="chapters 1 to 11" n="AS"><Words>AS Biology</Words><Chapters list={AS} from={1} onFree={() => openRegister("as")} /></Page>
          <Page label="chapters 12 to 17" n="A2"><Words>A2 Biology</Words><Chapters list={A2} from={12} onFree={() => openRegister("a2")} /></Page>
        </Stack>

        <section className="wrap sect" id="classroom">
          <div className="cen"><p className="kicker">where</p><Words>Our own classroom. Or your own desk.</Words></div>
          <div className="rooms">
            <figure className="pic drop" data-in style={v({ "--from": "-13deg", "--r": "-2.2deg" })}>
              <span className="tapeb">on ground</span>
              <img src="/photos/classroom-live.webp" width={960} height={962} alt="Mostafa Khalifa teaching telomeres and stem cells at the wall screen in our private classroom" loading="lazy" />
              <figcaption>our private classroom</figcaption>
            </figure>
            <figure className="pic drop" data-in style={v({ "--from": "12deg", "--r": "1.8deg", "--d": "160ms" })}>
              <span className="tapeb">online</span>
              <img src="/photos/final-class.webp" width={900} height={1120} alt="A past paper on a tablet with “Final class, thank you so much, A* inshallah” written over it" loading="lazy" />
              <figcaption>last class before the November exam</figcaption>
            </figure>
            <Doodle name="loopL" size={120} className="n-ar" delay={500} />
          </div>
          <div className="ctas mid"><button type="button" className="big" onClick={openCourseRegister}>Save your seat</button></div>
        </section>

        <section className="teach sheet" id="about">
          <SheetBg />
          <figure className="pic drop" data-in style={v({ "--from": "-16deg", "--r": "-3deg" })}><img src="/photos/mostafa.webp" width={1000} height={750} alt="Mostafa Khalifa" loading="lazy" /></figure>
          <div>
            <p className="kicker">your teacher</p>
            <Words>Mostafa Khalifa</Words>
            <p className="hand">Dentistry student at Ain Shams University</p>
            <Socials />
          </div>
        </section>

        <section className="film rip" id="video-section">
          <div className="wrap cen">
            <Words>How I got my own A*.</Words>
            <div className="frame"><iframe src="https://www.youtube-nocookie.com/embed/3lgWLww-jFY" title="How I got an A* in A2 Biology" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen /></div>
          </div>
        </section>

        <section className="wrap sect split zoo">
          <Eye />
          <div>
            <p className="kicker">free, every day</p>
            <Words>Play Zoomology.</Words>
            <p className="sub">Seven biology questions a day. Every answer is a number. The closer you guess, the deeper you zoom.</p>
            <a className="big" href="https://zoomology.vercel.app/" target="_blank" rel="noopener noreferrer">Play today’s game</a>
          </div>
        </section>
      </main>

      <footer className="foot" id="contact">
        <div className="wrap cen">
          <Words>Be the next A*.</Words>
          <div className="ctas mid"><button type="button" className="big" onClick={openCourseRegister}>Register for June 2027</button><a className="linkish" href={WA} target="_blank" rel="noopener noreferrer">or message me on WhatsApp</a></div>
          <Socials />
          <p className="fine"><a href="tel:+201550881126">+20 155 088 1126</a> <a href="mailto:mostafakhalifaa1212@gmail.com">mostafakhalifaa1212@gmail.com</a> <a href="/privacy">Privacy</a> <span>© {new Date().getFullYear()} Mostafa Khalifa</span></p>
        </div>
      </footer>
    </>
  );
}
