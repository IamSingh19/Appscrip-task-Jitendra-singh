import styles from "../styles/product.module.css";

export default function ProductCard({ product }) {
  return (
    <div className={styles.card}>
      <img src={product.image} alt={product.title} />
      <h3>{product.title}</h3>
      <p>Sign in or Create an account to see pricing</p>
    </div>
  );
}
