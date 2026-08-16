import {
  TbPalette,
  TbReceipt2,
  TbBell,
  TbLanguage,
  TbUsers,
} from "react-icons/tb";
import { SettingsSection } from "../components/settings/SettingsSection";
import { ThemeToggle } from "../components/settings/ThemeToggle";

export const SettingsPage = () => {
  return (
    <div className="h-full overflow-y-auto no-scrollbar">
      <div className="container mx-auto max-w-3xl px-4 py-6">
        <div className="mb-6">
          <h1 className="text-2xl lg:text-3xl font-bold text-base-content">
            Settings
          </h1>
          <p className="text-sm text-base-content/60 mt-1">
            Manage how Mima Pos looks and behaves. More options coming soon.
          </p>
        </div>

        <div className="space-y-4">
          <SettingsSection
            icon={<TbPalette size={24} />}
            title="Appearance"
            description="Choose the theme for the whole application."
          >
            <ThemeToggle />
          </SettingsSection>

          <SettingsSection
            icon={<TbReceipt2 size={24} />}
            title="Invoices"
            description="Configure receipt format, tax and PDF settings."
            comingSoon
          >
            <p className="text-sm text-base-content/50">
              Invoice settings will be available soon.
            </p>
          </SettingsSection>

          <SettingsSection
            icon={<TbBell size={24} />}
            title="Notifications"
            description="Choose which alerts you receive."
            comingSoon
          >
            <p className="text-sm text-base-content/50">
              Notification settings will be available soon.
            </p>
          </SettingsSection>

          <SettingsSection
            icon={<TbLanguage size={24} />}
            title="Language & Region"
            description="Set the display language, currency and date format."
            comingSoon
          >
            <p className="text-sm text-base-content/50">
              Language and region settings will be available soon.
            </p>
          </SettingsSection>

          <SettingsSection
            icon={<TbUsers size={24} />}
            title="Team"
            description="Manage users and roles for your business."
            comingSoon
          >
            <p className="text-sm text-base-content/50">
              Team management will be available soon.
            </p>
          </SettingsSection>
        </div>
      </div>
    </div>
  );
};
