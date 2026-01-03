import styles from "../styles/filters.module.css";

export default function Filters() {
  return (
    <aside className={styles.filters}>
      {[
        "CUSTOMIZABLE",
        "IDEAL FOR",
        "OCCASION",
        "WORK",
        "FABRIC",
        "SEGMENT",
        "PATTERN",
      ].map((item) => (
        <div key={item} className={styles.filterItem}>
          {item}
        </div>
      ))}
    </aside>
  );
}
