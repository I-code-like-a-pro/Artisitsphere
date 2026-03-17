import styles from "../styles/footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer} id="contact">
      <div className="container">
        <div className={styles.grid}>
          <div>
            <div className={styles.title}>Divnemusic.com</div>
            <p className={styles.text}>
              Prototype concept demo. Final content, branding, and media will be
              finalized after approval and access to official materials.
            </p>
          </div>

          <div>
            <div className={styles.title}>Contact</div>
            <p className={styles.text}>
              NetSol Services — Web Design & Development<br />
              Email: ryjacksteve@gmail.com<br />
              WhatsApp: +234 8164719548
            </p>
          </div>
        </div>

        <div className={styles.bottom}>
          <span>© {new Date().getFullYear()} NetSol Services</span>
          <span className={styles.muted}>Prototype Demo</span>
        </div>
      </div>
    </footer>
  );
}
