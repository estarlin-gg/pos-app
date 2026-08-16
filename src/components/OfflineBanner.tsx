import { useIsOffline } from "../hooks/useIsOffline";
import { networkManager } from "../utils/networkManager";
import { useState, useEffect } from "react";

export const OfflineBanner = () => {
  const isOffline = useIsOffline();
  const [dismissed, setDismissed] = useState(
    networkManager.isOfflineBannerDismissed
  );

  useEffect(() => {
    if (!isOffline) setDismissed(false);
  }, [isOffline]);

  if (dismissed || !isOffline) return null;

  return (
    <div
      className="fixed bottom-0 inset-x-0 z-[9999] flex items-center justify-center
        bg-warning/90 text-warning-content text-sm font-medium py-2.5 px-4
        shadow-[0_-2px_8px_rgba(0,0,0,0.15)]"
      role="status"
      aria-live="polite"
    >
      <span className="mr-2 inline-block h-2 w-2 rounded-full bg-warning-content animate-pulse" />
      <span>You are offline — changes will sync when the connection returns.</span>
      <button
        className="ml-4 text-xs font-semibold underline hover:no-underline opacity-80 hover:opacity-100"
        onClick={() => {
          setDismissed(true);
          networkManager.dismissOfflineBanner();
        }}
      >
        Dismiss
      </button>
    </div>
  );
};
