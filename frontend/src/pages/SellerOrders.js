import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './SellerOrders.css';

function SellerOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem('token');
  const navigate = useNavigate();

  useEffect(() => {
    if (!token) { navigate('/login'); return; }
    axios.get('http://localhost:5000/api/orders/seller',
      { headers: { authorization: token } })
      .then(res => setOrders(res.data))
      .catch(err => console.log(err))
      .finally(() => setLoading(false));
  }, []);

  const updateStatus = async (orderId, status) => {
    try {
      await axios.put(`http://localhost:5000/api/orders/${orderId}/status`,
        { status },
        { headers: { authorization: token } }
      );
      setOrders(prev => prev.map(o =>
        o._id === orderId ? { ...o, status } : o
      ));
    } catch { alert('Failed to update status.'); }
  };

  const statusColor = {
    pending:   { bg: '#fef9c3', text: '#854d0e' },
    confirmed: { bg: '#dbeafe', text: '#1e40af' },
    shipped:   { bg: '#ede9fe', text: '#6d28d9' },
    delivered: { bg: '#dcfce7', text: '#166534' }
  };

  const nextStatus = {
    pending: 'confirmed',
    confirmed: 'shipped',
    shipped: 'delivered'
  };

  const nextLabel = {
    pending: '✓ Confirm Order',
    confirmed: '📦 Mark Shipped',
    shipped: '✅ Mark Delivered'
  };

  if (loading) return <div className="so-loading">Loading orders...</div>;

  return (
    <div className="so-container">
      <div className="so-header">
        <h2>🏪 Seller Orders</h2>
        <p>Manage orders for your products</p>
      </div>

      {orders.length === 0 ? (
        <div className="so-empty">
          <p>No orders yet for your products.</p>
          <button onClick={() => navigate('/')}>Go to Home</button>
        </div>
      ) : (
        <>
          <div className="so-stats">
            <div className="so-stat">
              <span>{orders.length}</span>
              <label>Total Orders</label>
            </div>
            <div className="so-stat">
              <span>{orders.filter(o => o.status === 'pending').length}</span>
              <label>Pending</label>
            </div>
            <div className="so-stat">
              <span>{orders.filter(o => o.status === 'delivered').length}</span>
              <label>Delivered</label>
            </div>
            <div className="so-stat">
              <span>₹{orders.reduce((sum, o) => sum + (o.totalAmount || 0), 0).toLocaleString()}</span>
              <label>Total Revenue</label>
            </div>
          </div>

          {orders.map(order => {
            const sc = statusColor[order.status] || statusColor.pending;
            return (
              <div key={order._id} className="so-card">
                <div className="so-card-header">
                  <div>
                    <span className="so-order-id">Order #{order._id.slice(-8).toUpperCase()}</span>
                    <span className="so-date">
                      {new Date(order.createdAt).toLocaleDateString('en-IN', {
                        day: 'numeric', month: 'short', year: 'numeric'
                      })}
                    </span>
                  </div>
                  <span className="so-status" style={{ background: sc.bg, color: sc.text }}>
                    {order.status}
                  </span>
                </div>

                <div className="so-buyer">
                  <span>👤 Buyer:</span>
                  <strong>{order.buyer?.name || 'Unknown'}</strong>
                  <span className="so-buyer-email">{order.buyer?.email}</span>
                </div>

                <div className="so-items">
                  {order.items.map((item, i) => (
                    <div key={i} className="so-item">
                      <img
                        src={`http://localhost:5000/uploads/${item.product?.image}`}
                        alt={item.product?.title}
                        onError={e => e.target.style.display = 'none'}
                      />
                      <div className="so-item-info">
                        <p className="so-item-title">{item.product?.title}</p>
                        <p className="so-item-meta">
                          ₹{item.product?.price?.toLocaleString()} × {item.quantity}
                        </p>
                      </div>
                      <span className="so-item-total">
                        ₹{(item.product?.price * item.quantity)?.toLocaleString()}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="so-footer">
                  <div className="so-total">
                    Total: <strong>₹{order.totalAmount?.toLocaleString()}</strong>
                  </div>
                  {nextStatus[order.status] && (
                    <button
                      className="so-update-btn"
                      onClick={() => updateStatus(order._id, nextStatus[order.status])}
                    >
                      {nextLabel[order.status]}
                    </button>
                  )}
                  {order.status === 'delivered' && (
                    <span className="so-done">✅ Completed</span>
                  )}
                </div>
              </div>
            );
          })}
        </>
      )}
    </div>
  );
}

export default SellerOrders;