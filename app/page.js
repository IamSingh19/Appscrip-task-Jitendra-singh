import Header from "./components/Header";
import Footer from "./components/Footer";
import ProductGrid from "./components/ProductGrid";
import styles from "./styles/plp.module.css";

// Sample product data - in a real app this would come from an API
const products = [
  { id: 1, title: "PPXOC MILKYWAY DRESS BL...", image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=500&fit=crop", price: 150 },
  { id: 2, title: "PPXOC MILKYWAY DRESS PI...", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=500&fit=crop", price: 120 },
  { id: 3, title: "PRODUCT NAME", image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=400&h=500&fit=crop", price: 200 },
  { id: 4, title: "PRODUCT NAME", image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&h=500&fit=crop", price: 180 },
  { id: 5, title: "PRODUCT NAME", image: "https://images.unsplash.com/photo-1547949003-9792a18a2601?w=400&h=500&fit=crop", price: 90 },
  { id: 6, title: "PRODUCT NAME", image: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=400&h=500&fit=crop", price: 250 },
  { id: 7, title: "PRODUCT NAME", image: "https://images.unsplash.com/photo-1491637639811-60e2756cc1c7?w=400&h=500&fit=crop", price: 175 },
  { id: 8, title: "PRODUCT NAME", image: "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?w=400&h=500&fit=crop", price: 135 },
  { id: 9, title: "PRODUCT NAME", image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=500&fit=crop", price: 160 },
  { id: 10, title: "PRODUCT NAME", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=500&fit=crop", price: 145 },
  { id: 11, title: "PRODUCT NAME", image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=400&h=500&fit=crop", price: 195 },
  { id: 12, title: "PRODUCT NAME", image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&h=500&fit=crop", price: 220 },
];

export default function Page() {
  return (
    <div className={styles.page}>
      <Header />

      {/* BREADCRUMB */}
      <div className={styles.breadcrumbWrapper}>
        <p className={styles.breadcrumb}>HOME | SHOP</p>
      </div>

      {/* PAGE TITLE */}
      <div className={styles.titleSection}>
        <h1 className={styles.title}>DISCOVER OUR PRODUCTS</h1>
        <p className={styles.desc}>
          Lorem ipsum dolor sit amet consectetur. Amet est posuere rhoncus
          scelerisque. Dolor integer scelerisque nibh amet mi ut elementum dolor.
        </p>
      </div>

      <hr className={styles.separator} />

      {/* PRODUCT GRID */}
      <ProductGrid products={products} />

      <Footer />
    </div>
  );
}
