import { useLocation, useNavigate, Link } from 'react-router-dom';
import './OrderConfirmation.css';

function OrderConfirmation() {
  const location = useLocation();
  const navigate = useNavigate();
  const order = location.state?.order;

  if (!order) {
    return (
      <div className="oc-empty">
        <p>No order found.</p>
        <Link to="/">Go Home</Link>
      </div>
    );
  }

  const placed = new Date(order.createdAt || new Date());
  const expressDelivery = new Date(placed);
  expressDelivery.setDate(placed.getDate() + 3);
  const standardDelivery = new Date(placed);
  standardDelivery.setDate(placed.getDate() + 7);

  const fmt = (d) => d.toLocaleDateString('en-IN', {
    weekday: 'long', day: 'numeric', month: 'long'
  });

  const steps = [
    { label: 'Order Placed', sub: fmt(placed), done: true },
    { label: 'Payment Confirmed', sub: 'Cash on Delivery', done: true },
    { label: 'Processing', sub: 'Within 24 hours', done: false },
    { label: 'Shipped', sub: '2–3 business days', done: false },
    { label: 'Out for Delivery', sub: 'Delivery day', done: false },
    { label: 'Delivered', sub: fmt(standardDelivery), done: false },
  ];

  return (
    <div className="oc-page">
      <div className="oc-container">

        {/* Success Header */}
        <div className="oc-success-banner">
          <div className="oc-check">✓</div>
          <div>
            <h2>Order Placed Successfully!</h2>
            <p>Your order <strong>#{order._id?.slice(-8).toUpperCase()}</strong> has been confirmed</p>
          </div>
        </div>

        <div className="oc-grid">

          {/* LEFT column */}
          <div className="oc-left">

            {/* Items */}
            <div className="oc-box">
              <h3>Items Ordered</h3>
              {order.items?.map((item, i) => (
                <div key={i} className="oc-item">
                  <img
                    src={`http://localhost:5000/uploads/${item.product?.image}`}
                    alt={item.product?.title}
                    onError={e => e.target.style.display = 'none'}
                  />
                  <div className="oc-item-info">
                    <p className="oc-item-title">{item.product?.title}</p>
                    <p className="oc-item-meta">Qty: {item.quantity}</p>
                    <p className="oc-item-meta">₹{item.product?.price?.toLocaleString()} each</p>
                  </div>
                  <span className="oc-item-total">
                    ₹{(item.product?.price * item.quantity)?.toLocaleString()}
                  </span>
                </div>
              ))}

              <div className="oc-price-breakdown">
                <div className="oc-price-row">
                  <span>Items total</span>
                  <span>₹{order.totalAmount?.toLocaleString()}</span>
                </div>
                <div className="oc-price-row">
                  <span>Delivery</span>
                  <span className="free">FREE</span>
                </div>
                <div className="oc-price-row total">
                  <span>Order Total</span>
                  <strong>₹{order.totalAmount?.toLocaleString()}</strong>
                </div>
              </div>
            </div>

            {/* Delivery Tracking */}
            <div className="oc-box">
              <h3>📦 Delivery Tracking</h3>
              <div className="oc-delivery-options">
                <div className="oc-delivery-option standard">
                  <span className="oc-delivery-type">Standard Delivery</span>
                  <span className="oc-delivery-date">{fmt(standardDelivery)}</span>
                  <span className="oc-delivery-free">FREE</span>
                </div>
                <div className="oc-delivery-option express">
                  <span className="oc-delivery-type">Express Delivery</span>
                  <span className="oc-delivery-date">{fmt(expressDelivery)}</span>
                  <span className="oc-delivery-paid">₹49</span>
                </div>
              </div>

              <div className="oc-track">
                {steps.map((step, i) => (
                  <div key={i} className={`oc-step ${step.done ? 'done' : ''} ${i === steps.findIndex(s => !s.done) ? 'current' : ''}`}>
                    <div className="oc-step-left">
                      <div className="oc-dot">{step.done ? '✓' : ''}</div>
                      {i < steps.length - 1 && <div className="oc-connector" />}
                    </div>
                    <div className="oc-step-info">
                      <span className="oc-step-label">{step.label}</span>
                      <span className="oc-step-sub">{step.sub}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* RIGHT column */}
          <div className="oc-right">

            {/* Payment */}
            <div className="oc-box">
              <h3>💳 Payment Details</h3>
              <div className="oc-payment-method">
                <div className="oc-payment-icon">💵</div>
                <div>
                  <p className="oc-payment-title">Cash on Delivery</p>
                  <p className="oc-payment-sub">Pay ₹{order.totalAmount?.toLocaleString()} when your order arrives</p>
                </div>
              </div>
              <div className="oc-payment-note">
                💡 Keep exact change ready for a smooth delivery experience
              </div>
            </div>

            {/* Delivery Address placeholder */}
            <div className="oc-box">
              <h3>📍 Delivery Address</h3>
              <div className="oc-address">
                <p><strong>{localStorage.getItem('name')}</strong></p>
                <p>Your saved address</p>
                <p className="oc-address-note">
                  Update your delivery address in your profile
                </p>
              </div>
            </div>

            {/* What's next */}
            <div className="oc-box">
              <h3>📋 What happens next?</h3>
              <div className="oc-next-steps">
                <div className="oc-next-step">
                  <span className="oc-next-num">1</span>
                  <p>Seller confirms and prepares your order</p>
                </div>
                <div className="oc-next-step">
                  <span className="oc-next-num">2</span>
                  <p>Order is picked up and shipped</p>
                </div>
                <div className="oc-next-step">
                  <span className="oc-next-num">3</span>
                  <p>Delivered to your address — pay on arrival</p>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="oc-actions">
              <Link to="/orders" className="oc-btn-primary">Track My Orders</Link>
              <Link to="/" className="oc-btn-secondary">Continue Shopping</Link>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default OrderConfirmation;