import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { usePreviewLock } from "./PreviewLockContext";

const PreviewRouteWatcher = () => {
  const location = useLocation();
  const { openPopup } = usePreviewLock();
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    // Only trigger on internal pages (not homepage)
    if (location.pathname === "/") return;

    timerRef.current = setTimeout(() => {
      openPopup();
    }, 1000);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [location.pathname, openPopup]);

  return null;
};

export default PreviewRouteWatcher;
