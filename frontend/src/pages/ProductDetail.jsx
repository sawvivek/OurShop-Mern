import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/cartSlice';
import '../styles/product.css';

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`/api/products/${id}`);
        const data = await res.json();
        if (res.ok && data && data._id) {
          setProduct(data);
        } else {
          setProduct(null);
        }
      } catch (error) {
        console.error(error);
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    if (product) {
      dispatch(addToCart({
        productId: product._id,
        name: product.name,
        price: product.price,
        imageUrl: product.imageUrl,
        qty: 1
      }));
      alert('Successfully added to your cart!');
    }
  };

  if (loading) return <div style={{ textAlign: 'center', margin: '100px', color: '#F45A0A', fontWeight: 600 }}>Loading Product...</div>;
  if (!product) {
    return (
      <div className="surface-card" style={{ maxWidth: '520px', margin: '80px auto', padding: '40px', textAlign: 'center' }}>
        <h3 style={{ color: '#dc2626', marginBottom: '12px' }}>Product Not Found</h3>
        <p style={{ color: '#64748B', marginBottom: '24px' }}>The requested item could not be located.</p>
        <Link to="/shop" className="btn">Back to Shop</Link>
      </div>
    );
  }

  return (
    <div className="product-detail-wrapper" style={{ maxWidth: '1200px', margin: '0 auto', padding: '10px 0' }}>
      {/* Breadcrumb Navigation */}
      <div style={{ color: '#64748B', marginBottom: '20px', fontSize: '0.95rem' }}>
        <Link to="/" style={{ color: '#F45A0A', fontWeight: 600 }}>Home</Link> /{' '}
        <Link to="/shop" style={{ color: '#F45A0A', fontWeight: 600 }}>Shop</Link> / {product.category} /{' '}
        <span style={{ color: '#112238', fontWeight: 600 }}>{product.name}</span>
      </div>

      <div className="product-detail">
        {/* Left Side: Image */}
        <div className="detail-image-container">
          <img src={product.imageUrl} alt={product.name} className="detail-image" />
        </div>

        {/* Right Side: Information Block */}
        <div className="detail-info">
          <span className="product-category-tag">{product.category}</span>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '10px', color: '#112238' }}>{product.name}</h2>

          <p className="detail-price" style={{ fontSize: '2.2rem', margin: '12px 0' }}>₹{Number(product.price).toFixed(2)}</p>

          {/* Description */}
          <div style={{ marginBottom: '24px' }}>
            <h4 style={{ color: '#112238', marginBottom: '8px' }}>Product Description</h4>
            <p style={{ color: '#64748B', lineHeight: '1.8', marginBottom: 0 }}>{product.description}</p>
          </div>

          {/* Cart & Stock Actions */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <button onClick={handleAddToCart} className="btn" style={{ flexGrow: '1', padding: '16px', fontSize: '1.1rem' }}>
              Add to Shopping Cart
            </button>
          </div>

          <p style={{ marginTop: '18px', color: product.stock > 0 ? '#16a34a' : '#dc2626', fontWeight: '600', marginBottom: 0 }}>
            {product.stock > 0 ? `● In Stock (${product.stock} units available)` : `● Temporarily Out of Stock`}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
