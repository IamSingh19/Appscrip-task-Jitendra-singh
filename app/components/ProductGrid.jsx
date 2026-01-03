"use client";

import { useState } from "react";
import styles from "../styles/product.module.css";
import Filters from "./Filters";
import ProductCard from "./ProductCard";

const sortOptions = [
  { label: "RECOMMENDED", value: "recommended" },
  { label: "NEWEST FIRST", value: "newest" },
  { label: "POPULAR", value: "popular" },
  { label: "PRICE : HIGH TO LOW", value: "high" },
  { label: "PRICE : LOW TO HIGH", value: "low" },
];

export default function ProductGrid({ products }) {
  const [showFilter, setShowFilter] = useState(true);
  const [showSort, setShowSort] = useState(false);
  const [sortOption, setSortOption] = useState(sortOptions[0]);

  const sortedProducts = [...products].sort((a, b) => {
    if (sortOption.value === "low") return a.price - b.price;
    if (sortOption.value === "high") return b.price - a.price;
    return 0;
  });

  return (
    <section className={styles.wrapper}>
      {/* TOP BAR */}
      <div className={styles.topBar}>
        <div className={styles.left}>
          <span className={styles.itemCount}>{products.length} ITEMS</span>
          <button
            className={styles.filterToggle}
            onClick={() => setShowFilter(!showFilter)}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className={showFilter ? styles.arrowLeft : styles.arrowRight}
            >
              <polyline points="15 18 9 12 15 6" />
            </svg>
            {showFilter ? "HIDE FILTER" : "SHOW FILTER"}
          </button>
        </div>

        {/* Mobile Filter Button */}
        <button className={styles.mobileFilterBtn}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="4" y1="21" x2="4" y2="14" />
            <line x1="4" y1="10" x2="4" y2="3" />
            <line x1="12" y1="21" x2="12" y2="12" />
            <line x1="12" y1="8" x2="12" y2="3" />
            <line x1="20" y1="21" x2="20" y2="16" />
            <line x1="20" y1="12" x2="20" y2="3" />
            <line x1="1" y1="14" x2="7" y2="14" />
            <line x1="9" y1="8" x2="15" y2="8" />
            <line x1="17" y1="16" x2="23" y2="16" />
          </svg>
          FILTER
        </button>

        <div className={styles.sortWrapper}>
          <button
            className={styles.sortButton}
            onClick={() => setShowSort(!showSort)}
          >
            {sortOption.label}
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className={showSort ? styles.sortArrowUp : ""}
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>

          {showSort && (
            <div className={styles.sortDropdown}>
              {sortOptions.map((opt) => (
                <div
                  key={opt.value}
                  className={`${styles.sortOption} ${sortOption.value === opt.value ? styles.active : ""
                    }`}
                  onClick={() => {
                    setSortOption(opt);
                    setShowSort(false);
                  }}
                >
                  <span className={styles.checkmark}>
                    {sortOption.value === opt.value && (
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    )}
                  </span>
                  {opt.label}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* CONTENT */}
      <div className={styles.content}>
        {showFilter && <Filters />}

        <div className={`${styles.grid} ${!showFilter ? styles.gridFull : ""}`}>
          {sortedProducts.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
