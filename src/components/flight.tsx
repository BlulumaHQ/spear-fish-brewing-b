import { useEffect, useRef, useState } from "react";
import { CHEVRONS } from "@/lib/logo-paths";
import { BEERS, type Beer } from "@/lib/facts";

/**
 * Hero slide 1 — "the flight paddle". Five real Spearfish beers in taster glasses on a wooden
 * paddle, the client's chevrons burned into the handle. Glasses lean toward the cursor and the
 * one under it lifts; the beer inside stays level (it is drawn counter-rotated inside the glass).
 * Click or tap a glass to read it. With no cursor the paddle "pours" one glass at a time.
 */
export const FLIGHT: Beer[] = ["Venner Beer", "Copper Midge", "Thiol By Combat", "Bobcat Logic", "Big Bird Bones"].map((n) => BEERS.find((b) => b.name === n)!);

const XS = [104, 210, 316, 422, 528];
const BASE = 352;

export function Flight({ picked, onPick, paused = false }: { picked: number; onPick: (i: number) => void; paused?: boolean }) {
  const svg = useRef<SVGSVGElement>(null);
  const glass = useRef<(SVGGElement | null)[]>([]);
  const beer = useRef<(SVGGElement | null)[]>([]);
  const ptr = useRef<{ x: number; on: boolean }>({ x: 0, on: false });
  const pickedRef = useRef(picked);
  pickedRef.current = picked;
  const pausedRef = useRef(paused);
  pausedRef.current = paused;
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    const r = matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReduce(r);
    if (r) return;
    const st = XS.map(() => ({ a: 0, y: 0 }));
    let raf = 0;
    const t0 = performance.now();
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (pausedRef.current || document.hidden) return;
      const t = (now - t0) / 1000;
      XS.forEach((cx, i) => {
        let ta = Math.sin(t * 0.9 + i) * 1.2, ty = 0;
        if (ptr.current.on) {
          const dx = ptr.current.x - cx;
          ta = Math.max(-9, Math.min(9, dx / 14));
          if (Math.abs(dx) < 50) ty = -16;
        } else if (i === pickedRef.current) ty = -12;
        if (i === pickedRef.current) ty = Math.min(ty, -12);
        st[i]!.a += (ta - st[i]!.a) * 0.09;
        st[i]!.y += (ty - st[i]!.y) * 0.12;
        glass.current[i]?.setAttribute("transform", `translate(${cx} ${BASE + st[i]!.y}) rotate(${st[i]!.a})`);
        beer.current[i]?.setAttribute("transform", `rotate(${-st[i]!.a} 0 -118)`);
      });
    };
    raf = requestAnimationFrame(loop);
    const el = svg.current!;
    const host = el.closest("section") ?? el;
    const move = (e: Event) => {
      const pe = e as PointerEvent;
      if (pe.pointerType !== "mouse") return;
      const p = el.createSVGPoint(); p.x = pe.clientX; p.y = pe.clientY;
      const m = el.getScreenCTM(); if (!m) return;
      const q = p.matrixTransform(m.inverse());
      ptr.current = { x: q.x, on: q.y > 60 && q.y < 440 && q.x > 40 && q.x < 600 };
    };
    const leave = () => { ptr.current.on = false; };
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", leave);
    return () => { cancelAnimationFrame(raf); host.removeEventListener("pointermove", move); host.removeEventListener("pointerleave", leave); };
  }, []);

  const glassPath = "M-30 0 C-31 -40 -44 -110 -42 -170 L42 -170 C44 -110 31 -40 30 0 Z";

  return (
    <svg ref={svg} viewBox="0 0 640 470" className="h-full w-full" role="group" aria-label="A tasting flight of five Spearfish beers. Choose a glass to read about it.">
      <defs>
        <linearGradient id="wood" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#9A6A3E" />
          <stop offset="1" stopColor="#6B4426" />
        </linearGradient>
        <clipPath id="glass-clip"><path d={glassPath} /></clipPath>
        <radialGradient id="spot" cx="50%" cy="35%" r="60%">
          <stop offset="0" stopColor="#E0843E" stopOpacity=".22" />
          <stop offset="1" stopColor="#E0843E" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="320" cy="200" rx="320" ry="210" fill="url(#spot)" />
      {/* paddle */}
      <path d="M40 350 Q40 336 56 336 L556 336 Q566 336 574 342 L626 366 Q636 372 626 380 L574 400 Q566 404 556 404 L56 404 Q40 404 40 390 Z" fill="url(#wood)" />
      {[350, 362, 376, 390].map((y, i) => <path key={y} d={`M52 ${y} C200 ${y + (i % 2 ? 3 : -3)} 380 ${y + (i % 2 ? -2 : 3)} 552 ${y}`} stroke="#5A381E" strokeOpacity=".35" strokeWidth="1.2" fill="none" />)}
      <g transform="translate(596 370) scale(.15) translate(-226 -93)" opacity=".5">
        {CHEVRONS.map((d, i) => <path key={i} d={d} fill="#3B2412" fillRule="evenodd" />)}
      </g>
      <ellipse cx="320" cy="430" rx="300" ry="12" fill="#000" opacity=".35" />
      {FLIGHT.map((b, i) => {
        const hazy = b.family === "hazy" || b.family === "sour";
        return (
          <g key={b.name} ref={(el) => { glass.current[i] = el; }} transform={`translate(${XS[i]} ${BASE + (i === picked ? -12 : 0)})`}>
            <ellipse cx="0" cy="2" rx="34" ry="6" fill="#000" opacity=".3" />
            <g clipPath="url(#glass-clip)">
              <g ref={(el) => { beer.current[i] = el; }}>
                <rect x="-90" y="-118" width="180" height="160" fill={b.color} />
                {hazy && <rect x="-90" y="-118" width="180" height="160" fill="#FFF6D8" opacity=".18" />}
                <rect x="-90" y="-136" width="180" height="20" rx="6" fill={b.family === "dark" ? "#D9B98E" : "#FBF4E2"} />
                {!reduce && b.family !== "dark" && [-18, -4, 12, 22].map((x, k) => (
                  <circle key={k} cx={x} cy="-10" r={1.6 + (k % 2)} fill="#FFF8E6" opacity=".7" className="bub" style={{ animationDelay: `${(i * 0.37 + k * 0.61) % 2.4}s` }} />
                ))}
              </g>
            </g>
            <path d={glassPath} fill="none" stroke="#F4ECDF" strokeOpacity=".75" strokeWidth="2.4" />
            <path d="M-34 -150 C-36 -110 -30 -60 -25 -20" stroke="#fff" strokeOpacity=".28" strokeWidth="4" fill="none" strokeLinecap="round" />
            <rect
              x="-48" y="-184" width="96" height="200" fill="transparent" className="cursor-pointer"
              role="button" tabIndex={0} aria-label={`${b.name}, ${b.style}, ${b.abv}% ABV`} aria-pressed={i === picked}
              onClick={() => onPick(i)}
              onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onPick(i); } }}
            />
          </g>
        );
      })}
      {FLIGHT.map((b, i) => (
        <text key={b.name} x={XS[i]} y="440" textAnchor="middle" fontSize="15" fill={i === picked ? "#E0843E" : "#C9B9A3"} fontWeight={i === picked ? 700 : 500}><tspan x={XS[i]}>{b.name.replace(" By Combat", "").replace(" Beer", "")}</tspan><tspan x={XS[i]} dy="20">{b.abv}%</tspan></text>
      ))}
    </svg>
  );
}
