import styles from "../styles/section.module.css";

export default function Section({ title, subtitle, children }) {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.head}>
          <div>
            <h2 className={styles.title}>{title}</h2>
            {subtitle ? <p className={styles.sub}>{subtitle}</p> : null}
          </div>
        </div>
        {children}
      </div>
    </section>
  );
}
