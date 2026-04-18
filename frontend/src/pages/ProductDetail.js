// import { useEffect, useState } from 'react';
// import { useParams, useNavigate } from 'react-router-dom';
// import axios from 'axios';
// import './ProductDetail.css';

// function ProductDetail() {
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const [product, setProduct] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [cartMsg, setCartMsg] = useState('');
//   const [cartLoading, setCartLoading] = useState(false);
//   const [buyLoading, setBuyLoading] = useState(false);
//   const token = localStorage.getItem('token');
//   const userId = localStorage.getItem('userId');

//   useEffect(() => {
//     axios.get(`http://localhost:5000/api/products/${id}`)
//       .then(res => { setProduct(res.data); setLoading(false); })
//       .catch(() => setLoading(false));
//   }, [id]);

//   const addToCart = async () => {
//     if (!token) { navigate('/login'); return; }
//     setCartLoading(true);
//     try {
//       await axios.post('http://localhost:5000/api/cart/add',
//         { productId: id, quantity: 1 },
//         { headers: { authorization: token } }
//       );
//       setCartMsg('✓ Added to cart!');
//       setTimeout(() => setCartMsg(''), 2500);
//     } catch {
//       setCartMsg('Failed to add. Try again.');
//     } finally {
//       setCartLoading(false);
//     }
//   };

//   const buyNow = async () => {
//     if (!token) { navigate('/login'); return; }
//     setBuyLoading(true);
//     try {
//       const res = await axios.post('http://localhost:5000/api/orders/buy-now',
//         { productId: id, quantity: 1 },
//         { headers: { authorization: token } }
//       );
//       navigate('/order-confirmation', { state: { order: res.data } });
//     } catch {
//       alert('Order failed. Please try again.');
//     } finally {
//       setBuyLoading(false);
//     }
//   };

//   const sellerId = product?.seller?._id || product?.seller;
//   const isOwner = sellerId && userId && sellerId.toString() === userId.toString();

//   if (loading) return (
//     <div className="pd-loading">
//       <div className="pd-spinner" />
//       <p>Loading product...</p>
//     </div>
//   );

//   if (!product) return (
//     <div className="pd-loading">
//       <p>Product not found.</p>
//       <button onClick={() => navigate('/')}>Go Home</button>
//     </div>
//   );

//   return (
//     <div className="pd-container">
//       <button className="pd-back" onClick={() => navigate(-1)}>← Back</button>

//       <div className="pd-card">
//         {/* Left — Image */}
//         <div className="pd-image-box">
//           {product.image ? (
//             <img
//               src={`http://localhost:5000/uploads/${product.image}`}
//               alt={product.title}
//             />
//           ) : (
//             <div className="pd-no-image">🧶<p>No Image</p></div>
//           )}
//         </div>

//         {/* Right — Info */}
//         <div className="pd-info">
//           <span className="pd-category">{product.category || 'Handmade'}</span>
//           <h1>{product.title}</h1>
//           <p className="pd-seller">Sold by <strong>{product.seller?.name || 'CraftNest Seller'}</strong></p>
//           <p className="pd-price">₹{product.price?.toLocaleString()}</p>
//           <p className="pd-desc">{product.description}</p>

//           <div className="pd-badges">
//             <div className="pd-badge">🚚 Free Delivery</div>
//             <div className="pd-badge">⏱ 5–7 Business Days</div>
//             <div className="pd-badge">💵 Cash on Delivery</div>
//           </div>

//           {cartMsg && (
//             <div className={`pd-cart-msg ${cartMsg.includes('✓') ? 'success' : 'error'}`}>
//               {cartMsg}
//               {cartMsg.includes('✓') && (
//                 <button onClick={() => navigate('/cart')} className="pd-view-cart">
//                   View Cart →
//                 </button>
//               )}
//             </div>
//           )}

//           {isOwner ? (
//             <div className="pd-owner-actions">
//               <p className="pd-owner-note">This is your product</p>
//               <button onClick={() => navigate(`/edit/${product._id}`)} className="pd-edit-btn">
//                 ✏️ Edit Product
//               </button>
//             </div>
//           ) : (
//             <div className="pd-actions">
//               <button
//                 onClick={addToCart}
//                 className="pd-cart-btn"
//                 disabled={cartLoading}
//               >
//                 {cartLoading ? 'Adding...' : '🛒 Add to Cart'}
//               </button>
//               <button
//                 onClick={buyNow}
//                 className="pd-buy-btn"
//                 disabled={buyLoading}
//               >
//                 {buyLoading ? 'Processing...' : '⚡ Buy Now'}
//               </button>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }

// export default ProductDetail;

import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './ProductDetail.css';

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);
  const [cartMsg, setCartMsg] = useState('');
  const [cartLoading, setCartLoading] = useState(false);
  const [buyLoading, setBuyLoading] = useState(false);
  const token = localStorage.getItem('token');
  const userId = localStorage.getItem('userId');

  useEffect(() => {
    axios.get(`http://localhost:5000/api/products/${id}`)
      .then(res => { setProduct(res.data); setLoading(false); })
      .catch(() => setLoading(false));
  }, [id]);

  const addToCart = async () => {
    if (!token) { navigate('/login'); return; }
    setCartLoading(true);
    try {
      await axios.post('http://localhost:5000/api/cart/add',
        { productId: id, quantity: qty },
        { headers: { authorization: `Bearer ${token}` } }
      );
      setCartMsg('added');
      setTimeout(() => setCartMsg(''), 3000);
    } catch {
      setCartMsg('error');
    } finally {
      setCartLoading(false);
    }
  };

  const buyNow = async () => {
    if (!token) { navigate('/login'); return; }
    setBuyLoading(true);
    try {
      const res = await axios.post('http://localhost:5000/api/orders/buy-now',
        { productId: id, quantity: qty },
        { headers: { authorization: `Bearer ${token}` } }
      );
      navigate('/order-confirmation', { state: { order: res.data } });
    } catch {
      alert('Order failed. Please try again.');
    } finally {
      setBuyLoading(false);
    }
  };

  const sellerId = product?.seller?._id || product?.seller;
  const isOwner = sellerId && userId && sellerId.toString() === userId.toString();

  const deliveryDate = new Date();
  deliveryDate.setDate(deliveryDate.getDate() + 5);
  const freeDeliveryDate = new Date();
  freeDeliveryDate.setDate(freeDeliveryDate.getDate() + 7);

  if (loading) return (
    <div className="pd-loading">
      <div className="pd-spinner" />
      <p>Loading product...</p>
    </div>
  );

  if (!product) return (
    <div className="pd-loading">
      <p>Product not found.</p>
      <button onClick={() => navigate('/')}>Go Home</button>
    </div>
  );

  return (
    <div className="pd-page">
      <button className="pd-back" onClick={() => navigate(-1)}>← Back to results</button>

      <div className="pd-layout">

        {/* LEFT — Image */}
        <div className="pd-images">
          <div className="pd-main-image">
            {product.image ? (
              <img src={`http://localhost:5000/uploads/${product.image}`} alt={product.title} />
            ) : (
              <div className="pd-no-img">🧶</div>
            )}
          </div>
        </div>

        {/* MIDDLE — Details */}
        <div className="pd-details">
          <span className="pd-category-tag">{product.category || 'Handmade'}</span>
          <h1 className="pd-title">{product.title}</h1>
          <p className="pd-brand">by <a href="#">{product.seller?.name || 'CraftNest Seller'}</a></p>

          <div className="pd-rating">
            <span className="pd-stars">★★★★☆</span>
            <span className="pd-rating-count">4.2 (128 ratings)</span>
          </div>

          <div className="pd-divider" />

          <div className="pd-price-block">
            <span className="pd-price">₹{(product.price * qty).toLocaleString()}</span>
            <span className="pd-mrp">M.R.P: <s>₹{Math.round(product.price * 1.2 * qty).toLocaleString()}</s></span>
            <span className="pd-discount">({Math.round((1 - 1/1.2) * 100)}% off)</span>
          </div>

          <div className="pd-inclusive">Inclusive of all taxes</div>

          <div className="pd-divider" />

          <div className="pd-about">
            <h3>About this item</h3>
            <p>{product.description}</p>
          </div>

          <div className="pd-highlights">
            <div className="pd-highlight">✅ Handmade with care</div>
            <div className="pd-highlight">✅ Quality guaranteed</div>
            <div className="pd-highlight">✅ Free returns within 7 days</div>
            <div className="pd-highlight">✅ Authentic CraftNest product</div>
          </div>
        </div>

        {/* RIGHT — Buy Box */}
        <div className="pd-buybox">
          <div className="pd-buybox-price">₹{(product.price * qty).toLocaleString()}</div>

          <div className="pd-delivery-info">
            <p>🚚 <strong>FREE Delivery</strong></p>
            <p className="pd-delivery-date">
              Get it by <strong>{freeDeliveryDate.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })}</strong>
            </p>
            <p className="pd-delivery-sub">Order within 2 hours</p>
          </div>

          <div className="pd-express">
            <p>⚡ <strong>Express Delivery</strong></p>
            <p className="pd-delivery-date">
              Get it by <strong>{deliveryDate.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })}</strong>
            </p>
            <p className="pd-delivery-sub">₹49 extra charge</p>
          </div>

          <div className="pd-instock">✅ In Stock</div>

          <div className="pd-qty-row">
            <label>Qty:</label>
            <select value={qty} onChange={e => setQty(Number(e.target.value))}>
              {[1,2,3,4,5].map(n => <option key={n} value={n}>{n}</option>)}
            </select>
          </div>

          {isOwner ? (
            <button className="pd-edit-btn" onClick={() => navigate(`/edit/${product._id}`)}>
              ✏️ Edit Your Product
            </button>
          ) : (
            <>
              <button className="pd-add-btn" onClick={addToCart} disabled={cartLoading}>
                {cartLoading ? 'Adding...' : '🛒 Add to Cart'}
              </button>
              <button className="pd-buy-btn" onClick={buyNow} disabled={buyLoading}>
                {buyLoading ? 'Processing...' : '⚡ Buy Now'}
              </button>
            </>
          )}

          {cartMsg === 'added' && (
            <div className="pd-cart-success">
              ✓ Added to cart!
              <button onClick={() => navigate('/cart')}>Go to Cart →</button>
            </div>
          )}
          {cartMsg === 'error' && (
            <div className="pd-cart-error">Failed to add. Try again.</div>
          )}

          <div className="pd-secure">🔒 Secure transaction</div>

          <div className="pd-sold-by">
            <p>Sold by: <strong>{product.seller?.name || 'CraftNest Seller'}</strong></p>
            <p>Payment: <strong>Cash on Delivery</strong></p>
            <p>Returns: <strong>7-day return policy</strong></p>
          </div>
        </div>

      </div>
    </div>
  );
}

export default ProductDetail;