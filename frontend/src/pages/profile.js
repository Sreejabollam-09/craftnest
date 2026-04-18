import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './Profile.css';

function Profile() {
  const [orders, setOrders] = useState([]);
  const navigate = useNavigate();
  const name = localStorage.getItem('name');
  const email = localStorage.getItem('email');
  const role = localStorage.getItem('role');
  const token = localStorage.getItem('token');

  useEffect(() => {
    if (!token) { navigate('/login'); return; }
    axios.get('http://localhost:5000/api/orders/my', {
      headers: { authorization: token }
    }).then(res => setOrders(res.data))
      .catch(() => {});
  }, []);

  const initials = name ? name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0,2) : '?';

  const statusColor = {
    pending: '#f59e0b',
    confirmed: '#3b82f6',
    shipped: '#8b5cf6',
    delivered: '#10b981'
  };

  return (
    <div className="profile-container">
      <div className="profile-header">
        <div className="profile-avatar">{initials}</div>
        <div>
          <h2>{name}</h2>
          <p>{email || 'No email saved'}</p>
          <span className={`profile-role ${role}`}>{role === 'seller' ? '🏪 Seller' : '🛍 Buyer'}</span>
        </div>
      </div>

      <div className="profile-stats">
        <div className="stat-card">
          <span className="stat-num">{orders.length}</span>
          <span className="stat-label">Total Orders</span>
        </div>
        <div className="stat-card">
          <span className="stat-num">
            {orders.filter(o => o.status === 'delivered').length}
          </span>
          <span className="stat-label">Delivered</span>
        </div>
        <div className="stat-card">
          <span className="stat-num">
            ₹{orders.reduce((sum, o) => sum + (o.totalAmount || 0), 0)}
          </span>
          <span className="stat-label">Total Spent</span>
        </div>
      </div>

      <div className="profile-orders">
        <h3>My Orders</h3>
        {orders.length === 0 ? (
          <div className="profile-empty">No orders yet. <a href="/">Start shopping!</a></div>
        ) : (
          orders.map(order => (
            <div key={order._id} className="profile-order-card">
              <div className="poc-top">
                <span className="poc-id">#{order._id.slice(-8).toUpperCase()}</span>
                <span className="poc-status" style={{ background: statusColor[order.status] + '20', color: statusColor[order.status] }}>
                  {order.status}
                </span>
              </div>
              <div className="poc-items">
                {order.items?.map((item, i) => (
                  <span key={i} className="poc-item-name">
                    {item.product?.title} ×{item.quantity}
                  </span>
                ))}
              </div>
              <div className="poc-bottom">
                <span className="poc-date">{new Date(order.createdAt).toLocaleDateString()}</span>
                <span className="poc-total">₹{order.totalAmount}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Profile;