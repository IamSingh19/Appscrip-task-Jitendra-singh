"use client";

import { useState } from "react";
import styles from "../styles/product.module.css";
import Filters from "./Filters";
import ProductCard from "./ProductCard";

export default function ProductGrid({ products }) {
  const [showFilter, setShowFilter] = useState(false);
  const [showSort, setShowSort] = useState(false);

  const [sortOption, setSortOption] = useState({
    label: "RECOMMENDED",
    value: "recommended",
  });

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
          <span>{products.length} ITEMS</span>
          <button onClick={() => setShowFilter(!showFilter)}>
            {showFilter ? "‹ HIDE FILTER" : "› SHOW FILTER"}
          </button>
        </div>

        <div className={styles.sortWrapper}>
          <button
            className={styles.sortButton}
            onClick={() => setShowSort(!showSort)}
          >
            {sortOption.label} ▾
          </button>

         {showSort && (
  <div className={styles.sortDropdown}>
    <div
      className={sortOption.value === "recommended" ? styles.active : ""}
      onClick={() => {
        setSortOption({ label: "RECOMMENDED", value: "recommended" });
        setShowSort(false);
      }}
    >
      ✓ RECOMMENDED
    </div>

    <div
      onClick={() => {
        setSortOption({ label: "NEWEST FIRST", value: "newest" });
        setShowSort(false);
      }}
    >
      NEWEST FIRST
    </div>

    <div
      onClick={() => {
        setSortOption({ label: "POPULAR", value: "popular" });
        setShowSort(false);
      }}
    >
      POPULAR
    </div>

    <div
      onClick={() => {
        setSortOption({ label: "PRICE : HIGH TO LOW", value: "high" });
        setShowSort(false);
      }}
    >
      PRICE : HIGH TO LOW
    </div>

    <div
      onClick={() => {
        setSortOption({ label: "PRICE : LOW TO HIGH", value: "low" });
        setShowSort(false);
      }}
    >
      PRICE : LOW TO HIGH
    </div>
  </div>
)}

        </div>
      </div>

      {/* CONTENT */}
      <div className={styles.content}>
        {showFilter && <Filters />}

        <div className={styles.grid}>
          {sortedProducts.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
