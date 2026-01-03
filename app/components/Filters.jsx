"use client";

import { useState } from "react";
import styles from "../styles/filters.module.css";

const filterCategories = [
  { name: "CUSTOMIZABLE", expanded: false },
  {
    name: "IDEAL FOR",
    expanded: true,
    options: [
      { label: "Men", checked: false },
      { label: "Women", checked: false },
      { label: "Baby & Kids", checked: false },
    ],
  },
  { name: "OCCASION", expanded: false },
  { name: "WORK", expanded: false },
  { name: "FABRIC", expanded: false },
  { name: "SEGMENT", expanded: false },
  { name: "SUITABLE FOR", expanded: false },
  { name: "RAW MATERIALS", expanded: false },
  { name: "PATTERN", expanded: false },
];

export default function Filters() {
  const [categories, setCategories] = useState(filterCategories);

  const toggleCategory = (index) => {
    setCategories((prev) =>
      prev.map((cat, i) =>
        i === index ? { ...cat, expanded: !cat.expanded } : cat
      )
    );
  };

  const toggleOption = (catIndex, optIndex) => {
    setCategories((prev) =>
      prev.map((cat, i) =>
        i === catIndex
          ? {
            ...cat,
            options: cat.options.map((opt, j) =>
              j === optIndex ? { ...opt, checked: !opt.checked } : opt
            ),
          }
          : cat
      )
    );
  };

  const unselectAll = (catIndex) => {
    setCategories((prev) =>
      prev.map((cat, i) =>
        i === catIndex
          ? {
            ...cat,
            options: cat.options.map((opt) => ({ ...opt, checked: false })),
          }
          : cat
      )
    );
  };

  return (
    <aside className={styles.filters}>
      <div className={styles.filtersHeader}>
        <label className={styles.customizable}>
          <input type="checkbox" />
          <span>CUSTOMIZABLE</span>
        </label>
      </div>

      <hr className={styles.divider} />

      {categories.slice(1).map((cat, idx) => (
        <div key={cat.name} className={styles.category}>
          <button
            className={styles.categoryHeader}
            onClick={() => toggleCategory(idx + 1)}
          >
            <span>{cat.name}</span>
            <svg
              className={`${styles.arrow} ${cat.expanded ? styles.arrowUp : ""}`}
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>

          {cat.expanded && cat.options && (
            <div className={styles.options}>
              <button
                className={styles.unselectAll}
                onClick={() => unselectAll(idx + 1)}
              >
                Unselect all
              </button>
              {cat.options.map((opt, optIdx) => (
                <label key={opt.label} className={styles.option}>
                  <input
                    type="checkbox"
                    checked={opt.checked}
                    onChange={() => toggleOption(idx + 1, optIdx)}
                  />
                  <span>{opt.label}</span>
                </label>
              ))}
            </div>
          )}
        </div>
      ))}
    </aside>
  );
}
