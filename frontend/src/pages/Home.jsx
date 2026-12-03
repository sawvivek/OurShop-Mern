import React, { useEffect, useState } from 'react';
import HeroCarousel from '../components/HeroCarousel';
import ProductCard from '../components/ProductCard';
import '../styles/product.css';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch('/api/products');
        const data = await res.json();
        if (res.ok && Array.isArray(data)) {
          setProducts(data.slice(0, 4));
        } else {
          setProducts([]);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div className="home-container">
      <HeroCarousel />
      <h2 className="section-heading">Featured Products</h2>
      {loading ? (
        <div style={{ color: '#F45A0A', fontWeight: 600 }}>Loading featured products...</div>
      ) : products.length === 0 ? (
        <div className="surface-card" style={{ padding: '32px', textAlign: 'center', color: '#64748B' }}>
          No products available right now.
        </div>
      ) : (
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
