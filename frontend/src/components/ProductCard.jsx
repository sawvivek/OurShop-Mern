import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/product.css';

const ProductCard = ({ product }) => {
  return (
    <div className="product-card">
      {product.stock > 0 && product.stock <= 10 && (
        <span className="product-badge">Limited Stock</span>
      )}
      <img src={product.imageUrl} alt={product.name} className="product-image" />
      <div className="product-info">
        <div>
          {product.category && (
            <span className="product-category-tag">{product.category}</span>
          )}
          <h3>{product.name}</h3>
          {product.description && (
            <p className="product-desc-snippet">{product.description}</p>
          )}
          <p className="price">₹{Number(product.price).toFixed(2)}</p>
        </div>
        <Link to={`/product/${product._id}`} className="btn">View Details</Link>
      </div>
    </div>
  );
};

export default ProductCard;
