import { useState, useEffect } from "react";

export default function useDarkMode() {
  const [darkMode, setDarkMode] = useState(false);

  const toggleTheme = () => setDarkMode(prev => !prev);

  useEffect(() => {
    document.body.className = darkMode ? "dark" : "";
    console.log("Theme changed:", darkMode ? "Dark" : "Light");
  }, [darkMode]);

  return [darkMode, toggleTheme];
}
