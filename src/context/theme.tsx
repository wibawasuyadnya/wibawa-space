import { createContext, useEffect, useState, ReactNode } from 'react';

type ThemeContextValue = [{ themeName: string; toggleTheme: () => void }];

export const ThemeContext = createContext<ThemeContextValue>([
  { themeName: 'light', toggleTheme: () => {} },
]);

interface ThemeProviderProps {
  children: ReactNode;
}

export const ThemeProvider = ({ children }: ThemeProviderProps) => {
  const [themeName, setThemeName] = useState<string>("light");

  useEffect(() => {
    const darkMediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    setThemeName(darkMediaQuery.matches ? "dark" : "light");
    darkMediaQuery.addEventListener("change", (e: MediaQueryListEvent) => {
      setThemeName(e.matches ? "dark" : "light");
    });
  }, []);

  const toggleTheme = (): void => {
    const name = themeName === "dark" ? "light" : "dark";
    localStorage.setItem("themeName", name);
    setThemeName(name);
  };

  return (
    <ThemeContext.Provider value={[{ themeName, toggleTheme }]}>
      <div className={`transition-colors duration-500 bg-${themeName}`}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
};
