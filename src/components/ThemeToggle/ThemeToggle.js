import { useState, useEffect } from "react";
import { FaSun, FaMoon } from "react-icons/fa";
import "./theme-toggle.css";

export default function ThemeToggle() {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <button 
      className={`theme-toggle ${theme}`} 
      onClick={toggleTheme} 
      aria-label="Toggle theme"
    >
      <div className="orbit">
        <FaSun className="icon sun" />
        <FaMoon className="icon moon" />
      </div>
    </button>
  );
}
