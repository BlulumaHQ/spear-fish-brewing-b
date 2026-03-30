import { usePreviewLock } from "./PreviewLockContext";
import { X, CheckCircle, FileEdit, Rocket, Lock } from "lucide-react";

const PreviewPopup = () => {
  const { isPopupOpen, closePopup } = usePreviewLock();

  if (!isPopupOpen) return null;

  return (
    <>
      {/* Overlay — dim only, NO blur */}
      <div
        className="fixed inset-0 z-[10000] bg-black/50"
        onClick={closePopup}
      />

      {/* Popup */}
      <div
        className="fixed z-[10001] bg-[hsl(36,3%,15%)] text-[hsl(40,6%,92%)] rounded-xl shadow-2xl w-[92vw] max-w-lg p-6 md:p-8"
        style={{ top: "50%", left: "50%", transform: "translate(-50%, -50%)" }}
      >
        {/* Close */}
        <button
          onClick={closePopup}
          className="absolute top-4 right-4 text-[hsl(40,6%,60%)] hover:text-[hsl(40,6%,92%)] transition-colors"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Content */}
        <h2 className="text-xl md:text-2xl font-bold mb-2">This Website Preview is Ready.</h2>
        <p className="text-[hsl(40,6%,70%)] text-sm md:text-base mb-1">
          Activate your website anytime — everything is already built and ready to go.
        </p>
        <p className="text-[hsl(40,6%,55%)] text-xs md:text-sm mb-6">
          You've already seen the result. Everything is ready.
        </p>

        {/* Process Steps */}
        <div className="flex items-center justify-between gap-2 mb-8 px-2">
          {[
            { icon: CheckCircle, label: "Payment Confirmed" },
            { icon: FileEdit, label: "Submit Your Revisions" },
            { icon: Rocket, label: "Launch Your Website" },
          ].map((step, i) => (
            <div key={i} className="flex flex-col items-center text-center flex-1">
              <step.icon className="w-6 h-6 text-[hsl(42,76%,55%)] mb-1.5" />
              <span className="text-[10px] md:text-xs font-medium leading-tight">{step.label}</span>
            </div>
          ))}
        </div>

        {/* CTA — Preview B pricing */}
        <button
          onClick={() => window.open("https://spear-fish-brewing-b.lovable.app/", "_blank")}
          className="w-full bg-[hsl(42,76%,55%)] hover:bg-[hsl(42,76%,48%)] text-[hsl(36,3%,12%)] font-bold text-sm uppercase tracking-wider py-3.5 rounded-lg transition-colors mb-4"
        >
          Activate Your Website – $799
        </button>

        {/* A/B Nav */}
        <div className="flex gap-3 mb-5">
          <a
            href="https://spear-fish-brewing-a.lovable.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 text-center border border-[hsl(40,6%,30%)] hover:border-[hsl(42,76%,55%)] text-[hsl(40,6%,80%)] hover:text-[hsl(42,76%,55%)] text-xs font-semibold uppercase tracking-wider py-2.5 rounded-lg transition-colors"
          >
            View Version A
          </a>
          <a
            href="https://spear-fish-brewing-b.lovable.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 text-center border border-[hsl(40,6%,30%)] hover:border-[hsl(42,76%,55%)] text-[hsl(40,6%,80%)] hover:text-[hsl(42,76%,55%)] text-xs font-semibold uppercase tracking-wider py-2.5 rounded-lg transition-colors"
          >
            View Version B
          </a>
        </div>

        {/* Stripe */}
        <div className="flex items-center justify-center gap-1.5 text-[hsl(40,6%,45%)] text-[10px] md:text-xs">
          <Lock className="w-3 h-3" />
          <span>Secure checkout powered by Stripe</span>
        </div>
      </div>
    </>
  );
};

export default PreviewPopup;
