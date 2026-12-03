import React, { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const AddProduct = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '', description: '', price: '', category: '', stock: ''
  });
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/');
    }
  }, [user, navigate]);

  if (!user || user.role !== 'admin') return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!image) return alert('Please select an image');

    setLoading(true);
    const data = new FormData();
    data.append('name', formData.name);
    data.append('description', formData.description);
    data.append('price', formData.price);
    data.append('category', formData.category);
    data.append('stock', formData.stock);
    data.append('image', image);

    try {
      const res = await fetch('/api/products', {
        method: 'POST',
        headers: { Authorization: `Bearer ${user.token}` },
        body: data
      });
      const responseData = await res.json();

      if (res.ok) {
        alert('Product created successfully with Cloudinary Image URL!');
        navigate('/shop');
      } else {
        alert(responseData.message || 'Error creating product');
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="surface-card" style={{ maxWidth: '600px', margin: '30px auto', padding: '36px' }}>
      <h2 style={{ color: '#112238', marginBottom: '20px' }}>Add New Product</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <input
          type="text" placeholder="Product Name" required
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          style={inputStyle}
        />
        <textarea
          placeholder="Description" required rows="4"
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          style={inputStyle}
        />
        <input
          type="number" step="0.01" placeholder="Price" required
          onChange={(e) => setFormData({ ...formData, price: e.target.value })}
          style={inputStyle}
        />
        <input
          type="text" placeholder="Category" required
          onChange={(e) => setFormData({ ...formData, category: e.target.value })}
          style={inputStyle}
        />
        <input
          type="number" placeholder="Stock Quantity" required
          onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
          style={inputStyle}
        />

        <div style={{ padding: '16px', border: '1.5px dashed #F45A0A', borderRadius: '10px', background: '#F1F3F5' }}>
          <label style={{ display: 'block', marginBottom: '10px', color: '#112238', fontWeight: 600 }}>Upload Product Image (Cloudinary)</label>
          <input
            type="file" accept="image/*" required
            onChange={(e) => setImage(e.target.files[0])}
            style={{ color: '#64748B' }}
          />
        </div>

        <button type="submit" disabled={loading} className="btn" style={{ marginTop: '10px' }}>
          {loading ? 'Uploading & Creating...' : 'Publish Product'}
        </button>
      </form>
    </div>
  );
};

const inputStyle = {
  padding: '13px',
  background: '#F1F3F5',
  border: '1px solid #E5E7EB',
  borderRadius: '8px',
  color: '#112238',
  fontSize: '15px',
  outline: 'none'
};

export default AddProduct;
