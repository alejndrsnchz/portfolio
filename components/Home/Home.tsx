import styles from './Home.module.css'
import Header from '../Header/Header'

export default function Home() {
    return (
   <main className={styles.main}>
      <Header/>
      <section className={styles.hero}>
        <p className={styles.label}>Software Dev</p>

        <h1 className={styles.title}>
          I build software, interfaces,
          <br />
          and things I find interesting.
        </h1>
      </section>
    </main>
    );
}
