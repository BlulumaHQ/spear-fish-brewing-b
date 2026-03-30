import { createContext, useContext, useState, useCallback } from "react";

interface PreviewLockContextType {
  isPopupOpen: boolean;
  openPopup: () => void;
  closePopup: () => void;
}

const PreviewLockContext = createContext<PreviewLockContextType>({
  isPopupOpen: false,
  openPopup: () => {},
  closePopup: () => {},
});

export const usePreviewLock = () => useContext(PreviewLockContext);

export const PreviewLockProvider = ({ children }: { children: React.ReactNode }) => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const openPopup = useCallback(() => setIsPopupOpen(true), []);
  const closePopup = useCallback(() => setIsPopupOpen(false), []);

  return (
    <PreviewLockContext.Provider value={{ isPopupOpen, openPopup, closePopup }}>
      {children}
    </PreviewLockContext.Provider>
  );
};
