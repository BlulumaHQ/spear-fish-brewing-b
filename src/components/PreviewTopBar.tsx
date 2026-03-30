import { usePreviewLock } from "./PreviewLockContext";

const PreviewTopBar = () => {
  const { openPopup } = usePreviewLock();

  return (
    <div className="fixed top-0 left-0 right-0 z-[9999] bg-[hsl(36,3%,12%)] text-[hsl(40,6%,92%)] flex items-center justify-between px-4 md:px-6 py-2.5 text-sm shadow-lg">
      <span className="font-medium tracking-wide">This preview is valid for 72 hours</span>
      <button
        onClick={openPopup}
        className="bg-[hsl(42,76%,55%)] hover:bg-[hsl(42,76%,48%)] text-[hsl(36,3%,12%)] font-bold text-xs uppercase tracking-wider px-5 py-2 rounded transition-colors"
      >
        Activate Now
      </button>
    </div>
  );
};

export default PreviewTopBar;
