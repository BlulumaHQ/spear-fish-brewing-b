import { Phone, MapPin } from "lucide-react";
import { usePreviewLock } from "./PreviewLockContext";

const StickyCTA = () => {
  const { openPopup } = usePreviewLock();

  return (
    <>
      {/* Desktop: Fixed right-side buttons */}
      <div className="hidden md:flex fixed right-0 top-1/2 -translate-y-1/2 z-40 flex-col gap-3">
        <button
          onClick={openPopup}
          className="bg-[hsl(42,76%,55%)] hover:bg-[hsl(42,76%,48%)] text-[hsl(36,3%,12%)] p-3.5 rounded-l-lg shadow-lg transition-all hover:pr-6 group flex items-center gap-2 font-bold text-sm uppercase tracking-wider cursor-pointer"
        >
          <span className="whitespace-nowrap">Activate Now</span>
        </button>
        <a
          href="tel:605-717-6999"
          className="bg-cta hover:bg-cta-hover text-cta-foreground p-3.5 rounded-l-lg shadow-lg transition-all hover:pr-6 group flex items-center gap-2"
          aria-label="Call us"
        >
          <Phone className="w-5 h-5" />
          <span className="hidden group-hover:inline text-sm font-bold whitespace-nowrap">605-717-6999</span>
        </a>
        <a
          href="https://maps.google.com/?q=741+N+Main+St+Suite+130+Spearfish+SD+57783"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-cta hover:bg-cta-hover text-cta-foreground p-3.5 rounded-l-lg shadow-lg transition-all hover:pr-6 group flex items-center gap-2"
          aria-label="Get directions"
        >
          <MapPin className="w-5 h-5" />
          <span className="hidden group-hover:inline text-sm font-bold whitespace-nowrap">Directions</span>
        </a>
      </div>

      {/* Mobile: Sticky bottom bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-cta shadow-[0_-4px_20px_rgba(0,0,0,0.3)]">
        <div className="flex items-center justify-center gap-4 py-3 px-5">
          <a
            href="tel:605-717-6999"
            className="flex-1 inline-flex items-center justify-center gap-2 bg-cta-hover text-cta-foreground py-2.5 rounded text-sm font-bold uppercase tracking-wider"
          >
            <Phone className="w-4 h-4" />
            Call Now
          </a>
          <a
            href="https://maps.google.com/?q=741+N+Main+St+Suite+130+Spearfish+SD+57783"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-2 border border-cta-foreground/30 text-cta-foreground py-2.5 rounded text-sm font-bold uppercase tracking-wider"
          >
            <MapPin className="w-4 h-4" />
            Directions
          </a>
        </div>
      </div>
    </>
  );
};

export default StickyCTA;
