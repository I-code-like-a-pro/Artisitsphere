import Link from "next/link";
import styles from "../styles/albumcard.module.css";

export default function AlbumCard({ album }) {
  return (
    <Link href={`/music/${album.slug}`} className={styles.card}>
      <div className={styles.coverWrap}>
        <div
          className={styles.cover}
          style={{ backgroundImage: `url(${album.cover})` }}
          aria-label={`${album.title} cover`}
        />
      </div>
      <div className={styles.meta}>
        <div className={styles.title}>{album.title}</div>
        <div className={styles.sub}>
          {album.year} • {album.tracks.length} track(s)
        </div>
      </div>
    </Link>
  );
}
