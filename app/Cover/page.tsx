import Image from "next/image";
import styles from "./page.module.css";
import BasicStructs from "@/components/BasicStructs/BasicStructs";
import AlternativeStructs from "@/components/AlternativeStructs/AlternativeStructs";
import RepetitiveStructs from "@/components/RepetitiveStructs/RepetitiveStructs";
import FunctionsSection from "@/components/FunctionsSection/FunctionsSection";
import Introduction from "@/components/Introduction/Introduction";
import TableOfContents from "@/components/TableOfContents/TableOfContents";

export default function Page() {
  return (
    <main className={styles.page}>
      <section className={styles.intro}>
        <h2 className={styles.description}>Cuaderno digital</h2>
        <h1 className={styles.title}> Estructuras de un algoritmo y funciones | Aplicaciones practicas </h1>
        <h2 className={styles.class}> Desarrollo Logico y Algoritmos</h2>
        <picture className={styles.banner}>
          <source
            media="(max-width: 700px)"
            srcSet="/images/banner-mobile.png"
          />
          <Image
            alt="Captura del proyecto Cuaderno Digital en el editor de código"
            height={243}
            src="/images/banner.png"
            width={970}
          />
        </picture>
        <div className={styles.dataContainer}>
            <p className={styles.data}> Alejandro Sanchez</p>
            <p className={styles.data}> 2026</p>
            <p className={styles.data}> 2EG715</p>
            <p className={styles.university}> Universidad Tecnologica de Panama </p>
      </div>  
      </section>
      <TableOfContents />
      <Introduction />
      <BasicStructs />
      <AlternativeStructs />
      <RepetitiveStructs />
      <FunctionsSection />
    </main>
  );
}
