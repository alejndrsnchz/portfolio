import Link from "next/link";
import styles from "./Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <Link href="/" className={styles.logo}>
        alejndr.snchz
      </Link>

      <nav className={styles.nav}>
        <Link href="/work">work</Link>
        <p className={styles.nav}> / </p>
        <Link href="/about">about</Link>
        <p className={styles.nav}> / </p>
        <Link href="/experiments">experiments</Link>
      </nav>
    </header>
  );
}
