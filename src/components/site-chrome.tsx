import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { PREVIEW_MODE } from "@/lib/site";
import { PREVIEW_OWNER } from "@/lib/preview";
import { FACTS, HOURS, NAV, openState } from "@/lib/facts";
import { CHEVRONS, LETTERS, MARK_VIEWBOX, SUBLINE } from "@/lib/logo-paths";
import { FakeLink } from "@/components/fake-link";
import { Logo } from "@/components/logo";

/** Live open/closed line in Spearfish time (after hydration, so server and client agree). */
export function useOpen() {
  const [st, setSt] = useState<ReturnType<typeof openState> | null>(null);
  useEffect(() => {
    const f = () => setSt(openState());
    f();
    const id = setInterval(f, 60_000);
    return () => clearInterval(id);
  }, []);
  return st;
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [small, setSmall] = useState(false);
  useEffect(() => {
    const f = () => setSmall(scrollY > 40);
    f(); addEventListener("scroll", f, { passive: true });
    return () => removeEventListener("scroll", f);
  }, []);
  return (
    <header className={`sticky top-0 z-40 text-foam transition-colors duration-300 ${small ? "bg-stout/95 shadow-[0_1px_0_rgba(244,236,223,.12)] backdrop-blur" : "bg-stout"}`}>
      <div className={`wrap flex items-center justify-between gap-4 transition-[height] duration-300 ${small ? "h-[68px] md:h-[78px]" : "h-[72px] md:h-[96px]"}`}>
        <Link to="/" className="shrink-0 no-underline" aria-label="Spearfish Brewing Company home">
          <Logo />
        </Link>
        <nav className="hidden items-center gap-9 lg:flex" aria-label="Main">
          {NAV.map((m) => (
            <FakeLink key={m.href} href={m.href} className="nav-pour text-[17px] font-medium no-underline">{m.label}</FakeLink>
          ))}
        </nav>
        <div className="flex items-center gap-2 md:gap-3">
          <a href={FACTS.phoneHref} className="tnum hidden text-[16px] font-semibold no-underline hover:text-copper xl:block">{FACTS.phone}</a>
          <a href="#visit" className="btn btn-copper !min-h-[44px] !px-5 !text-[15px] max-md:hidden">Plan a visit</a>
          <button className="grid h-11 w-11 place-items-center lg:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen((v) => !v)}>
            <span className="relative block h-4 w-6" aria-hidden="true">
              <span className={`absolute left-0 top-0 h-[2px] w-6 rounded bg-foam transition-transform duration-300 ${open ? "translate-y-[7px] rotate-45" : ""}`} />
              <span className={`absolute left-0 top-[7px] h-[2px] w-6 rounded bg-copper transition-opacity duration-200 ${open ? "opacity-0" : ""}`} />
              <span className={`absolute left-0 top-[14px] h-[2px] w-6 rounded bg-foam transition-transform duration-300 ${open ? "-translate-y-[7px] -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </div>
      {open && (
        <nav className="wrap pb-6 lg:hidden" aria-label="Mobile">
          {NAV.map((m) => (
            <FakeLink key={m.href} href={m.href} className="block border-b border-foam/15 py-3 font-display text-[30px] leading-tight no-underline">{m.label}</FakeLink>
          ))}
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={FACTS.mapUrl} target="_blank" rel="noopener" className="btn btn-copper">Get directions</a>
            <a href={FACTS.phoneHref} className="btn btn-ghost">{FACTS.phone}</a>
          </div>
        </nav>
      )}
    </header>
  );
}

/** Footer moment: a beer coaster with the client's logo, ringed with the address. It turns with the cursor. */
function Coaster() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const host = el.closest("footer")!;
    let rot = 0, target = 0, tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
    const fine = matchMedia("(pointer: fine)").matches;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
      target = (Math.atan2(dy, dx) * 180) / Math.PI;
      tx = Math.max(-1, Math.min(1, dx / 400)) * 10; ty = Math.max(-1, Math.min(1, dy / 400)) * -10;
    };
    const loop = () => {
      if (!fine) target += 0.15;
      let d = target - rot; d = ((d + 540) % 360) - 180;
      rot += d * 0.05; cx += (tx - cx) * 0.08; cy += (ty - cy) * 0.08;
      el.style.transform = `perspective(900px) rotateX(${cy}deg) rotateY(${cx}deg) rotate(${rot}deg)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    host.addEventListener("pointermove", move);
    return () => { cancelAnimationFrame(raf); host.removeEventListener("pointermove", move); };
  }, []);
  const ring = `BLACK HILLS CRAFT BEER · ${FACTS.street.toUpperCase()} · SPEARFISH, SD · `;
  return (
    <div ref={ref} className="relative aspect-square w-[240px] md:w-[300px]" aria-hidden="true">
      <svg viewBox="0 0 300 300" className="h-full w-full drop-shadow-[0_24px_30px_rgba(0,0,0,.45)]">
        <defs><path id="ring" d="M150 150 m-118 0 a118 118 0 1 1 236 0 a118 118 0 1 1 -236 0" /></defs>
        <circle cx="150" cy="150" r="146" fill="#F4ECDF" />
        <circle cx="150" cy="150" r="138" fill="none" stroke="#94440F" strokeWidth="1.5" strokeDasharray="2 5" />
        <circle cx="150" cy="150" r="100" fill="none" stroke="#94440F" strokeWidth="1.2" />
        <text fontSize="13.5" letterSpacing="2.6" fill="#5C4A3A" fontWeight="600"><textPath href="#ring">{ring}</textPath></text>
        <g transform="translate(150 150) scale(.38) translate(-226 -158)">
          {CHEVRONS.map((d, i) => <path key={i} d={d} fill={["#816C40", "#A78D53", "#B39552", "#C1A260"][i]} fillRule="evenodd" />)}
          {LETTERS.map((d, i) => <path key={i} d={d} fill="#9C7F45" fillRule="evenodd" />)}
          <path d={SUBLINE} fill="#6E5B49" fillRule="evenodd" />
        </g>
      </svg>
    </div>
  );
}

export function SiteFooter() {
  const year = new Date().getFullYear();
  const st = useOpen();
  return (
    <footer className="relative bg-stout2 text-foam">
      {/* foam edge: the section above ends in a head of foam */}
      <svg className="block h-[38px] w-full md:h-[56px]" viewBox="0 0 1440 56" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 0 H1440 V18 C1380 40 1330 22 1270 30 C1210 44 1170 52 1120 34 C1070 20 1010 48 960 40 C900 30 880 12 820 26 C760 42 720 50 660 36 C600 22 560 44 500 46 C440 48 410 24 350 26 C290 28 260 50 200 44 C150 38 110 18 60 30 C30 36 12 30 0 26 Z" fill="#F4ECDF" />
      </svg>
      <div className="stout-pattern wrap relative grid items-center gap-12 pb-14 pt-10 md:pt-16 lg:grid-cols-[1fr_auto_1.15fr]">
        <div>
          <p className="label text-copper">{st ? (st.open ? "We're pouring" : "We're closed right now") : "Open daily"}</p>
          <p className="mt-3 max-w-[13ch] font-display text-[48px] leading-[1] md:text-[66px]">See you <em className="text-copper">at the bar.</em></p>
          <p className="mt-4 text-[16px] text-malt">{st?.label ?? "From 11am, every day"}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={FACTS.mapUrl} target="_blank" rel="noopener" className="btn btn-copper">Get directions</a>
            <a href={FACTS.phoneHref} className="btn btn-ghost">{FACTS.phone}</a>
          </div>
        </div>
        <div className="justify-self-center"><Coaster /></div>
        <div className="grid grid-cols-[1.4fr_1fr] gap-8 text-[16px] leading-[1.8] lg:justify-self-end">
          <div>
            <p className="label mb-3 text-copper">Taproom</p>
            <a href={FACTS.mapUrl} target="_blank" rel="noopener" className="block py-1.5 no-underline hover:text-copper">{FACTS.street}<br />{FACTS.city}</a>
            <a href={`mailto:${FACTS.email}`} className="mt-2 block text-[15px] no-underline [overflow-wrap:anywhere] hover:text-copper">{FACTS.email}</a>
            {HOURS.map((h) => <p key={h.days} className="tnum mt-2 text-malt">{h.days}<br /><span className="whitespace-nowrap text-foam">{h.open} – {h.close}</span></p>)}
          </div>
          <div>
            <p className="label mb-3 text-copper">Explore</p>
            {NAV.map((m) => <FakeLink key={m.href} href={m.href} className="block py-1.5 no-underline hover:text-copper">{m.label}</FakeLink>)}
            <a href={FACTS.shopUrl} target="_blank" rel="noopener" className="block py-1.5 no-underline hover:text-copper">Shop</a>
            <a href={FACTS.facebook} target="_blank" rel="noopener" className="block py-1.5 no-underline hover:text-copper">Facebook</a>
            <a href={FACTS.instagram} target="_blank" rel="noopener" className="block py-1.5 no-underline hover:text-copper">Instagram</a>
          </div>
        </div>
      </div>
      <div className="border-t border-foam/12">
        <div className="wrap flex flex-col gap-1.5 py-5 text-[14px] text-malt md:flex-row md:flex-wrap md:justify-between">
          <span>© {year} {FACTS.name}. All rights reserved.</span>
          <span>Design concept for portfolio purposes only. Not the official website of Spearfish Brewing.</span>
          <span>Concept design by <a href={PREVIEW_OWNER.url} className="no-underline hover:text-copper">{PREVIEW_OWNER.name}</a></span>
          {PREVIEW_MODE && <span className="w-full">Design preview. All images and design © {PREVIEW_OWNER.name} until purchase.</span>}
        </div>
      </div>
    </footer>
  );
}

/** Loader: a taster glass fills with amber, a foam head rises, the chevrons surface in the foam, then the screen drains away. */
export function Loader() {
  return (
    <div className="ld-sheet" aria-hidden="true">
      <svg viewBox="0 0 120 170" className="ld-glass">
        <defs><clipPath id="ldg"><path d="M30 160 C29 120 16 50 18 0 L102 0 C104 50 91 120 90 160 Z" /></clipPath></defs>
        <g clipPath="url(#ldg)">
          <rect className="ld-beer" x="0" y="0" width="120" height="170" fill="#D98F22" />
          <rect className="ld-head" x="0" y="0" width="120" height="26" fill="#F4ECDF" />
        </g>
        <path d="M30 160 C29 120 16 50 18 0 L102 0 C104 50 91 120 90 160 Z" fill="none" stroke="#F4ECDF" strokeWidth="2.5" />
      </svg>
      <svg viewBox={MARK_VIEWBOX} className="ld-mark">{CHEVRONS.map((d, i) => <path key={i} d={d} fill="#C1A260" fillRule="evenodd" className="ld-ch" style={{ animationDelay: `${1 + (3 - i) * 0.12}s` }} />)}</svg>
    </div>
  );
}

export function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
    </>
  );
}
