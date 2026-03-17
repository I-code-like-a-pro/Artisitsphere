import Link from "next/link";
import styles from "../styles/header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link href="/" className={styles.brand}>
          <span className={styles.dot} />
          <span>
            <strong>Divinemusic</strong>
            <span className={styles.sub}>Prototype Demo</span>
          </span>
        </Link>

        <nav className={styles.nav}>
          <Link href="/music" className={styles.navLink}>Music</Link>
          <Link href="/about" className={styles.navLink}>About</Link>
          <a className={`${styles.navLink} ${styles.cta}`} href="#contact">
            Request Access
          </a>
        </nav>
      </div>
    </header>
  );
}
