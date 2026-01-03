"use client";

import { useState } from "react";
import styles from "../styles/footer.module.css";

const footerSections = [
  {
    title: "mettä muse",
    links: ["About Us", "Stories", "Artisans", "Boutiques", "Contact Us", "EU Compliances Docs"],
  },
  {
    title: "QUICK LINKS",
    links: ["Orders & Shipping", "Join/Login as a Seller", "Payment & Pricing", "Return & Refunds", "FAQs", "Privacy Policy", "Terms & Conditions"],
  },
];

export default function Footer() {
  const [openSection, setOpenSection] = useState(null);

  const toggleSection = (index) => {
    setOpenSection(openSection === index ? null : index);
  };

  return (
    <footer className={styles.footer}>
      {/* TOP SECTION */}
      <div className={styles.top}>
        {/* NEWSLETTER */}
        <div className={styles.newsletter}>
          <h4>BE THE FIRST TO KNOW</h4>
          <p>Sign up for updates from mettä muse.</p>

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
            <span className={styles.flagIcon}>🇺🇸</span>
            <span>• USD</span>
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
        {/* Column 1 - mettä muse */}
        <div className={styles.column}>
          <button
            className={styles.columnHeader}
            onClick={() => toggleSection(0)}
          >
            <h4>mettä muse</h4>
            <svg
              className={`${styles.collapseIcon} ${openSection === 0 ? styles.open : ""}`}
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
          </button>
          <ul className={`${styles.links} ${openSection === 0 ? styles.linksOpen : ""}`}>
            {footerSections[0].links.map((link) => (
              <li key={link}><a href="#">{link}</a></li>
            ))}
          </ul>
        </div>

        {/* Column 2 - QUICK LINKS */}
        <div className={styles.column}>
          <button
            className={styles.columnHeader}
            onClick={() => toggleSection(1)}
          >
            <h4>QUICK LINKS</h4>
            <svg
              className={`${styles.collapseIcon} ${openSection === 1 ? styles.open : ""}`}
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
          </button>
          <ul className={`${styles.links} ${openSection === 1 ? styles.linksOpen : ""}`}>
            {footerSections[1].links.map((link) => (
              <li key={link}><a href="#">{link}</a></li>
            ))}
          </ul>
        </div>

        {/* Column 3 - FOLLOW US */}
        <div className={styles.column}>
          <button
            className={styles.columnHeader}
            onClick={() => toggleSection(2)}
          >
            <h4>FOLLOW US</h4>
            <svg
              className={`${styles.collapseIcon} ${openSection === 2 ? styles.open : ""}`}
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
          </button>
          <div className={`${styles.followContent} ${openSection === 2 ? styles.linksOpen : ""}`}>
            <div className={styles.social}>
              <a href="#" className={styles.socialIcon} aria-label="Instagram">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
              <a href="#" className={styles.socialIcon} aria-label="LinkedIn">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                  <rect x="2" y="9" width="4" height="12"></rect>
                  <circle cx="4" cy="4" r="2"></circle>
                </svg>
              </a>
            </div>

            <h4 className={styles.acceptsTitle}>mettä muse ACCEPTS</h4>
            <div className={styles.payments}>
              <span className={styles.paymentIcon}>
                <svg width="40" height="16" viewBox="0 0 40 16">
                  <text x="0" y="12" fontFamily="Arial" fontSize="10" fontWeight="bold" fill="#5F6368">G</text>
                  <text x="8" y="12" fontFamily="Arial" fontSize="10" fontWeight="bold" fill="#4285F4">P</text>
                  <text x="16" y="12" fontFamily="Arial" fontSize="10" fontWeight="bold" fill="#34A853">a</text>
                  <text x="23" y="12" fontFamily="Arial" fontSize="10" fontWeight="bold" fill="#FBBC05">y</text>
                </svg>
              </span>
              <span className={styles.paymentIcon}>
                <svg width="32" height="20" viewBox="0 0 32 20">
                  <circle cx="11" cy="10" r="8" fill="#EB001B" />
                  <circle cx="21" cy="10" r="8" fill="#F79E1B" />
                  <path d="M16 4a8 8 0 0 0 0 12 8 8 0 0 0 0-12z" fill="#FF5F00" />
                </svg>
              </span>
              <span className={styles.paymentIcon}>
                <svg width="45" height="16" viewBox="0 0 45 16">
                  <text x="0" y="12" fontFamily="Arial" fontSize="11" fontWeight="bold" fontStyle="italic" fill="#003087">Pay</text>
                  <text x="22" y="12" fontFamily="Arial" fontSize="11" fontWeight="bold" fontStyle="italic" fill="#009CDE">Pal</text>
                </svg>
              </span>
              <span className={styles.paymentIcon}>
                <svg width="32" height="20" viewBox="0 0 32 20">
                  <rect width="32" height="20" rx="2" fill="#006FCF" />
                  <text x="5" y="13" fontFamily="Arial" fontSize="8" fontWeight="bold" fill="#fff">AMEX</text>
                </svg>
              </span>
              <span className={styles.paymentIcon}>
                <svg width="36" height="16" viewBox="0 0 36 16">
                  <rect width="36" height="16" rx="2" fill="#000" />
                  <text x="5" y="11" fontFamily="Arial" fontSize="9" fill="#fff"> Pay</text>
                </svg>
              </span>
              <span className={styles.paymentIcon}>
                <svg width="36" height="16" viewBox="0 0 36 16">
                  <rect width="36" height="16" rx="2" fill="#5C2D91" />
                  <text x="6" y="11" fontFamily="Arial" fontSize="9" fill="#fff">Shop</text>
                </svg>
              </span>
            </div>
          </div>
        </div>
      </div>

      <p className={styles.copy}>
        Copyright © 2023 mettamuse. All rights reserved.
      </p>
    </footer>
  );
}
