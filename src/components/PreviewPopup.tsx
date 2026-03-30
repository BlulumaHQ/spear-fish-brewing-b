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

  const host = window.location.hostname;
  const isVersionB = host.includes("spear-fish-brewing-b") || host.includes("d514d8ed-42db-4750-8e3a-3f4e7793d3a6");

  const handlePayment = (url: string) => {
    window.open(url, "_blank");
  };

  const handleViewVersion = (url: string) => {
    window.open(url, "_blank");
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
          You are viewing 2 complete website previews. Choose the version you want to launch.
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
          <div
            className={`rounded-xl p-4 md:p-5 transition-all ${
              isVersionB
                ? "bg-[hsl(36,3%,15%)] border border-[hsl(40,6%,20%)] opacity-60"
                : "bg-[hsl(36,3%,16%)] border-2 border-[hsl(40,6%,28%)]"
            }`}
          >
            <div className="text-center mb-4">
              <span className="text-xs font-bold uppercase tracking-widest text-[hsl(40,6%,55%)]">Preview A</span>
              <p className="text-[10px] text-[hsl(40,6%,40%)] mt-0.5">Clean, functional version</p>
            </div>

            <div className="space-y-3">
              {/* $299 */}
              <div className="rounded-lg bg-[hsl(36,3%,14%)] border border-[hsl(40,6%,22%)] p-3 flex flex-col items-center text-center">
                <Zap className="w-5 h-5 text-[hsl(40,6%,45%)] mb-1.5" />
                <h4 className="font-bold text-sm">Launch As-Is</h4>
                <p className="text-xl font-black text-[hsl(40,6%,80%)] my-1">$299</p>
                <p className="text-[hsl(40,6%,50%)] text-[11px] leading-relaxed mb-3">
                  Get your website exactly as shown in this version. Fastest way to go live.
                </p>
                {isVersionB ? (
                  <button
                    disabled
                    className="w-full text-xs font-bold uppercase tracking-wider py-2 rounded-lg border border-[hsl(40,6%,18%)] text-[hsl(40,6%,30%)] cursor-not-allowed pointer-events-none"
                  >
                    Launch This Version
                  </button>
                ) : (
                  <button
                    onClick={() => handlePayment(STRIPE_299)}
                    className="w-full text-xs font-bold uppercase tracking-wider py-2 rounded-lg border border-[hsl(40,6%,30%)] hover:border-[hsl(42,76%,55%)] text-[hsl(40,6%,70%)] hover:text-[hsl(42,76%,55%)] transition-colors"
                  >
                    Launch This Version
                  </button>
                )}
              </div>

              {/* $499 — highlighted on Version A */}
              <div
                className={`relative rounded-lg p-3 flex flex-col items-center text-center ${
                  !isVersionB
                    ? "bg-[hsl(36,3%,18%)] border-2 border-[hsl(42,76%,55%)] shadow-[0_0_20px_hsl(42,76%,55%,0.15)] scale-[1.02]"
                    : "bg-[hsl(36,3%,14%)] border border-[hsl(40,6%,22%)]"
                }`}
              >
                <span
                  className={`absolute -top-2.5 left-1/2 -translate-x-1/2 text-[10px] font-bold px-3 py-0.5 rounded-full whitespace-nowrap ${
                    !isVersionB
                      ? "bg-[hsl(42,76%,55%)] text-[hsl(36,3%,10%)]"
                      : "bg-[hsl(36,3%,22%)] text-[hsl(40,6%,60%)]"
                  }`}
                >
                  ⭐ Most Popular
                </span>
                <Star className={`w-5 h-5 mb-1.5 mt-1 ${!isVersionB ? "text-[hsl(42,76%,55%)]" : "text-[hsl(40,6%,45%)]"}`} />
                <h4 className="font-bold text-sm">Launch + 1 Revision</h4>
                <p className={`text-xl font-black my-1 ${!isVersionB ? "text-[hsl(42,76%,55%)]" : "text-[hsl(40,6%,80%)]"}`}>$499</p>
                <p className="text-[hsl(40,6%,50%)] text-[11px] leading-relaxed mb-3">
                  We refine your website based on your feedback before launch.
                </p>
                {isVersionB ? (
                  <button
                    disabled
                    className="w-full font-bold text-xs uppercase tracking-wider py-2 rounded-lg border border-[hsl(40,6%,18%)] text-[hsl(40,6%,30%)] cursor-not-allowed pointer-events-none"
                  >
                    Start With Revision
                  </button>
                ) : (
                  <button
                    onClick={() => handlePayment(STRIPE_499)}
                    className="w-full font-bold text-xs uppercase tracking-wider py-2 rounded-lg bg-[hsl(42,76%,55%)] hover:bg-[hsl(42,76%,48%)] text-[hsl(36,3%,10%)] transition-colors"
                  >
                    Start With Revision
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Preview B */}
          <div
            className={`rounded-xl p-4 md:p-5 transition-all flex flex-col ${
              isVersionB
                ? "bg-[hsl(36,3%,17%)] border-2 border-[hsl(42,76%,55%)] shadow-[0_0_30px_hsl(42,76%,55%,0.12)]"
                : "bg-[hsl(36,3%,15%)] border border-[hsl(40,6%,20%)] opacity-60"
            }`}
          >
            <div className="text-center mb-4">
              <span className={`text-xs font-bold uppercase tracking-widest ${isVersionB ? "text-[hsl(42,76%,55%)]" : "text-[hsl(40,6%,55%)]"}`}>
                Preview B
              </span>
              <p className="text-[10px] text-[hsl(40,6%,40%)] mt-0.5">Premium conversion version</p>
            </div>

            <div
              className={`relative rounded-lg p-4 md:p-5 flex flex-col items-center text-center flex-1 ${
                isVersionB
                  ? "bg-[hsl(36,3%,19%)] border-2 border-[hsl(42,76%,55%)] shadow-[0_0_24px_hsl(42,76%,55%,0.2)] scale-[1.02]"
                  : "bg-[hsl(36,3%,14%)] border border-[hsl(40,6%,22%)]"
              }`}
            >
              <span
                className={`absolute -top-2.5 left-1/2 -translate-x-1/2 text-[10px] font-bold px-3 py-0.5 rounded-full whitespace-nowrap ${
                  isVersionB
                    ? "bg-[hsl(42,76%,55%)] text-[hsl(36,3%,10%)]"
                    : "bg-[hsl(36,3%,22%)] text-[hsl(40,6%,60%)]"
                }`}
              >
                👑 Premium
              </span>
              <Crown className={`w-8 h-8 mb-2 mt-2 ${isVersionB ? "text-[hsl(42,76%,55%)]" : "text-[hsl(40,6%,45%)]"}`} />
              <h4 className="font-bold text-base md:text-lg">Premium Conversion</h4>
              <p className={`text-3xl md:text-4xl font-black my-2 ${isVersionB ? "text-[hsl(42,76%,55%)]" : "text-[hsl(40,6%,80%)]"}`}>$799</p>
              <p className="text-[hsl(40,6%,50%)] text-xs leading-relaxed mb-5 max-w-[220px]">
                The upgraded version designed to improve conversions and customer engagement.
              </p>
              {!isVersionB ? (
                <button
                  disabled
                  className="w-full font-bold text-xs uppercase tracking-wider py-3 rounded-lg border border-[hsl(40,6%,18%)] text-[hsl(40,6%,30%)] cursor-not-allowed pointer-events-none"
                >
                  Get Premium Version
                </button>
              ) : (
                <button
                  onClick={() => handlePayment(STRIPE_799)}
                  className="w-full font-bold text-xs uppercase tracking-wider py-3 rounded-lg bg-[hsl(42,76%,55%)] hover:bg-[hsl(42,76%,48%)] text-[hsl(36,3%,10%)] transition-colors"
                >
                  Get Premium Version
                </button>
              )}
            </div>
          </div>
        </div>

        {/* A/B Navigation with disabled state */}
        <div className="flex gap-3 mb-4">
          {isVersionB ? (
            <>
              <button
                onClick={() => handleViewVersion(VERSION_A_URL)}
                className="flex-1 text-center border border-[hsl(40,6%,25%)] hover:border-[hsl(42,76%,55%)] text-[hsl(40,6%,70%)] hover:text-[hsl(42,76%,55%)] text-xs font-semibold uppercase tracking-wider py-2 rounded-lg transition-colors"
              >
                View Version A
              </button>
              <button
                disabled
                className="flex-1 text-center border border-[hsl(40,6%,18%)] text-[hsl(40,6%,30%)] text-xs font-semibold uppercase tracking-wider py-2 rounded-lg cursor-not-allowed pointer-events-none"
              >
                View Version B
              </button>
            </>
          ) : (
            <>
              <button
                disabled
                className="flex-1 text-center border border-[hsl(40,6%,18%)] text-[hsl(40,6%,30%)] text-xs font-semibold uppercase tracking-wider py-2 rounded-lg cursor-not-allowed"
              >
                View Version A
              </button>
              <button
                onClick={() => handleViewVersion(VERSION_B_URL)}
                className="flex-1 text-center border border-[hsl(40,6%,25%)] hover:border-[hsl(42,76%,55%)] text-[hsl(40,6%,70%)] hover:text-[hsl(42,76%,55%)] text-xs font-semibold uppercase tracking-wider py-2 rounded-lg transition-colors"
              >
                View Version B
              </button>
            </>
          )}
        </div>

        <div className="flex items-center justify-center gap-1.5 text-[hsl(40,6%,40%)] text-[10px]">
          <Lock className="w-3 h-3" />
          <span>Secure checkout powered by Stripe</span>
        </div>
      </div>
    </>
  );
};

export default PreviewPopup;
