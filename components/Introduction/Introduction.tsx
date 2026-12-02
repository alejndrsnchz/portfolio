import styles from "./Introduction.module.css";

export default function Introduction() {
  return (
    <section className={styles.section} id="introduccion">
      <h2 className={styles.title}>Introducción</h2>
      <p>
        Este cuaderno digital reúne los conceptos fundamentales de las
        estructuras algorítmicas y las funciones. Presenta sus características,
        formas de diseño y aplicaciones para apoyar el análisis y la solución de
        problemas mediante algoritmos.
      </p>
      <p>
        En la primera sección se estudian las estructuras secuenciales,
        alternativas y repetitivas, además del uso de funciones. Los temas se
        acompañan de ejemplos y pseudocódigo en PSeInt para relacionar los
        conceptos con su aplicación práctica.
      </p>
    </section>
  );
}
