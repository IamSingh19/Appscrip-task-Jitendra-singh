"use client";

import { useState } from "react";
import styles from "../styles/product.module.css";

export default function ProductCard({ product }) {
  const [liked, setLiked] = useState(false);

  return (
    <div className={styles.card}>
      <div className={styles.imageWrapper}>
        <img src={product.image} alt={product.title} />
      </div>

      <div className={styles.cardInfo}>
        <div className={styles.cardRow}>
          <h3 className={styles.productName}>{product.title}</h3>
          <button
            className={styles.heartBtn}
            onClick={() => setLiked(!liked)}
            aria-label={liked ? "Remove from wishlist" : "Add to wishlist"}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill={liked ? "#e74c3c" : "none"}
              stroke={liked ? "#e74c3c" : "currentColor"}
              strokeWidth="1.5"
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </button>
        </div>
        <p className={styles.pricingText}>
          <a href="#" className={styles.pricingLink}>Sign in</a> or <a href="#" className={styles.pricingLink}>Create an account</a> to see pricing
        </p>
      </div>
    </div>
  );
}
