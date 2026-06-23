import { useEffect, useState } from "react";
import { setStoredTheme, getStoredTheme, type Theme } from "../lib/theme/theme.storage";
import { applyTheme } from "../lib/theme/theme";
import ThemeContext from "./ThemeContext";

export default function ThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [theme, setThemeState] = useState<Theme>(getStoredTheme);

  function setTheme(theme: Theme) {
    setThemeState(theme);
    setStoredTheme(theme);
    applyTheme(theme);
  }

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}