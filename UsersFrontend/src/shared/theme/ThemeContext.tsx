import { createContext } from "react";
import type { Theme } from "../lib/theme/theme.storage";

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType | null>(null);

export default ThemeContext

