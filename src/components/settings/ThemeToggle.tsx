import type { ReactNode } from "react";
import { BsSun, BsMoon } from "react-icons/bs";
import { useSettingsStore } from "../../stores/settings.store";

interface ThemeOption {
  value: "mima-light" | "mima-dark";
  label: string;
  icon: ReactNode;
  previewBg: string;
  previewBar: string;
  previewCard: string;
}

const OPTIONS: ThemeOption[] = [
  {
    value: "mima-light",
    label: "Light",
    icon: <BsSun size={22} />,
    previewBg: "bg-slate-200",
    previewBar: "bg-slate-400",
    previewCard: "bg-white",
  },
  {
    value: "mima-dark",
    label: "Dark",
    icon: <BsMoon size={22} />,
    previewBg: "bg-slate-700",
    previewBar: "bg-slate-500",
    previewCard: "bg-slate-600",
  },
];

export const ThemeToggle = () => {
  const theme = useSettingsStore((s) => s.theme);
  const setTheme = useSettingsStore((s) => s.setTheme);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {OPTIONS.map((option) => {
        const active = theme === option.value;
        return (
          <button
            key={option.value}
            type="button"
            onClick={() => setTheme(option.value)}
            aria-pressed={active}
            className={`flex flex-col items-stretch gap-3 rounded-xl border-2 p-3 text-left transition-colors ${
              active
                ? "border-primary bg-base-200"
                : "border-base-300 bg-base-100 hover:border-base-content/40"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 font-medium text-base-content">
                {option.icon}
                {option.label}
              </span>
              <span
                className={`badge badge-sm ${
                  active ? "badge-primary" : "badge-ghost"
                }`}
              >
                {active ? "Active" : "Select"}
              </span>
            </div>
            <div
              className={`rounded-lg p-3 space-y-2 ${option.previewBg}`}
              aria-hidden="true"
            >
              <div
                className={`h-2 w-2/3 rounded-full ${option.previewBar}`}
              />
              <div
                className={`h-2 w-1/2 rounded-full ${option.previewBar}`}
              />
              <div
                className={`h-8 w-full rounded-md ${option.previewCard}`}
              />
            </div>
          </button>
        );
      })}
    </div>
  );
};
