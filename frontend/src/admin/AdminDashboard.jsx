import React, { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/');
      return;
    }

    const fetchStats = async () => {
      try {
        const res = await fetch('/api/analytics', {
          headers: { Authorization: `Bearer ${user.token}` }
        });
        const data = await res.json();
        if (res.ok) {
          setStats(data);
        } else {
          if (res.status === 401) {
            navigate('/login');
          }
          setStats({ totalOrders: 0, totalProducts: 0, totalUsers: 0, totalRevenue: 0 });
        }
      } catch (error) {
        console.error(error);
      }
    };
    fetchStats();
  }, [user, navigate]);

  if (!user || user.role !== 'admin') return null;

  const cardStyle = {
    padding: '24px',
    background: '#FFFFFF',
    border: '1px solid #E5E7EB',
    borderRadius: '14px',
    boxShadow: '0 4px 16px rgba(17, 34, 56, 0.05)',
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    gap: '8px'
  };

  const numberStyle = {
    fontSize: '2.4rem',
    fontWeight: '700',
    color: '#112238'
  };

  return (
    <div style={{ padding: '10px 0', maxWidth: '1040px', margin: '0 auto' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '6px' }}>
        <img
          src="/OurShopLogo.png"
          alt="Logo"
          style={{
            height: '42px',
            width: '42px',
            borderRadius: '10px',
            objectFit: 'cover',
            boxShadow: '0 4px 14px rgba(17, 34, 56, 0.16)'
          }}
        />
        <h2 style={{ margin: 0, color: '#112238' }}>Admin Dashboard</h2>
      </div>
      <p style={{ color: '#64748B', marginBottom: '28px', fontSize: '1.05rem' }}>
        Welcome back, <span style={{ color: '#112238', fontWeight: 600 }}>{user?.name}</span>
      </p>

      {stats ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '20px' }}>
          <div style={cardStyle}>
            <h4 style={{ color: '#64748B', fontSize: '0.95rem', marginBottom: 0 }}>Total Orders</h4>
            <div style={numberStyle}>{stats.totalOrders}</div>
          </div>
          <div style={cardStyle}>
            <h4 style={{ color: '#64748B', fontSize: '0.95rem', marginBottom: 0 }}>Total Products</h4>
            <div style={numberStyle}>{stats.totalProducts}</div>
          </div>
          <div style={cardStyle}>
            <h4 style={{ color: '#64748B', fontSize: '0.95rem', marginBottom: 0 }}>Total Users</h4>
            <div style={numberStyle}>{stats.totalUsers}</div>
          </div>
          <div style={cardStyle}>
            <h4 style={{ color: '#64748B', fontSize: '0.95rem', marginBottom: 0 }}>Total Revenue</h4>
            <div style={numberStyle}>₹{Number(stats.totalRevenue).toFixed(2)}</div>
          </div>
        </div>
      ) : (
        <div style={{ textAlign: 'center', margin: '50px 0', color: '#F45A0A', fontWeight: 600 }}>Loading metrics...</div>
      )}

      <div className="surface-card" style={{ marginTop: '36px', padding: '28px' }}>
        <h3 style={{ marginBottom: '22px', color: '#112238' }}>Administrative Controls</h3>
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
          <button className="btn" onClick={() => navigate('/admin/add-product')}>+ Add Product</button>
          <button className="btn btn-secondary" onClick={() => navigate('/admin/products')}>📦 Manage Products</button>
          <button className="btn" onClick={() => navigate('/admin/orders')}>🚚 Manage Orders</button>
          <button className="btn btn-secondary" onClick={() => navigate('/admin/users')}>👥 Users Directory</button>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
