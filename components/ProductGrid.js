import styles from '../styles/Home.module.css';

// const mockProducts = [
//   { id: 1, title: 'Leather Keychain', image: '/LeatherBag.jpg' },
//   { id: 2, title: 'Crochet Dinosaur', image: '/dino.jpg' },
//   { id: 3, title: 'Baseball Cap', image: '/cap.jpg' },
//   { id: 4, title: 'Black Backpack', image: '/backpack.jpg' },
//   { id: 5, title: 'Backpack Rear View', image: '/backpack-back.jpg' },
//   { id: 6, title: 'Woven Handbag', image: '/handbag.jpg' },
// ];

export default function ProductGrid({ products }) { // ✅ Capitalized name
  return (
    <section className={styles.grid}>
      {products.map((product) => (
        <div key={product.id} className={styles.card}>
          <img src={product.image} alt={product.title} /> {/* ✅ image already full URL */}
          <h2>{product.title}</h2>
          <p>Sign in or Create an account to see pricing</p>
          <span>♡</span>
        </div>
      ))}
    </section>
  );
}