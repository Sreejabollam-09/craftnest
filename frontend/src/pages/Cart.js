import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './Cart.css';

function Cart() {
  const [cart, setCart] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [placing, setPlacing] = useState(false);
  const token = localStorage.getItem('token');
  const navigate = useNavigate();

  useEffect(() => {
    if (!token) { navigate('/login'); return; }
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/cart',
        { headers: { authorization: token } });
      const items = res.data.items || [];
      setCart(items);
      setTotal(items.reduce((sum, i) => sum + (i.product?.price * i.quantity), 0));
    } catch {
      setCart([]);
    } finally {
      setLoading(false);
    }
  };

  const remove = async (productId) => {
    try {
      await axios.delete(`http://localhost:5000/api/cart/remove/${productId}`,
        { headers: { authorization: token } });
      fetchCart();
    } catch { alert('Failed to remove.'); }
  };

  const checkout = async () => {
    setPlacing(true);
    try {
      const res = await axios.post('http://localhost:5000/api/orders/place', {},
        { headers: { authorization: token } });
      navigate('/order-confirmation', { state: { order: res.data } });
    } catch {
      alert('Order failed. Try again.');
    } finally {
      setPlacing(false);
    }
  };

  if (loading) return <div className="cart-loading">Loading cart...</div>;

  return (
    <div className="cart-container">
      <h2>🛒 My Cart</h2>

      {cart.length === 0 ? (
        <div className="cart-empty">
          <p>Your cart is empty!</p>
          <button onClick={() => navigate('/')}>Browse Products</button>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {cart.map((item, i) => (
              <div key={i} className="cart-item">
                <img
                  src={`http://localhost:5000/uploads/${item.product?.image}`}
                  alt={item.product?.title}
                  onError={e => e.target.style.display='none'}
                />
                <div className="cart-item-info">
                  <h4>{item.product?.title}</h4>
                  <p>₹{item.product?.price} × {item.quantity}</p>
                </div>
                <div className="cart-item-right">
                  <span className="cart-item-total">₹{item.product?.price * item.quantity}</span>
                  <button
                    onClick={() => remove(item.product?._id)}
                    className="cart-remove"
                  >Remove</button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h3>Order Summary</h3>
            <div className="summary-row">
              <span>Items ({cart.length})</span>
              <span>₹{total}</span>
            </div>
            <div className="summary-row">
              <span>Delivery</span>
              <span className="free">FREE</span>
            </div>
            <div className="summary-total">
              <span>Total</span>
              <strong>₹{total}</strong>
            </div>
            <div className="cart-cod">
              💵 Cash on Delivery
            </div>
            <button
              onClick={checkout}
              className="cart-checkout-btn"
              disabled={placing}
            >
              {placing ? 'Placing Order...' : 'Place Order'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;