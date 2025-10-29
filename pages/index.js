import Head from 'next/head';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import ProductGrid from '../components/ProductGrid';
import Footer from '../components/Footer';
import SortOptions from '../components/Sortoptions';


import styles from '../styles/Home.module.css';



export async function getServerSideProps() {
  const res = await fetch('https://fakestoreapi.com/products');
  const products = await res.json();
    const extraProduct = {
    id: 999,
    title: 'Duckky Teddy',
    image: 'DuckkyTeddy.jpg', // ✅ public folder లో ఉన్న image
  };


  return { props: { products } };
}

export default function Home({ products }) {
  return (
    <>
       <Head>
        <title>DISCOVER OUR PRODUCTS</title>
        <meta name="description" content="PLP SSR demo by Rahim" />
       {/* ✅ JSON-LD schema for LeatherBag */}
<script type="application/ld+json">
  {`
    {
      "@context": "https://schema.org",
      "@type": "Product",
      "name": "Leather Keychain",
      "image": "https://yourdomain.com/LeatherBag.jpg",
      "description": "Premium leather keychain with elegant finish",
      "sku": "LK-002",
      "brand": {
        "@type": "Brand",
        "name": "KeyCraft"
      },
      "offers": {
        "@type": "Offer",
        "priceCurrency": "INR",
        "price": "299",
        "availability": "https://schema.org/InStock"
      }
    }
  `}
</script>


      </Head>

      <Header />

      {/* DISCOVER heading page లో చూపించడానికి */}
      <h1 className={styles.heading}>DISCOVER OUR PRODUCTS</h1>

      <main className={styles.main}>
        <Sidebar />
        <div className={styles.content}>
          <SortOptions />
         <ProductGrid products={products} /> {/* ✅ Correct usage */}

        </div>
      </main>

      <Footer />

    </>
  );
}