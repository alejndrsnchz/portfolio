"use client";

import { useState } from "react";
import styles from "./ThemeToggle.module.css";

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);

  function toggleTheme() {
    const theme = isDark ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    setIsDark(theme === "dark");
  }

  return (
    <button
      aria-label={`Cambiar a tema ${isDark ? "claro" : "oscuro"}`}
      aria-pressed={isDark}
      className={styles.toggle}
      onClick={toggleTheme}
      title={`Cambiar a tema ${isDark ? "claro" : "oscuro"}`}
      type="button"
    >
      <span aria-hidden="true">{isDark ? "☀" : "☾"}</span>
    </button>
  );
}
