import { usePreviewLock } from "./PreviewLockContext";
import { X, CheckCircle, FileEdit, Rocket, Lock, Star, Crown, Zap } from "lucide-react";

const STRIPE_299 = "https://buy.stripe.com/9B63cu2GwaQ56zq8PXfw40o";
const STRIPE_499 = "https://buy.stripe.com/eVq00ich66zP8Hy2rzfw40q";
const STRIPE_799 = "https://buy.stripe.com/28EaEWch6e2he1Sc29fw40n";

const VERSION_A_URL = "https://spear-fish-brewing-a.lovable.app/";
const VERSION_B_URL = "https://spear-fish-brewing-b.lovable.app/";

const PreviewPopup = () => {
  const { isPopupOpen, closePopup } = usePreviewLock();
  if (!isPopupOpen) return null;

  const openInNewTab = (url: string) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <>
      <div className="fixed inset-0 z-[10000] bg-black/40" onClick={closePopup} />
      <div
        className="fixed z-[10001] bg-[hsl(36,3%,13%)] text-[hsl(40,6%,92%)] rounded-xl shadow-2xl w-[96vw] max-w-4xl p-5 md:p-8 overflow-y-auto max-h-[92vh]"
        style={{ top: "50%", left: "50%", transform: "translate(-50%, -50%)" }}
      >
        <button
          onClick={closePopup}
          className="absolute top-3 right-3 text-[hsl(40,6%,50%)] hover:text-[hsl(40,6%,90%)] transition-colors"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        <h2 className="text-lg md:text-2xl font-bold mb-1 text-center">This Website Preview is Ready.</h2>
        <p className="text-[hsl(40,6%,65%)] text-xs md:text-sm mb-1 text-center">
          Activate your website anytime — everything is already built and ready to go.
        </p>
        <p className="text-[hsl(40,6%,55%)] text-[11px] md:text-xs mb-2 text-center italic">
          You've already seen the result. Everything is ready.
        </p>

        {/* Steps */}
        <div className="flex items-center justify-center gap-6 my-5 px-2">
          {[
            { icon: CheckCircle, label: "Payment Confirmed" },
            { icon: FileEdit, label: "Submit Your Revisions" },
            { icon: Rocket, label: "Launch Your Website" },
          ].map((step, i) => (
            <div key={i} className="flex flex-col items-center text-center">
              <step.icon className="w-5 h-5 text-[hsl(42,76%,55%)] mb-1" />
              <span className="text-[10px] md:text-xs font-medium leading-tight">{step.label}</span>
            </div>
          ))}
        </div>

        <h3 className="text-center text-sm md:text-base font-semibold text-[hsl(42,76%,55%)] mb-4 tracking-wide uppercase">
          Choose Your Website Version
        </h3>

        {/* Grouped Pricing */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
          {/* Preview A */}
          <div className="rounded-xl p-4 md:p-5 transition-all bg-[hsl(36,3%,16%)] border-2 border-[hsl(40,6%,28%)]">
            <div className="text-center mb-4">
              <span className="text-xs font-bold uppercase tracking-widest text-[hsl(40,6%,55%)]">Preview A</span>
              <p className="text-[10px] text-[hsl(40,6%,40%)] mt-0.5">Clean, functional version</p>
            </div>

            <div className="space-y-3">
              {/* $299 */}
              <div className="rounded-lg bg-[hsl(36,3%,14%)] border border-[hsl(40,6%,22%)] p-3 flex flex-col items-center text-center">
                <Zap className="w-5 h-5 text-[hsl(40,6%,55%)] mb-1.5" />
                <h4 className="font-bold text-sm">Launch As-Is</h4>
                <p className="text-xl font-black text-[hsl(40,6%,85%)] my-1">$299</p>
                <p className="text-[hsl(40,6%,55%)] text-[11px] leading-relaxed mb-3">
                  Get your website exactly as shown. Fastest way to go live.
                </p>
                <button
                  onClick={() => openInNewTab(STRIPE_299)}
                  className="w-full text-xs font-bold uppercase tracking-wider py-2 rounded-lg border border-[hsl(40,6%,30%)] hover:border-[hsl(42,76%,55%)] text-[hsl(40,6%,80%)] hover:text-[hsl(42,76%,55%)] transition-colors"
                >
                  Launch As-Is – $299
                </button>
              </div>

              {/* $499 — highlighted */}
              <div className="relative rounded-lg p-3 flex flex-col items-center text-center bg-[hsl(36,3%,18%)] border-2 border-[hsl(42,76%,55%)] shadow-[0_0_20px_hsl(42,76%,55%,0.15)]">
                <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 text-[10px] font-bold px-3 py-0.5 rounded-full whitespace-nowrap bg-[hsl(42,76%,55%)] text-[hsl(36,3%,10%)]">
                  ⭐ Most Popular
                </span>
                <Star className="w-5 h-5 mb-1.5 mt-1 text-[hsl(42,76%,55%)]" />
                <h4 className="font-bold text-sm">Launch + 1 Revision</h4>
                <p className="text-xl font-black my-1 text-[hsl(42,76%,55%)]">$499</p>
                <p className="text-[hsl(40,6%,55%)] text-[11px] leading-relaxed mb-3">
                  We refine your website based on your feedback before launch.
                </p>
                <button
                  onClick={() => openInNewTab(STRIPE_499)}
                  className="w-full font-bold text-xs uppercase tracking-wider py-2 rounded-lg bg-[hsl(42,76%,55%)] hover:bg-[hsl(42,76%,48%)] text-[hsl(36,3%,10%)] transition-colors"
                >
                  Activate with Revisions – $499
                </button>
              </div>
            </div>
          </div>

          {/* Preview B */}
          <div className="rounded-xl p-4 md:p-5 transition-all flex flex-col bg-[hsl(36,3%,17%)] border-2 border-[hsl(42,76%,55%)] shadow-[0_0_30px_hsl(42,76%,55%,0.12)]">
            <div className="text-center mb-4">
              <span className="text-xs font-bold uppercase tracking-widest text-[hsl(42,76%,55%)]">
                Preview B
              </span>
              <p className="text-[10px] text-[hsl(40,6%,45%)] mt-0.5">Premium conversion version</p>
            </div>

            <div className="relative rounded-lg p-4 md:p-5 flex flex-col items-center text-center flex-1 bg-[hsl(36,3%,19%)] border-2 border-[hsl(42,76%,55%)] shadow-[0_0_24px_hsl(42,76%,55%,0.2)]">
              <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 text-[10px] font-bold px-3 py-0.5 rounded-full whitespace-nowrap bg-[hsl(42,76%,55%)] text-[hsl(36,3%,10%)]">
                👑 Premium
              </span>
              <Crown className="w-8 h-8 mb-2 mt-2 text-[hsl(42,76%,55%)]" />
              <h4 className="font-bold text-base md:text-lg">Premium Conversion</h4>
              <p className="text-3xl md:text-4xl font-black my-2 text-[hsl(42,76%,55%)]">$799</p>
              <p className="text-[hsl(40,6%,55%)] text-xs leading-relaxed mb-5 max-w-[240px]">
                The upgraded version designed to improve conversions and customer engagement.
              </p>
              <button
                onClick={() => openInNewTab(STRIPE_799)}
                className="w-full font-bold text-xs uppercase tracking-wider py-3 rounded-lg bg-[hsl(42,76%,55%)] hover:bg-[hsl(42,76%,48%)] text-[hsl(36,3%,10%)] transition-colors"
              >
                Activate Your Website – $799
              </button>
            </div>
          </div>
        </div>

        {/* A/B Navigation — both always open in new tab */}
        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <a
            href={VERSION_A_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 text-center border border-[hsl(40,6%,25%)] hover:border-[hsl(42,76%,55%)] text-[hsl(40,6%,75%)] hover:text-[hsl(42,76%,55%)] text-xs font-semibold uppercase tracking-wider py-2 rounded-lg transition-colors"
          >
            View Version A
          </a>
          <a
            href={VERSION_B_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 text-center border border-[hsl(40,6%,25%)] hover:border-[hsl(42,76%,55%)] text-[hsl(40,6%,75%)] hover:text-[hsl(42,76%,55%)] text-xs font-semibold uppercase tracking-wider py-2 rounded-lg transition-colors"
          >
            View Version B
          </a>
        </div>

        <div className="flex items-center justify-center gap-1.5 text-[hsl(40,6%,45%)] text-[10px]">
          <Lock className="w-3 h-3" />
          <span>Secure checkout powered by Stripe</span>
        </div>
      </div>
    </>
  );
};

export default PreviewPopup;
