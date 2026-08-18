import { useUIStore } from "../stores/ui.store";

export default function LoadingOverlay() {
  const loading = useUIStore((s) => s.loading);

  if (!loading) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-base-100/80 backdrop-blur-sm fade-in">
      <div className="flex flex-col items-center gap-3">
        <span className="loading loading-ring w-[60px] text-primary"></span>
        <span className="text-sm font-medium text-base-content/60">
          Loading...
        </span>
      </div>
    </div>
  );
}
