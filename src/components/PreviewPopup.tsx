import { usePreviewLock } from "./PreviewLockContext";
import { X, CheckCircle, FileEdit, Rocket, Lock, Star, Zap, Crown } from "lucide-react";

const PreviewPopup = () => {
  const { isPopupOpen, closePopup } = usePreviewLock();

  if (!isPopupOpen) return null;

  const host = window.location.hostname;
  const isVersionB = host.includes("spear-fish-brewing-b") || host.includes("d514d8ed-42db-4750-8e3a-3f4e7793d3a6");
  const highlightIndex = isVersionB ? 2 : 1;

  const plans = [
    {
      title: "Launch As-Is",
      price: "$299",
      badge: null,
      icon: Zap,
      desc: "Get your website exactly as shown in the preview. Fastest way to go live.",
      cta: "Launch This Version",
    },
    {
      title: "Launch + 1 Revision",
      price: "$499",
      badge: "⭐ Most Popular",
      icon: Star,
      desc: "We refine your website based on your feedback before launch.",
      cta: "Start With Revision",
    },
    {
      title: "Premium Conversion",
      price: "$799",
      badge: "👑 Premium",
      icon: Crown,
      desc: "The upgraded version designed to improve conversions and customer engagement.",
      cta: "Get Premium Version",
    },
  ];

  return (
    <>
      <div className="fixed inset-0 z-[10000] bg-black/50" onClick={closePopup} />
      <div
        className="fixed z-[10001] bg-[hsl(36,3%,13%)] text-[hsl(40,6%,92%)] rounded-xl shadow-2xl w-[96vw] max-w-3xl p-5 md:p-8 overflow-y-auto max-h-[92vh]"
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

        {/* Process Steps */}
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

        {/* Section Title */}
        <h3 className="text-center text-sm md:text-base font-semibold text-[hsl(42,76%,55%)] mb-4 tracking-wide uppercase">
          Choose How You Want to Launch
        </h3>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-5">
          {plans.map((plan, i) => {
            const isHighlighted = i === highlightIndex;
            return (
              <div
                key={i}
                className={`relative rounded-xl p-4 md:p-5 flex flex-col items-center text-center transition-all duration-300 ${
                  isHighlighted
                    ? "bg-[hsl(36,3%,18%)] border-2 border-[hsl(42,76%,55%)] scale-[1.03] shadow-[0_0_24px_hsl(42,76%,55%,0.2)]"
                    : "bg-[hsl(36,3%,16%)] border border-[hsl(40,6%,22%)]"
                }`}
              >
                {plan.badge && (
                  <span
                    className={`absolute -top-3 left-1/2 -translate-x-1/2 text-[10px] md:text-xs font-bold px-3 py-0.5 rounded-full whitespace-nowrap ${
                      isHighlighted
                        ? "bg-[hsl(42,76%,55%)] text-[hsl(36,3%,10%)]"
                        : "bg-[hsl(36,3%,22%)] text-[hsl(40,6%,65%)]"
                    }`}
                  >
                    {plan.badge}
                  </span>
                )}
                <plan.icon className={`w-7 h-7 mb-2 mt-1 ${isHighlighted ? "text-[hsl(42,76%,55%)]" : "text-[hsl(40,6%,45%)]"}`} />
                <h4 className="font-bold text-sm md:text-base mb-0.5">{plan.title}</h4>
                <p className={`text-2xl md:text-3xl font-black mb-2 ${isHighlighted ? "text-[hsl(42,76%,55%)]" : "text-[hsl(40,6%,85%)]"}`}>
                  {plan.price}
                </p>
                <p className="text-[hsl(40,6%,55%)] text-xs leading-relaxed mb-4 min-h-[36px]">{plan.desc}</p>
                <button
                  onClick={() => window.open("https://spear-fish-brewing-b.lovable.app/", "_blank")}
                  className={`w-full font-bold text-xs uppercase tracking-wider py-2.5 rounded-lg transition-colors ${
                    isHighlighted
                      ? "bg-[hsl(42,76%,55%)] hover:bg-[hsl(42,76%,48%)] text-[hsl(36,3%,10%)]"
                      : "border border-[hsl(40,6%,30%)] hover:border-[hsl(42,76%,55%)] text-[hsl(40,6%,75%)] hover:text-[hsl(42,76%,55%)]"
                  }`}
                >
                  {plan.cta}
                </button>
              </div>
            );
          })}
        </div>

        {/* A/B Navigation */}
        <div className="flex gap-3 mb-4">
          <a
            href="https://spear-fish-brewing-a.lovable.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 text-center border border-[hsl(40,6%,25%)] hover:border-[hsl(42,76%,55%)] text-[hsl(40,6%,70%)] hover:text-[hsl(42,76%,55%)] text-xs font-semibold uppercase tracking-wider py-2 rounded-lg transition-colors"
          >
            View Version A
          </a>
          <a
            href="https://spear-fish-brewing-b.lovable.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 text-center border border-[hsl(40,6%,25%)] hover:border-[hsl(42,76%,55%)] text-[hsl(40,6%,70%)] hover:text-[hsl(42,76%,55%)] text-xs font-semibold uppercase tracking-wider py-2 rounded-lg transition-colors"
          >
            View Version B
          </a>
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
