import styles from "../styles/footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      {/* TOP SECTION */}
      <div className={styles.top}>
        {/* NEWSLETTER */}
        <div className={styles.newsletter}>
          <h4>BE THE FIRST TO KNOW</h4>
          <p>Sign up for updates from metta muse.</p>

          <div className={styles.subscribe}>
            <input type="email" placeholder="Enter your e-mail..." />
            <button>SUBSCRIBE</button>
          </div>
        </div>

        {/* CONTACT + CURRENCY */}
        <div className={styles.contact}>
          <h4>CONTACT US</h4>
          <p>+44 221 133 5360</p>
          <p>customercare@mettamuse.com</p>

          <h4 className={styles.currencyTitle}>CURRENCY</h4>
          <div className={styles.currency}>
            <span className={styles.flag}>US</span>
            <span>USD</span>
          </div>

          <small className={styles.currencyNote}>
            Transactions will be completed in Euros and a currency reference is
            available on hover.
          </small>
        </div>
      </div>

      <hr className={styles.divider} />

     {/* BOTTOM SECTION */}
<div className={styles.bottom}>
  {/* COLUMN 1 */}
  <div>
    <h4>mettä muse</h4>
    <ul>
      <li>About Us</li>
      <li>Stories</li>
      <li>Artisans</li>
      <li>Boutiques</li>
      <li>Contact Us</li>
      <li>EU Compliances Docs</li>
    </ul>
  </div>

  {/* COLUMN 2 */}
  <div>
    <h4>QUICK LINKS</h4>
    <ul>
      <li>Orders & Shipping</li>
      <li>Join/Login as a Seller</li>
      <li>Payment & Pricing</li>
      <li>Return & Refunds</li>
      <li>FAQs</li>
      <li>Privacy Policy</li>
      <li>Terms & Conditions</li>
    </ul>
  </div>

  {/* COLUMN 3 */}
  <div className={styles.socialColumn}>
    <h4>FOLLOW US</h4>
    <div className={styles.social}>
      <span className={styles.socialIcon}>IG</span>
      <span className={styles.socialIcon}>IN</span>
    </div>

    <h4 className={styles.acceptsTitle}>mettä muse ACCEPTS</h4>
    <div className={styles.payments}>
      <span className={styles.payment}>GPay</span>
      <span className={styles.payment}>Master</span>
      <span className={styles.payment}>PayPal</span>
      <span className={styles.payment}>AMEX</span>
      <span className={styles.payment}>Apple Pay</span>
    </div>
  </div>
</div>


      <p className={styles.copy}>
        Copyright © 2023 mettamuse. All rights reserved.
      </p>
    </footer>
  );
}
