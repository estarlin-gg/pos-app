export default function Loading() {
  return (
    <div className="w-full h-screen flex justify-center items-center bg-base-100 fade-in">
      <div className="flex flex-col items-center gap-3">
        <span className="loading loading-ring w-[80px] text-primary"></span>
        <span className="text-sm font-medium text-base-content/60">Loading...</span>
      </div>
    </div>
  );
}
