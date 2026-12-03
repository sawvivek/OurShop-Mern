import React, { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const Profile = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    const fetchMyOrders = async () => {
      try {
        const res = await fetch('/api/orders/myorders', {
          headers: { Authorization: `Bearer ${user.token}` }
        });
        const data = await res.json();
        if (res.ok) {
          setOrders(Array.isArray(data) ? data : []);
        } else {
          if (res.status === 401) {
            logout();
            navigate('/login');
          }
          setOrders([]);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchMyOrders();
  }, [user, navigate, logout]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const containerStyle = {
    maxWidth: '1000px',
    margin: '20px auto',
    padding: '32px',
    background: '#FFFFFF',
    borderRadius: '16px',
    border: '1px solid #E5E7EB',
    boxShadow: '0 4px 16px rgba(17, 34, 56, 0.05)',
    color: '#112238'
  };

  const badgeStyle = {
    background: 'rgba(244, 90, 10, 0.12)',
    color: '#F45A0A',
    padding: '6px 12px',
    borderRadius: '8px',
    fontSize: '0.88rem',
    fontWeight: '700',
    display: 'inline-block'
  };

  if (!user) return null;

  return (
    <div style={containerStyle}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px', borderBottom: '1px solid #E5E7EB', paddingBottom: '28px', marginBottom: '28px' }}>
        <div>
          <h2 style={{ color: '#112238', fontSize: '2.1rem', marginBottom: '10px' }}>My Profile</h2>
          <p style={{ color: '#64748B', fontSize: '1.1rem', marginBottom: '6px' }}><strong style={{ color: '#112238' }}>Name:</strong> {user.name}</p>
          <p style={{ color: '#64748B', fontSize: '1.1rem', marginBottom: '14px' }}><strong style={{ color: '#112238' }}>Email:</strong> {user.email}</p>
          <span style={badgeStyle}>Account Type: {user.role.toUpperCase()}</span>
        </div>
        <button onClick={handleLogout} className="btn" style={{ background: '#dc2626', boxShadow: 'none' }}>Logout</button>
      </div>

      <h3 style={{ color: '#F45A0A', marginBottom: '20px', fontSize: '1.45rem' }}>Order History</h3>
      {loading ? (
        <p style={{ color: '#64748B' }}>Fetching your orders...</p>
      ) : orders.length === 0 ? (
        <div style={{ background: '#F8F6F3', padding: '32px', borderRadius: '12px', textAlign: 'center', border: '1px solid #E5E7EB' }}>
          <p style={{ color: '#64748B', marginBottom: '16px' }}>You haven't placed any orders yet.</p>
          <Link to="/shop" className="btn">Start Shopping</Link>
        </div>
      ) : (
        <div style={{ display: 'grid', gap: '16px' }}>
          {orders.map(order => (
            <div key={order._id} style={{ background: '#F8F6F3', padding: '20px', borderRadius: '12px', border: '1px solid #E5E7EB', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '20px' }}>
              <div>
                <p style={{ color: '#64748B', fontSize: '0.92rem', marginBottom: '5px' }}>Order ID: <span style={{ color: '#112238', fontWeight: 600 }}>{order._id}</span></p>
                <p style={{ color: '#64748B', fontSize: '0.92rem', marginBottom: '5px' }}>Placed On: <span style={{ color: '#112238' }}>{new Date(order.createdAt).toLocaleDateString()}</span></p>
                <p style={{ color: '#64748B', fontSize: '0.92rem' }}>Total: <strong style={{ color: '#112238' }}>₹{Number(order.totalAmount).toFixed(2)}</strong></p>
              </div>
              <div>
                <span style={{
                  background: order.status === 'Delivered' ? 'rgba(22, 163, 74, 0.14)' : order.status === 'Shipped' ? 'rgba(17, 34, 56, 0.1)' : 'rgba(244, 90, 10, 0.12)',
                  color: order.status === 'Delivered' ? '#16a34a' : order.status === 'Shipped' ? '#112238' : '#F45A0A',
                  padding: '8px 16px',
                  borderRadius: '20px',
                  fontWeight: '700',
                  fontSize: '0.9rem'
                }}>
                  {order.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Profile;
