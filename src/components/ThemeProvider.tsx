import { useEffect } from "react";
import { useSettingsStore } from "../stores/settings.store";

export const ThemeProvider = () => {
  const theme = useSettingsStore((s) => s.theme);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  return null;
};
