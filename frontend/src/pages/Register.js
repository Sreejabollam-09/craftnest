

import axios from 'axios';
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './Auth.css';

function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('buyer');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const register = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await axios.post('http://localhost:5000/api/auth/register', {
        name, email, password, role   // ← role sent here
      });
      alert(`Account created as ${role}! Please login.`);
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <div className="auth-logo">🧶</div>
        <h2>Create Account</h2>
        <p className="auth-sub">Join CraftNest today</p>

        {error && <div className="auth-error">{error}</div>}

        <form onSubmit={register}>
          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              placeholder="Your name"
              value={name}
              onChange={e => setName(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Min 6 characters"
              value={password}
              onChange={e => setPassword(e.target.value)}
              minLength={6}
              required
            />
          </div>

          {/* ROLE SELECTOR */}
          <div className="form-group">
            <label>I want to</label>
            <div className="role-selector">
              <div
                className={`role-option ${role === 'buyer' ? 'selected' : ''}`}
                onClick={() => setRole('buyer')}
              >
                <span className="role-icon">🛍</span>
                <span className="role-title">Buy Products</span>
                <span className="role-desc">Browse and purchase handmade items</span>
              </div>
              <div
                className={`role-option ${role === 'seller' ? 'selected' : ''}`}
                onClick={() => setRole('seller')}
              >
                <span className="role-icon">🏪</span>
                <span className="role-title">Sell Products</span>
                <span className="role-desc">List and sell your handmade crafts</span>
              </div>
            </div>
          </div>

          <button type="submit" className="auth-btn" disabled={loading}>
            {loading ? 'Creating account...' : `Register as ${role === 'seller' ? 'Seller' : 'Buyer'}`}
          </button>
        </form>

        <p className="auth-link">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;