import type { CSSProperties } from "react";
import { CHEVRONS, CHEVRON_COLORS, LETTERS, MARK_VIEWBOX, SUBLINE, SUB_VIEWBOX, WORD_VIEWBOX } from "@/lib/logo-paths";

/** The client's mark (four chevrons), original colours or one colour. */
export function Mark({ className = "", mono, style }: { className?: string; mono?: string; style?: CSSProperties }) {
  return (
    <svg viewBox={MARK_VIEWBOX} className={className} style={style} aria-hidden="true">
      {CHEVRONS.map((d, i) => (
        <path key={i} d={d} fill={mono ?? CHEVRON_COLORS[i]} fillRule="evenodd" />
      ))}
    </svg>
  );
}

/**
 * Header logo, stacked like the original (mark over SPEARFISH over Brewing Company) but laid out
 * as a compact lockup: mark on the left. Animation: the word fills from the bottom like a glass
 * being poured, then the chevrons surface one by one like bubbles; hover sends a ripple through the letters.
 */
export function Logo() {
  return (
    <span className="logo lb-in flex items-center gap-3 md:gap-4" aria-label="Spearfish Brewing Company">
      <svg viewBox={MARK_VIEWBOX} className="h-[44px] w-auto shrink-0 md:h-[58px]" aria-hidden="true">
        {CHEVRONS.map((d, i) => (
          <path key={i} d={d} fill={i === 0 ? "#B59658" : CHEVRON_COLORS[i]} fillRule="evenodd" className="lb-ch" style={{ ["--d" as string]: `${0.9 + (3 - i) * 0.13}s` }} />
        ))}
      </svg>
      <span className="flex flex-col gap-[5px]">
        <svg viewBox={WORD_VIEWBOX} className="h-[19px] w-auto md:h-[25px]" aria-hidden="true">
          <defs>
            <clipPath id="lb-pour"><rect className="lb-pour" x="0" y="198" width="452" height="68" /></clipPath>
          </defs>
          <g clipPath="url(#lb-pour)">
            {LETTERS.map((d, i) => (
              <path key={i} d={d} fill="#D9BE82" fillRule="evenodd" className="lb-l" style={{ ["--i" as string]: i }} />
            ))}
          </g>
        </svg>
        <svg viewBox={SUB_VIEWBOX} className="lb-sub h-[11px] w-auto md:h-[14px]" aria-hidden="true">
          <path d={SUBLINE} fill="#C9B9A3" fillRule="evenodd" />
        </svg>
      </span>
    </span>
  );
}
