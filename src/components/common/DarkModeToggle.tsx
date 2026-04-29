import { useEffect } from "react";
import { FaMoon, FaSun } from "react-icons/fa";
import { useDealership } from "../../hooks/useDealership";

export function DarkModeToggle() {
  const { darkMode, setDarkMode } = useDealership();

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  return (
    <button
      className="fixed bottom-5 right-5 z-40 rounded-full bg-cyan-500 p-3 text-slate-950 shadow-lg ring-2 ring-white/50"
      onClick={() => setDarkMode(!darkMode)}
      aria-label="Toggle dark mode"
    >
      {darkMode ? <FaSun /> : <FaMoon />}
    </button>
  );
}
