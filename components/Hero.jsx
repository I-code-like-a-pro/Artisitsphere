import Link from "next/link";
import styles from "../styles/hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.left}>
          <span className="badge">
            ⭐ BBC Music Award Recognition • Prototype Demo
          </span>

          <h1 className={styles.h1}>
            The Global Home for <span className={styles.gold}>Gospel Music</span>
          </h1>

          <p className={styles.p}>
            A premium, immersive platform to archive and share Brother Umoh
            Divine’s music — built with reverence, excellence, and world-class
            design standards.
          </p>

          <div className={styles.actions}>
            <Link className="btn btnPrimary" href="/music">
              Explore Music Library
            </Link>
            <Link className="btn" href="/about">
              About the Ministry
            </Link>
          </div>

          <p className={styles.note}>
            *Prototype concept demo — final content, media, and integrations will
            be completed after approval.
          </p>
        </div>

        <div className={styles.right}>
          <div className={styles.card}>
            <div className={styles.cardTop}>
              <div className={styles.label}>Featured Release</div>
              <div className={styles.tag}>Immersive • Clean • Premium</div>
            </div>
            <div className={styles.bigTitle}>Worship Archives Vol. 1</div>
            <div className={styles.muted}>
              Sample layout for album spotlight + quick play.
            </div>
            <div className={styles.line} />
            <div className={styles.stats}>
              <div>
                <div className={styles.statNum}>3</div>
                <div className={styles.statLabel}>Sample Tracks</div>
              </div>
              <div>
                <div className={styles.statNum}>Gospel</div>
                <div className={styles.statLabel}>Heritage Focus</div>
              </div>
              <div>
                <div className={styles.statNum}>HD</div>
                <div className={styles.statLabel}>Audio Ready</div>
              </div>
            </div>
          </div>

          <div className={styles.glow} />
        </div>
      </div>
    </section>
  );
}
