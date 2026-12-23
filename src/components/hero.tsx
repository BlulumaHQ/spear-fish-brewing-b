import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Flight, FLIGHT } from "@/components/flight";
import { FakeLink } from "@/components/fake-link";
import { Magnetic } from "@/components/parts/motion";
import { FACTS } from "@/lib/facts";

// Hero 工廠 v2 — L04 (split panel: words left on stout, picture panel right) · B custom "the flight
// paddle" (five real Spearfish beers in taster glasses; they lean toward the cursor, the beer stays
// level, click a glass to taste it; chevrons burned into the handle) · R11.09.12 (pour up, thin
// blinds, frame open) · T01.04.10 (letters rise, un-blur, skew slide) · C01 (pour-line progress bars).
const HERO_H =
  "lg:h-[max(520px,min(80svh,750px,calc(100svh-196px)))]";

type Reveal = "none" | "rise" | "blinds" | "frame";
type Fx = "chars" | "blur" | "skew";
type Slide = { key: string; img?: string; alt?: string; pos?: string; reveal: Reveal; fx: Fx; eyebrow: string; title: string; accent: string; body: string; ctas: ReactNode };

const SLIDES: Slide[] = [
  {
    key: "flight", reveal: "none", fx: "chars",
    eyebrow: "Spearfish Brewing Company · Spearfish, SD",
    title: "Black Hills", accent: "craft beer",
    body: "A modern brewery and taproom in downtown Spearfish, South Dakota. Sixteen rotating taps, award-winning lagers and ales, and the SBC Kitchen.",
    ctas: (
      <>
        <Magnetic><a href="#flight" className="btn btn-copper">Build your flight</a></Magnetic>
        <Magnetic><a href="#visit" className="btn btn-ghost">Hours & directions</a></Magnetic>
      </>
    ),
  },
  {
    key: "bar", img: "/images/spearfish-pint-on-the-bar.webp", alt: "A Spearfish Brewing pint on the taproom bar", pos: "70% 50%", reveal: "rise", fx: "blur",
    eyebrow: "The taproom · 741 N Main St",
    title: "Your seat is", accent: "at the bar",
    body: "Indoor and outdoor seating in downtown Spearfish. Open from 11am every day, until 10pm Sunday to Thursday and 11pm on Fridays and Saturdays.",
    ctas: (
      <>
        <a href={FACTS.mapUrl} target="_blank" rel="noopener" className="btn btn-copper">Get directions</a>
        <a href={FACTS.phoneHref} className="btn btn-ghost">{FACTS.phone}</a>
      </>
    ),
  },
  {
    key: "bones", img: "/images/big-bird-bones-barrel-aged-stout.webp", alt: "Two bottles of Big Bird Bones barrel-aged imperial stout", pos: "50% 40%", reveal: "blinds", fx: "skew",
    eyebrow: "Barrel-Aged Series · Batch #1",
    title: "Big Bird Bones,", accent: "to go",
    body: "Imperial stout aged six months in malted whiskey barrels, then blended. Smooth, lightly carbonated and bold. 16.5% ABV, 500ml bottle $16.",
    ctas: (
      <>
        <a href={FACTS.shopUrl} target="_blank" rel="noopener" className="btn btn-copper">Visit the shop</a>
        <FakeLink href="/beers" className="btn btn-ghost">All our beers</FakeLink>
      </>
    ),
  },
  {
    key: "thiol", img: "/images/thiol-by-combat-hazy-ipa.webp", alt: "A pint of Thiol By Combat hazy IPA", pos: "50% 45%", reveal: "frame", fx: "chars",
    eyebrow: "Hazy IPA · 6% ABV",
    title: "Thiol By", accent: "Combat.",
    body: "Thiolized yeast brings tropical fruit flavours and aromas. Silver at the 2024 International Beer Awards.",
    ctas: (
      <>
        <a href="#flight" className="btn btn-copper">What's pouring</a>
        <FakeLink href="/beers" className="btn btn-ghost">Tap list</FakeLink>
      </>
    ),
  },
];

const ease = (t: number) => 1 - (1 - t) ** 3;

function runReveal(el: HTMLElement, kind: Reveal, done: () => void) {
  if (kind === "none") { el.style.clipPath = ""; done(); return; }
  const start = performance.now(), dur = 1000;
  const W = el.clientWidth, H = el.clientHeight;
  const tick = (now: number) => {
    const t = ease(Math.min(1, (now - start) / dur));
    if (kind === "rise") {
      // the picture pours in from the bottom with a wavy beer line
      const y = H * (1 - t);
      let d = `M0 ${H} L0 ${y}`;
      for (let x = 0; x <= W; x += W / 12) d += ` L${x} ${y + Math.sin(x / 40 + t * 9) * 10 * (1 - t)}`;
      d += ` L${W} ${H} Z`;
      el.style.clipPath = `path("${d}")`;
    } else if (kind === "blinds") {
      const N = 14, d: string[] = [];
      for (let i = 0; i < N; i++) { const y0 = (i / N) * H, h = (H / N) * Math.min(1, Math.max(0, t * 1.4 - i * 0.025)); d.push(`M0 ${y0} H${W} V${y0 + h + 0.5} H0 Z`); }
      el.style.clipPath = `path("${d.join(" ")}")`;
    } else {
      el.style.clipPath = `inset(${(1 - t) * 42}% ${(1 - t) * 30}% round ${(1 - t) * 24}px)`;
    }
    if (t < 1) requestAnimationFrame(tick);
    else { el.style.clipPath = ""; done(); }
  };
  requestAnimationFrame(tick);
}

function runText(root: HTMLElement, fx: Fx, wait = 0) {
  const chars = root.querySelectorAll<HTMLElement>("[data-c]");
  const words = root.querySelectorAll<HTMLElement>("[data-w]");
  const rest = root.querySelectorAll<HTMLElement>("[data-in]");
  const o = (d: number, dur = 800): KeyframeAnimationOptions => ({ duration: dur, delay: wait + d, easing: "cubic-bezier(.2,.8,.2,1)", fill: "both" });
  if (fx === "chars") chars.forEach((c, i) => c.animate([{ opacity: 0, transform: "translateY(70%)" }, { opacity: 1, transform: "none" }], o(40 + i * 26, 650)));
  else if (fx === "blur") words.forEach((w, i) => w.animate([{ opacity: 0, filter: "blur(12px)" }, { opacity: 1, filter: "blur(0)" }], o(60 + i * 110, 800)));
  else words.forEach((w, i) => w.animate([{ opacity: 0, transform: "translateX(-40px) skewX(-18deg)" }, { opacity: 1, transform: "none" }], o(60 + i * 90, 700)));
  rest.forEach((r, i) => r.animate([{ opacity: 0, transform: "translateY(12px)" }, { opacity: 1, transform: "none" }], { duration: 600, delay: wait + 320 + i * 90, easing: "ease-out", fill: "both" }));
}

function Split({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((w, i) => (
        <span key={i}>
          <span data-w className="inline-block whitespace-nowrap">{Array.from(w).map((c, j) => <span key={j} data-c className="inline-block">{c}</span>)}</span>
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </>
  );
}

export function Hero() {
  const [cur, setCur] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [reduce, setReduce] = useState(false);
  const [hold, setHold] = useState(false);
  const [prog, setProg] = useState(0);
  const [glass, setGlass] = useState(1);
  const [touched, setTouched] = useState(false);
  const refs = useRef<(HTMLDivElement | null)[]>([]);
  const media = useRef<(HTMLDivElement | null)[]>([]);
  const busy = useRef(false);
  const progRef = useRef(0);

  useEffect(() => { setReduce(matchMedia("(prefers-reduced-motion: reduce)").matches); }, []);

  // with nobody choosing, the paddle reads one glass after another
  useEffect(() => {
    if (reduce || touched || cur !== 0) return;
    const id = setInterval(() => setGlass((g) => (g + 1) % FLIGHT.length), 2600);
    return () => clearInterval(id);
  }, [reduce, touched, cur]);

  const go = useCallback((n: number) => {
    if (busy.current) return;
    const next = (n + SLIDES.length) % SLIDES.length;
    setCur((c) => { if (c === next) return c; setPrev(c); return next; });
  }, []);

  useEffect(() => {
    const el = refs.current[cur];
    const m = media.current[cur];
    if (!el) return;
    if (reduce) { setPrev(null); return; }
    busy.current = true;
    const s = SLIDES[cur]!;
    if (m && prev !== null) runReveal(m, s.reveal, () => { busy.current = false; setPrev(null); });
    else { busy.current = false; setPrev(null); }
    const wait = prev === null && document.documentElement.classList.contains("ld") ? 2000 : 0;
    runText(el, s.fx, wait);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cur, reduce]);

  useEffect(() => {
    if (reduce) return;
    const D = cur === 0 ? 13000 : 7000;
    let last = performance.now();
    let raf = 0;
    progRef.current = 0;
    const tick = (now: number) => {
      const dt = now - last; last = now;
      if (!document.hidden && !hold) progRef.current = Math.min(1, progRef.current + dt / D);
      setProg(progRef.current);
      if (progRef.current >= 1) { go(cur + 1); return; }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [cur, reduce, hold, go]);

  const b = FLIGHT[glass]!;

  return (
    <section className="relative bg-stout" aria-roledescription="carousel" aria-label="Spearfish Brewing highlights" onPointerEnter={() => setHold(true)} onPointerLeave={() => setHold(false)}>
      <div className={`relative grid lg:grid-cols-[46%_54%] ${HERO_H}`}>
        {/* words panel */}
        <div className="relative order-2 flex flex-col justify-center overflow-hidden px-5 pb-8 pt-7 md:px-10 lg:order-1 lg:py-10 lg:pl-[max(40px,calc((100vw-1320px)/2+40px))] lg:pr-12">
          <div className="grid">
            {SLIDES.map((s, i) => (
              <div key={s.key} ref={(el) => { refs.current[i] = el; }} className={`hsw ${i === cur ? "on" : i === prev ? "out" : ""}`} aria-hidden={i !== cur} role="group" aria-roledescription="slide" aria-label={`${i + 1} / ${SLIDES.length}`}>
                <div className="hs-text">
                  <p data-in className="label text-copper">{s.eyebrow}</p>
                  {i === 0
                    ? <h1 className="hero-title mt-3"><Split text={s.title} /> <em className="text-copper"><Split text={s.accent} /></em></h1>
                    : <h2 className="hero-title mt-3"><Split text={s.title} /> <em className="text-copper"><Split text={s.accent} /></em></h2>}
                  <p data-in className="mt-4 max-w-[46ch] text-[16px] leading-[1.6] text-malt md:text-[17px]">{s.body}</p>
                  <div data-in className="mt-6 flex flex-wrap gap-3">{s.ctas}</div>
                </div>
              </div>
            ))}
          </div>
          {/* C01: pour-line progress bars */}
          <div className="mt-6 flex gap-2" role="tablist" aria-label="Choose slide">
            {SLIDES.map((s, i) => (
              <button key={s.key} role="tab" aria-selected={i === cur} aria-label={`Slide ${i + 1}`} className="group flex h-11 flex-1 items-center" onClick={() => go(i)}>
                <span className="relative block h-[3px] w-full overflow-hidden rounded-full bg-foam/20">
                  <span className="absolute inset-y-0 left-0 bg-copper" style={{ width: i < cur ? "100%" : i === cur ? `${(reduce ? 1 : prog) * 100}%` : "0%" }} />
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* picture panel */}
        <div className="relative order-1 h-[300px] overflow-hidden bg-stout2 sm:h-[380px] lg:order-2 lg:h-auto">
          {SLIDES.map((s, i) => (
            <div key={s.key} ref={(el) => { media.current[i] = el; }} className={`hs ${i === cur ? "on" : i === prev ? "out-keep" : ""}`} aria-hidden={i !== cur}>
              {i === 0 ? (
                <div className="bubbles-bg absolute inset-0 flex items-end justify-center">
                  <div className="relative h-full w-full max-w-[720px] px-2 pb-4 pt-2 lg:px-6 lg:pb-4 lg:pt-36">
                    <Flight picked={glass} onPick={(g) => { setGlass(g); setTouched(true); }} paused={cur !== 0} />
                  </div>
                  {/* tasting card */}
                  <div aria-live="polite" className="absolute left-3 top-3 max-w-[260px] border border-foam/15 bg-stout/85 p-3 backdrop-blur-sm md:left-6 md:top-6 md:max-w-[300px] md:p-4">
                    <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-copper md:text-[13px]">Glass {glass + 1} of {FLIGHT.length} · tap a glass</p>
                    <p className="mt-1 font-display text-[22px] leading-tight md:text-[26px]">{b.name}</p>
                    <p className="text-[14px] text-malt md:text-[15px]">{b.style} · {b.abv}% ABV</p>
                    <p className="mt-1.5 hidden text-[14px] leading-snug text-malt md:block">{b.note}</p>
                    {b.award && <p className="mt-1.5 hidden text-[14px] font-semibold text-tan md:block">{b.award}</p>}
                  </div>
                </div>
              ) : (
                <img src={s.img} alt={s.alt} className={`absolute inset-0 h-full w-full object-cover ${i === cur && !reduce ? "hs-push" : ""}`} style={{ objectPosition: s.pos }} draggable={false} />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
