import type { ReactNode } from "react";

interface SettingsSectionProps {
  icon: ReactNode;
  title: string;
  description?: string;
  comingSoon?: boolean;
  children?: ReactNode;
}

export const SettingsSection = ({
  icon,
  title,
  description,
  comingSoon = false,
  children,
}: SettingsSectionProps) => {
  return (
    <section className="card bg-base-100 border border-base-200 shadow-sm">
      <div className="card-body gap-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 min-w-0">
            <div className="p-2.5 rounded-lg bg-base-200 text-primary text-xl shrink-0">
              {icon}
            </div>
            <div className="min-w-0">
              <h2 className="text-lg font-semibold text-base-content">
                {title}
              </h2>
              {description && (
                <p className="text-sm text-base-content/60">{description}</p>
              )}
            </div>
          </div>
          {comingSoon && (
            <span className="badge badge-ghost badge-sm shrink-0">
              Coming soon
            </span>
          )}
        </div>
        {children}
      </div>
    </section>
  );
};
