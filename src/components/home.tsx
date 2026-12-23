import { useEffect, useMemo, useState } from "react";
import { Hero } from "@/components/hero";
import { FakeLink } from "@/components/fake-link";
import { Mark } from "@/components/logo";
import { Magnetic, Tilt } from "@/components/parts/motion";
import { useOpen } from "@/components/site-chrome";
import { AWARDS, AWARD_ARCHIVE_COUNT, BEERS, FACTS, HOURS, MENU, type Beer } from "@/lib/facts";
import { useContact } from "@/lib/use-contact";

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".rv");
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { els.forEach((e) => e.classList.add("in")); return; }
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
}

/* ── Medal ribbon: awards run past like a tap-room chalk rail ─────────── */
function Ribbon() {
  const items = AWARDS.filter((a) => a.medal !== "top");
  const row = (
    <span className="flex shrink-0 items-center gap-10 pr-10">
      {items.map((a, i) => (
        <span key={i} className="flex shrink-0 items-center gap-3 whitespace-nowrap text-[16px]">
          <Mark mono="#17110C" className="h-5 w-auto" />
          <strong className="font-display text-[19px] font-bold">{a.beer}</strong>
          <span>{a.award}</span>
        </span>
      ))}
    </span>
  );
  return (
    <section className="overflow-hidden bg-copper py-4 text-stout" aria-label="Awards">
      <div className="ribbon flex w-max">{row}{row}</div>
    </section>
  );
}

/* ── Build your flight: filter by what you like ──────────────────────── */
const TASTES: { key: string; label: string; test: (b: Beer) => boolean }[] = [
  { key: "all", label: "Everything", test: () => true },
  { key: "crisp", label: "Crisp & clean", test: (b) => /Lager|Wheat/.test(b.style) },
  { key: "hops", label: "Hoppy", test: (b) => /IPA/.test(b.style) },
  { key: "bold", label: "Big & dark", test: (b) => b.family === "dark" || b.abv >= 10 },
  { key: "tart", label: "Tart, fruity, spicy", test: (b) => /Sour|Chili/.test(b.style) },
  { key: "zero", label: "Zero alcohol", test: (b) => b.abv === 0 },
];

function GlassIcon({ b }: { b: Beer }) {
  return (
    <svg viewBox="-50 -190 100 200" className="h-[110px] w-[56px] shrink-0" aria-hidden="true">
      <defs><clipPath id={`g-${b.name.replace(/\W/g, "")}`}><path d="M-30 0 C-31 -40 -44 -110 -42 -170 L42 -170 C44 -110 31 -40 30 0 Z" /></clipPath></defs>
      <g clipPath={`url(#g-${b.name.replace(/\W/g, "")})`}>
        <rect x="-50" y={b.family === "clear" ? -150 : -126} width="100" height="160" fill={b.color} />
        {b.family !== "clear" && <rect x="-50" y="-144" width="100" height="20" fill={b.family === "dark" ? "#D9B98E" : "#FBF4E2"} />}
      </g>
      <path d="M-30 0 C-31 -40 -44 -110 -42 -170 L42 -170 C44 -110 31 -40 30 0 Z" fill="none" stroke="#17110C" strokeOpacity=".55" strokeWidth="2.5" />
    </svg>
  );
}

function BuildFlight() {
  const [t, setT] = useState("all");
  const list = useMemo(() => BEERS.filter(TASTES.find((x) => x.key === t)!.test), [t]);
  return (
    <section id="flight" className="foam-pattern relative scroll-mt-24 bg-foam py-20 text-stout md:py-28">
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-end">
          <div>
            <p className="label text-copper-d">{FACTS.taps} rotating taps</p>
            <h2 className="mt-3 text-[48px] md:text-[72px]">Build your <em className="text-copper-d">flight.</em></h2>
          </div>
          <p className="max-w-[48ch] text-[17px] text-roast">From the clean, crisp lagers that light-beer drinkers love to the hop-heavy beers the fanatics come for. Tell us what you like and we'll pour you a few of these.</p>
        </div>
        <div className="mt-10 flex flex-wrap gap-2" role="radiogroup" aria-label="What do you like?">
          {TASTES.map((x) => (
            <button key={x.key} role="radio" aria-checked={t === x.key} onClick={() => setT(x.key)} className={`min-h-[44px] rounded-full border-[1.5px] px-5 text-[16px] font-semibold transition-colors ${t === x.key ? "border-stout bg-stout text-foam" : "border-stout/30 hover:border-stout"}`}>{x.label}</button>
          ))}
        </div>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((b) => (
            <li key={b.name} className="fl-in min-w-0">
              <Tilt max={7} className="h-full">
                <article className="flex h-full gap-4 border border-stout/15 bg-[#FBF6EC] p-5 shadow-[0_18px_30px_-24px_rgba(23,17,12,.6)]">
                  <GlassIcon b={b} />
                  <div className="min-w-0">
                    <h3 className="text-[26px] leading-tight [overflow-wrap:anywhere]">{b.name}</h3>
                    <p className="mt-1 text-[15px] font-semibold text-copper-d">{b.style} · <span className="tnum">{b.abv}%</span> ABV</p>
                    <p className="mt-2 text-[15px] leading-[1.55] text-roast">{b.note}</p>
                    {b.award && <p className="mt-2 text-[14px] font-bold uppercase tracking-[0.08em] text-stout">★ {b.award}</p>}
                  </div>
                </article>
              </Tilt>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Magnetic><FakeLink href="/beers" className="btn btn-stout">See the full tap list</FakeLink></Magnetic>
          <p className="text-[16px] text-roast">Taps rotate. Call <a href={FACTS.phoneHref} className="ulink">{FACTS.phone}</a> to ask what's pouring today.</p>
        </div>
      </div>
    </section>
  );
}

/* ── The brewery: vision, tanks, brewmaster ──────────────────────────── */
function Brewery() {
  return (
    <section className="relative overflow-hidden bg-stout py-20 md:py-28">
      <Mark mono="#241B13" className="giant-mark pointer-events-none absolute -left-[8%] top-[6%] h-[110%] w-auto" />
      <div className="wrap relative">
        <p className="label text-copper">The brewery</p>
        <blockquote className="mt-4 max-w-[26ch] font-display text-[34px] leading-[1.15] md:text-[50px]">
          “We want to create beers for those who appreciate the clean, crisp flavor of domestic light lagers <em className="text-copper">and hop-head craft fanatics alike.”</em>
        </blockquote>
        <div className="mt-14 grid gap-10 lg:grid-cols-[1.1fr_1fr]">
          <figure className="rv relative">
            <img src="/images/taproom-illustrative.webp" alt="A busy brewery taproom with a long wooden bar (illustrative photo)" className="aspect-[16/10] w-full object-cover" loading="lazy" draggable={false} />
            <figcaption className="mt-2 text-[14px] text-malt">Illustrative photo.</figcaption>
          </figure>
          <div className="grid gap-6 self-center">
            {[
              ["01", "South Dakota's first horizontal lagering tanks", "Clean, award-winning lagers like Copper Midge, Aggressive Goat and Venner Beer."],
              ["02", "Three-stage reverse osmosis", "Water filtration that, together with the lagering tanks, lets us brew clean, award-winning lagers."],
              ["03", `Brewmaster ${FACTS.brewmaster.name}`, "A Pierre native who brewed at the Altitude Chophouse in Laramie, Wyoming, and led the brewhouse at Lander Brewing Company."],
            ].map(([n, h, p]) => (
              <div key={n} className="rv grid grid-cols-[auto_1fr] gap-5 border-t border-foam/15 pt-5">
                <span className="font-display text-[34px] leading-none text-copper">{n}</span>
                <span>
                  <span className="block font-display text-[24px] leading-tight">{h}</span>
                  <span className="mt-1.5 block text-[16px] text-malt">{p}</span>
                </span>
              </div>
            ))}
            <FakeLink href="/about" className="btn btn-ghost justify-self-start">Our story</FakeLink>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── SBC Kitchen as a chalk menu board ───────────────────────────────── */
function Kitchen() {
  return (
    <section className="relative bg-stout3 py-20 md:py-28">
      <div className="wrap">
        <div className="chalkboard relative border-[10px] border-[#5A3E26] p-6 shadow-[inset_0_0_80px_rgba(0,0,0,.5)] md:p-12">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="label text-copper">SBC Kitchen · now open</p>
              <h2 className="mt-3 text-[46px] md:text-[68px]">Something <em className="text-copper">to share.</em></h2>
            </div>
            <p className="max-w-[40ch] text-[16px] text-malt">{FACTS.kitchen.line}. A flavorful pub menu built for sharing with friends and family. All available to-go.</p>
          </div>
          <ul className="mt-10 grid gap-x-14 gap-y-7 md:grid-cols-2">
            {MENU.map((m) => (
              <li key={m.name} className="rv">
                <div className="flex items-baseline gap-3">
                  <Mark className="h-5 w-auto shrink-0 translate-y-[2px]" />
                  <span className="font-display text-[24px] leading-tight">{m.name}</span>
                  <span className="mb-[6px] flex-1 border-b-2 border-dotted border-foam/30" aria-hidden="true" />
                  <span className="tnum font-display text-[22px] text-copper">{m.price}</span>
                </div>
                <p className="mt-1 pl-8 text-[16px] text-malt">{m.note}</p>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap gap-3">
            <FakeLink href="/menu" className="btn btn-copper">Full menu</FakeLink>
            <a href={FACTS.phoneHref} className="btn btn-ghost">Order to-go: {FACTS.phone}</a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Visit + form, on foam ───────────────────────────────────────────── */
function Visit() {
  const st = useOpen();
  const { state, send } = useContact();
  return (
    <section id="visit" className="relative scroll-mt-24 bg-foam py-20 text-stout md:py-28">
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_1fr]">
        <div>
          <p className="label text-copper-d">Plan a visit</p>
          <h2 className="mt-3 text-[48px] md:text-[72px]">Downtown <em className="text-copper-d">Spearfish.</em></h2>
          <p className="mt-5 flex items-center gap-3 text-[18px] font-semibold" aria-live="polite">
            <span className={`h-3 w-3 rounded-full ${st?.open ? "bg-[#3E8E4F]" : "bg-roast/50"}`} />
            {st?.label ?? "Open daily from 11am"}
          </p>
          <div className="mt-8 grid gap-6 text-[17px] sm:grid-cols-2">
            <div><p className="label text-copper-d">Address</p><a href={FACTS.mapUrl} target="_blank" rel="noopener" className="ulink mt-2 inline-block">{FACTS.street}<br />{FACTS.city}</a></div>
            <div><p className="label text-copper-d">Hours</p>{HOURS.map((h) => <p key={h.days} className="tnum mt-2">{h.days}<br /><strong>{h.open} – {h.close}</strong></p>)}</div>
            <div><p className="label text-copper-d">Call</p><a href={FACTS.phoneHref} className="ulink mt-2 inline-block">{FACTS.phone}</a></div>
            <div><p className="label text-copper-d">Award archive</p><p className="mt-2"><span className="tnum font-display text-[30px] leading-none">{AWARD_ARCHIVE_COUNT}</span> medals and honours, including Brewery of the Year Top Ten at the 2020 US Beer Open.</p></div>
          </div>
        </div>
        <form className="grid gap-4 self-start bg-[#FBF6EC] p-6 shadow-[0_30px_60px_-40px_rgba(23,17,12,.7)] md:p-8" onSubmit={(e) => { e.preventDefault(); send(Object.fromEntries(new FormData(e.currentTarget))); }}>
          <p className="font-display text-[30px] leading-tight">Write to the taproom</p>
          <p className="text-[16px] text-roast">Groups, events or a beer you're after. We'll get back to you.</p>
          {[["name", "Name", "text", true], ["email", "Email", "email", true], ["phone", "Phone (optional)", "tel", false]].map(([n, l, t, r]) => (
            <label key={n as string} className="grid gap-1.5 text-[15px] font-semibold text-roast">
              {l}
              <input name={n as string} type={t as string} required={r as boolean} className="h-12 rounded-[10px] border border-stout/25 bg-white px-4 text-[17px] font-normal text-stout outline-none focus:border-copper-d" />
            </label>
          ))}
          <label className="grid gap-1.5 text-[15px] font-semibold text-roast">
            Message
            <textarea name="message" required rows={4} className="rounded-[10px] border border-stout/25 bg-white px-4 py-3 text-[17px] font-normal text-stout outline-none focus:border-copper-d" />
          </label>
          <input type="text" name="company_website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
          <button className="btn btn-stout mt-2 justify-self-start" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Send"}</button>
          <p aria-live="polite" className="text-[16px]">
            {state === "done" && <span className="font-semibold text-[#2F6E3D]">Thanks, your message is in.</span>}
            {state === "error" && <span className="font-semibold text-[#9B2C1F]">That didn't send. Please call {FACTS.phone}.</span>}
          </p>
        </form>
      </div>
    </section>
  );
}

export function Home() {
  useReveal();
  return (
    <>
      <Hero />
      <Ribbon />
      <BuildFlight />
      <Brewery />
      <Kitchen />
      <Visit />
    </>
  );
}
