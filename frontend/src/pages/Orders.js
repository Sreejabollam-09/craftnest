import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem('token');
  const navigate = useNavigate();

  // eslint-disable-next-line
  useEffect(() => {
    if (!token) { navigate('/login'); return; }
    axios.get('http://localhost:5000/api/orders/my',
      { headers: { authorization: token } })
      .then(res => setOrders(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const statuses = ['Order Placed', 'Processing', 'Shipped', 'Out for Delivery', 'Delivered'];

  const statusColor = {
    'Order Placed': { bg: '#fef9c3', text: '#854d0e' },
    'Processing':   { bg: '#dbeafe', text: '#1e40af' },
    'Shipped':      { bg: '#ede9fe', text: '#6d28d9' },
    'Out for Delivery': { bg: '#ffedd5', text: '#9a3412' },
    'Delivered':    { bg: '#dcfce7', text: '#166534' },
  };

  if (loading) return (
    <div style={{ textAlign: 'center', padding: '80px', color: '#7c3aed', fontSize: '16px' }}>
      Loading orders...
    </div>
  );

  return (
    <div style={{ minHeight: '100vh', background: '#f9f6ff', padding: '32px 20px' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>

        <h2 style={{ fontSize: '24px', fontWeight: '800', color: '#1a1a1a', marginBottom: '24px' }}>
          📦 My Orders
        </h2>

        {orders.length === 0 ? (
          <div style={{
            textAlign: 'center', padding: '80px 20px', background: 'white',
            borderRadius: '16px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)'
          }}>
            <div style={{ fontSize: '64px', marginBottom: '16px' }}>📭</div>
            <p style={{ fontSize: '18px', color: '#555', marginBottom: '20px' }}>No orders yet!</p>
            <button
              onClick={() => navigate('/')}
              style={{
                padding: '12px 32px', background: '#7c3aed', color: 'white',
                border: 'none', borderRadius: '10px', fontSize: '15px',
                fontWeight: '600', cursor: 'pointer'
              }}
            >
              Start Shopping
            </button>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {orders.map(order => {
              const sc = statusColor[order.status] || statusColor['Order Placed'];
              const delivery = new Date(order.createdAt);
              delivery.setDate(delivery.getDate() + 7);
              const currentIndex = statuses.indexOf(order.status);

              return (
                <div key={order._id} style={{
                  background: 'white', borderRadius: '16px', overflow: 'hidden',
                  boxShadow: '0 2px 12px rgba(0,0,0,0.06)'
                }}>
                  {/* Header */}
                  <div style={{
                    padding: '16px 20px', borderBottom: '1px solid #f0f0f0',
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center'
                  }}>
                    <div>
                      <span style={{ fontSize: '14px', fontWeight: '700', color: '#1a1a1a' }}>
                        Order #{order._id.slice(-8).toUpperCase()}
                      </span>
                      <span style={{ fontSize: '13px', color: '#aaa', marginLeft: '12px' }}>
                        {new Date(order.createdAt).toLocaleDateString('en-IN', {
                          day: 'numeric', month: 'short', year: 'numeric'
                        })}
                      </span>
                    </div>
                    <span style={{
                      padding: '5px 14px', borderRadius: '50px', fontSize: '12px',
                      fontWeight: '700', background: sc.bg, color: sc.text
                    }}>
                      {order.status}
                    </span>
                  </div>

                  {/* Items */}
                  <div style={{ padding: '16px 20px', borderBottom: '1px solid #f0f0f0' }}>
                    {order.items?.map((item, i) => (
                      <div key={i} style={{
                        display: 'flex', gap: '14px', alignItems: 'center',
                        marginBottom: i < order.items.length - 1 ? '12px' : 0
                      }}>
                        <img
                          src={`http://localhost:5000/uploads/${item.product?.image}`}
                          alt={item.product?.title}
                          onError={e => e.target.style.display = 'none'}
                          style={{
                            width: '64px', height: '64px', objectFit: 'cover',
                            borderRadius: '10px', background: '#f3f0ff', flexShrink: 0
                          }}
                        />
                        <div style={{ flex: 1 }}>
                          <p style={{ margin: '0 0 4px', fontSize: '15px', fontWeight: '600', color: '#1a1a1a' }}>
                            {item.product?.title}
                          </p>
                          <p style={{ margin: 0, fontSize: '13px', color: '#888' }}>
                            Qty: {item.quantity} · ₹{item.product?.price?.toLocaleString()} each
                          </p>
                        </div>
                        <span style={{ fontSize: '15px', fontWeight: '700', color: '#7c3aed' }}>
                          ₹{(item.product?.price * item.quantity)?.toLocaleString()}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Tracking Bar */}
                  <div style={{ padding: '16px 20px', borderBottom: '1px solid #f0f0f0' }}>
                    <p style={{ fontSize: '12px', color: '#888', marginBottom: '12px', fontWeight: '600' }}>
                      TRACKING
                    </p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 0 }}>
                      {statuses.map((s, i) => (
                        <div key={s} style={{ display: 'flex', alignItems: 'center', flex: i < statuses.length - 1 ? 1 : 'none' }}>
                          <div style={{ textAlign: 'center' }}>
                            <div style={{
                              width: '28px', height: '28px', borderRadius: '50%',
                              background: i <= currentIndex ? '#7c3aed' : '#e5e7eb',
                              color: 'white', display: 'flex', alignItems: 'center',
                              justifyContent: 'center', fontSize: '12px', fontWeight: '700',
                              margin: '0 auto 4px'
                            }}>
                              {i <= currentIndex ? '✓' : i + 1}
                            </div>
                            <span style={{
                              fontSize: '10px', color: i <= currentIndex ? '#7c3aed' : '#aaa',
                              fontWeight: i === currentIndex ? '700' : '500',
                              whiteSpace: 'nowrap'
                            }}>
                              {s}
                            </span>
                          </div>
                          {i < statuses.length - 1 && (
                            <div style={{
                              flex: 1, height: '3px', margin: '0 4px',
                              background: i < currentIndex ? '#7c3aed' : '#e5e7eb',
                              marginBottom: '14px', borderRadius: '2px'
                            }} />
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Footer */}
                  <div style={{
                    padding: '14px 20px', display: 'flex',
                    justifyContent: 'space-between', alignItems: 'center',
                    background: '#faf9ff'
                  }}>
                    <span style={{ fontSize: '13px', color: '#555' }}>
                      🚚 Est. Delivery: <strong>{delivery.toLocaleDateString('en-IN', {
                        weekday: 'short', day: 'numeric', month: 'short'
                      })}</strong>
                    </span>
                    <span style={{ fontSize: '16px', fontWeight: '800', color: '#1a1a1a' }}>
                      Total: <span style={{ color: '#7c3aed' }}>₹{order.totalAmount?.toLocaleString()}</span>
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default Orders;