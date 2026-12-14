"use client";

import { useState, useEffect } from "react";
import { Sun, Moon } from "lucide-react";
import styles from "./ThemeToggle.module.css";

type Theme = "dark" | "light";

export default function ThemeToggle({ locale = "es" }: { locale?: "es" | "en" }) {
  // Always start with "dark" to match SSR output
  const [theme, setTheme] = useState<Theme>("dark");

  // Read saved theme only after hydration
  useEffect(() => {
    const saved = localStorage.getItem("theme") as Theme | null;
    const initial: Theme =
      saved === "dark" || saved === "light"
        ? saved
        : window.matchMedia("(prefers-color-scheme: light)").matches
          ? "light"
          : "dark";

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTheme(initial);
    document.documentElement.setAttribute("data-theme", initial);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
  };

  const label = locale === "en"
    ? `Switch to ${theme === "dark" ? "light" : "dark"} mode`
    : `Cambiar a modo ${theme === "dark" ? "claro" : "oscuro"}`;
  return (
    <button
      onClick={toggleTheme}
      className={styles.toggle}
      aria-label={label}
      title={label}
    >
      {theme === "dark" ? (
        <Moon className={styles.icon} size={16} aria-hidden="true" />
      ) : (
        <Sun className={styles.icon} size={16} aria-hidden="true" />
      )}
    </button>
  );
}
