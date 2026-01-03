import styles from "./styles/plp.module.css";

const products = Array.from({ length: 12 }).map((_, i) => ({
  id: i + 1,
  name: "PRODUCT NAME",
}));

export default function Page() {
  return (
    <div className={styles.page}>
      {/* TOP BLACK STRIP */}
      <div className={styles.topStrip}>
        Lorem ipsum dolor &nbsp; | &nbsp; Lorem ipsum dolor
      </div>

      {/* HEADER */}
      <header className={styles.header}>
        <div className={styles.logo}>LOGO</div>
        <div className={styles.headerIcons}>
          🔍 ♡ 🛒 👤 ENG ▾
        </div>
      </header>

      {/* NAVIGATION (DESKTOP ONLY) */}
      <nav className={styles.nav}>
        <span>SHOP</span>
        <span>SKILLS</span>
        <span>STORIES</span>
        <span>ABOUT</span>
        <span>CONTACT US</span>
      </nav>

      {/* BREADCRUMB (VISIBLE ON ALL SCREENS) */}
      <div className={styles.breadcrumbWrapper}>
        <p className={styles.breadcrumb}>HOME | SHOP</p>
      </div>

      {/* PAGE TITLE */}
      <h1 className={styles.title}>DISCOVER OUR PRODUCTS</h1>
      <p className={styles.desc}>
        Lorem ipsum dolor sit amet consectetur. Amet est posuere rhoncus
        scelerisque. Dolor integer scelerisque nibh amet mi ut elementum dolor.
      </p>

      {/* FILTER BAR */}
      <div className={styles.filterBar}>
        <span>FILTER</span>
        <span>RECOMMENDED ▾</span>
      </div>

      {/* PRODUCT GRID */}
      <section className={styles.grid}>
        {products.map((p) => (
          <div key={p.id} className={styles.card}>
            <div className={styles.image}>
              <svg
                viewBox="0 0 300 400"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <rect width="300" height="400" fill="#f2f2f2" />
                <text
                  x="50%"
                  y="50%"
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill="#999"
                  fontSize="16"
                  fontFamily="Arial"
                >
                  PRODUCT IMAGE
                </text>
              </svg>
            </div>

            <div className={styles.cardRow}>
              <p className={styles.name}>{p.name}</p>
              <span className={styles.heart}>♡</span>
            </div>

            <p className={styles.price}>
              Sign in or Create an account to see pricing
            </p>
          </div>
        ))}
      </section>

      {/* FOOTER */}
      <footer className={styles.footer}>
        <div className={styles.footerTop}>
          <div>
            <h4>BE THE FIRST TO KNOW</h4>
            <p>Sign up for updates from metta muse.</p>
            <input placeholder="Enter your e-mail..." />
            <button>SUBSCRIBE</button>
          </div>

          <div>
            <h4>CONTACT US</h4>
            <p>+44 221 133 5360</p>
            <p>customercare@mettamuse.com</p>
            <h4>CURRENCY</h4>
            <p>USD</p>
          </div>
        </div>

        <div className={styles.footerBottom}>
          <div>
            <h4>mettä muse</h4>
            <p>About Us</p>
            <p>Stories</p>
            <p>Artisans</p>
            <p>Boutiques</p>
          </div>

          <div>
            <h4>QUICK LINKS</h4>
            <p>Orders & Shipping</p>
            <p>Payment & Pricing</p>
            <p>Returns & Refunds</p>
          </div>

          <div>
            <h4>FOLLOW US</h4>
            <p>Instagram</p>
            <p>LinkedIn</p>
            <h4>mettä muse ACCEPTS</h4>
            <p>GPay · Visa · PayPal · Amex</p>
          </div>
        </div>

        <p className={styles.copy}>© 2023 mettamuse. All rights reserved.</p>
      </footer>
    </div>
  );
}
