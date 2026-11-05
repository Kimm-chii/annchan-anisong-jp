import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

const readIsDark = () => document.documentElement.classList.contains("dark");

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(readIsDark);

  // The desktop and phone toggles stay in sync by watching the class on <html>
  useEffect(() => {
    const observer = new MutationObserver(() => setIsDark(readIsDark()));
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => {
    const next = !readIsDark();
    document.documentElement.classList.toggle("dark", next);
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", next ? "#0f172a" : "#fffdf5");
    try {
      localStorage.theme = next ? "dark" : "light";
    } catch {
      // Private windows can block storage; the toggle still works for this visit
    }
  };

  return (
    <button
      onClick={toggleTheme}
      className="p-2.5 rounded-full bg-pink-100 dark:bg-purple-900/40 text-berry dark:text-purple-400 hover:bg-pink-200 dark:hover:bg-purple-800/60 transition-colors shadow-sm"
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
    >
      {isDark ? <Sun size={20} /> : <Moon size={20} />}
    </button>
  );
}
