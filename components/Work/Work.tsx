import styles from "./Work.module.css";
import Header from "../Header/Header";

export function Work() {
  return (
    <main className={styles.page}>
    <Header />
      <section className={styles.intro}>
        <span className={styles.label}>Work</span>

        <h1>
          Things I&apos;ve built
          <br />
          and learned from.
        </h1>
      </section>

      <section className={styles.projects}>
        <article className={styles.project}>
          <div className={styles.projectInfo}>
            <span className={styles.number}>01</span>

            <div>
              <h2>Airbot Simulator</h2>
              <p>
                Robotics simulation environment built to develop
                and test Airbot without the physical hardware.
              </p>
            </div>

            <span className={styles.stack}>
              C++20 · ECS · CMake · ImGui · raylib
            </span>
          </div>

          <div className={styles.projectImage}>
            <img
              src="/projects/airbotsim.png"
              alt="Airbot Simulator"
            />
          </div>
        </article>
      </section>
    </main>
  );
}
