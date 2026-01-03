import styles from "../styles/header.module.css";

export default function Header() {
  return (
    <>
      {/* BLACK ANNOUNCEMENT BAR */}
      <div className={styles.announcement}>
        <span>⚡ Lorem ipsum dolor</span>
        <span>⚡ Lorem ipsum dolor</span>
        <span>⚡ Lorem ipsum dolor</span>
      </div>

      {/* MAIN HEADER */}
      <header className={styles.header}>
        {/* LEFT SYMBOL */}
        <div className={styles.left}>
          <img
            src="/logo-symbol.svg"
            alt="Brand symbol"
            className={styles.symbol}
          />
        </div>

        {/* CENTER LOGO */}
        <div className={styles.logo}>LOGO</div>

        {/* RIGHT ICONS */}
        <div className={styles.right}>
          <span>🔍</span>
          <span>♡</span>
          <span>🛒</span>
          <span>👤</span>
          <span className={styles.lang}>
            ENG <span className={styles.arrow}>▾</span>
          </span>
        </div>
      </header>

      {/* NAVIGATION */}
      <nav className={styles.nav}>
        <a>SHOP</a>
        <a>SKILLS</a>
        <a>STORIES</a>
        <a>ABOUT</a>
        <a>CONTACT US</a>
      </nav>
    </>
  );
}
