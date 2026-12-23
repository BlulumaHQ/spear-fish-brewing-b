import { Link } from "@tanstack/react-router";
import { FACTS } from "@/lib/facts";
import { Mark } from "@/components/logo";

// 404: an empty taster glass, only a ring of foam left at the bottom.
export function NotFound() {
  return (
    <section className="relative overflow-hidden bg-stout">
      <div className="wrap grid items-center gap-10 py-16 md:grid-cols-[1.2fr_0.8fr] md:py-24">
        <div>
          <p className="label text-copper">Error 404</p>
          <h1 className="mt-3 max-w-[12ch] text-[56px] md:text-[92px]">This glass is <em className="text-copper">empty.</em></h1>
          <p className="mt-5 max-w-[46ch] text-[18px] text-malt">The page you were looking for has been finished off. There's more on tap on the homepage, or call us at <a href={FACTS.phoneHref} className="ulink text-foam">{FACTS.phone}</a>.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/" className="btn btn-copper">Pour me another</Link>
            <a href={FACTS.mapUrl} target="_blank" rel="noopener" className="btn btn-ghost">Get directions</a>
          </div>
        </div>
        <div className="relative mx-auto w-[220px] md:w-[260px]" aria-hidden="true">
          <svg viewBox="-60 -200 120 220" className="w-full">
            <path d="M-30 0 C-31 -40 -44 -110 -42 -170 L42 -170 C44 -110 31 -40 30 0 Z" fill="rgba(244,236,223,.04)" stroke="#F4ECDF" strokeWidth="2.5" />
            <path d="M-29 -4 Q0 -12 29 -4 L30 0 L-30 0 Z" fill="#F4ECDF" opacity=".7" />
            <path d="M-38 -120 Q-30 -126 -22 -118" stroke="#F4ECDF" strokeOpacity=".35" fill="none" strokeWidth="3" strokeLinecap="round" />
          </svg>
          <Mark className="absolute left-1/2 top-[38%] h-[24%] w-auto -translate-x-1/2 opacity-80" />
        </div>
      </div>
    </section>
  );
}
