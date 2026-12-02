import Link from "next/link";
import { sectionLinks } from "@/components/StudySection/sectionLinks";
import styles from "./TableOfContents.module.css";

export default function TableOfContents() {
  return (
    <nav aria-label="Índice del cuaderno" className={styles.index} id="indice">
      <h2 className={styles.title}>Índice</h2>
      <ol className={styles.list}>
        {sectionLinks.map((section) => (
          <li key={section.id}>
            <Link href={`/Cover#${section.id}`}>{section.title}</Link>
          </li>
        ))}
      </ol>
    </nav>
  );
}
