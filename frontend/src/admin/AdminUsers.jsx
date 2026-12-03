import React, { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const AdminUsers = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/');
      return;
    }
    const fetchUsers = async () => {
      try {
        const res = await fetch('/api/auth/users', {
          headers: { Authorization: `Bearer ${user.token}` }
        });
        const data = await res.json();
        setUsers(res.ok && Array.isArray(data) ? data : []);
      } catch (error) {
        console.error(error);
      }
    };
    fetchUsers();
  }, [user, navigate]);

  if (!user || user.role !== 'admin') return null;

  return (
    <div className="surface-card" style={{ maxWidth: '1200px', margin: '20px auto', padding: '32px' }}>
      <h2 style={{ color: '#112238', marginBottom: '22px' }}>User Directory</h2>
      <div style={{ overflowX: 'auto' }}>
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>NAME</th>
              <th>EMAIL</th>
              <th>ROLE</th>
              <th>JOINED</th>
            </tr>
          </thead>
          <tbody>
            {users.map(u => (
              <tr key={u._id}>
                <td>{u._id.substring(0, 8)}...</td>
                <td style={{ fontWeight: 600 }}>{u.name}</td>
                <td>{u.email}</td>
                <td>
                  <span style={{
                    background: u.role === 'admin' ? 'rgba(17, 34, 56, 0.1)' : 'rgba(244, 90, 10, 0.12)',
                    color: u.role === 'admin' ? '#112238' : '#F45A0A',
                    padding: '4px 10px',
                    borderRadius: '6px',
                    fontSize: '0.82rem',
                    fontWeight: '700'
                  }}>
                    {u.role.toUpperCase()}
                  </span>
                </td>
                <td>{new Date(u.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminUsers;
