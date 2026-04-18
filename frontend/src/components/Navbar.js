import { Link, useNavigate, useLocation } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const token = localStorage.getItem('token');
  const name = localStorage.getItem('name');
  const role = localStorage.getItem('role');

  const logout = () => {
    localStorage.clear();
    navigate('/login');
  };

  const initial = name ? name.charAt(0).toUpperCase() : '?';
  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <Link to="/" className="nav-brand">🧶 CraftNest</Link>

      <div className="nav-links">

        {/* ✅ Visible to EVERYONE */}
        <Link to="/" className={`nav-link ${isActive('/') ? 'active' : ''}`}>Home</Link>

        <Link to="/cart" className={`nav-link nav-cart ${isActive('/cart') ? 'active' : ''}`}>
          🛒 Cart
        </Link>

        <Link to="/orders" className={`nav-link ${isActive('/orders') ? 'active' : ''}`}>
          Orders
        </Link>

        {/* ✅ Visible ONLY to sellers */}
        {token && role === 'seller' && (
          <>
            <Link to="/sell" className="nav-link nav-sell">
              + Add Product
            </Link>
            <Link to="/seller-orders" className={`nav-link ${isActive('/seller-orders') ? 'active' : ''}`}>
              Seller Orders
            </Link>
          </>
        )}

        {/* ✅ Logged in — show Profile + Logout */}
        {token ? (
          <>
            <Link to="/profile" className="nav-profile-link">
              <div className="nav-avatar">{initial}</div>
              <span className="nav-name">{name}</span>
            </Link>
            <button onClick={logout} className="nav-logout">Logout</button>
          </>
        ) : (
          /* ✅ Not logged in — show Login + Register */
          <>
            <Link to="/login" className="nav-link">Login</Link>
            <Link to="/register" className="nav-register">Register</Link>
          </>
        )}

      </div>
    </nav>
  );
}

export default Navbar;