"use client";

import Link from "next/link";
import { useState } from "react";
import ThemeToggle from "@/components/ThemeToggle/ThemeToggle";
import { sectionLinks } from "@/components/StudySection/sectionLinks";
import styles from "./Header.module.css";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        aria-controls="side-navigation"
        aria-expanded={isOpen}
        aria-label={isOpen ? "Cerrar navegación" : "Abrir navegación"}
        className={styles.menuButton}
        onClick={() => setIsOpen(!isOpen)}
        type="button"
      >
        <span aria-hidden="true">{isOpen ? "×" : "☰"}</span>
      </button>
      <aside
        className={`${styles.sidebar} ${isOpen ? styles.open : ""}`}
        id="side-navigation"
      >
        <nav aria-label="Navegación principal" className={styles.nav}>
          <Link
            className={styles.link}
            href="/Cover"
            onClick={() => setIsOpen(false)}
          >
            Inicio
          </Link>
          {sectionLinks.map((section) => (
            <Link
              className={styles.link}
              href={`/Cover#${section.id}`}
              key={section.id}
              onClick={() => setIsOpen(false)}
            >
              {section.title}
            </Link>
          ))}
        </nav>
        <div className={styles.theme}>
          <ThemeToggle />
        </div>
      </aside>
    </>
  );
}
