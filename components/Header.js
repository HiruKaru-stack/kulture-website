// components/Header.js
import Link from "next/link";
import styles from "./Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        {/* Rotating Kulture word, placed top-left and slightly down */}
        <Link href="/" className={styles.brandLink}>
          <span className={styles.rotatingText}>Kulture</span>
        </Link>

        {/* Centered navigation */}
        <nav className={styles.nav}>
          <Link href="/" className={styles.link}>Home</Link>
          <Link href="/about" className={styles.link}>About</Link>
          <Link href="/blog" className={styles.link}>Blog</Link>
          <Link href="/contact" className={styles.link}>Contact</Link>
        </nav>
      </div>
    </header>
  );
}
