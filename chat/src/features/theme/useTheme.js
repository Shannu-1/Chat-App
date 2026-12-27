import { useEffect, useState } from "react";

export function useTheme() {
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem("nexora-theme") !== "light");

  useEffect(() => {
    localStorage.setItem("nexora-theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  return [darkMode, () => setDarkMode((value) => !value)];
}
