

import axios from 'axios';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Home() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('http://localhost:5000/api/products')
      .then(res => { setProducts(res.data); setLoading(false); })
      .catch(err => { console.log(err); setLoading(false); });
  }, []);

  const categories = ['All', 'Crochet', 'Jewelry', 'Art', 'Clothing', 'Home Decor', 'Other'];

  const filtered = products.filter(p => {
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase());
    const matchCat = category === 'All' || p.category === category;
    return matchSearch && matchCat;
  });

  return (
    <div style={{ minHeight: '100vh', background: '#f9f6ff' }}>

      {/* Hero */}
      <div style={{
        background: 'linear-gradient(135deg, #7c3aed 0%, #a78bfa 100%)',
        padding: '60px 20px', textAlign: 'center', color: 'white'
      }}>
        <h1 style={{ fontSize: '36px', fontWeight: '800', margin: '0 0 12px' }}>
          🧶 Handmade with Love
        </h1>
        <p style={{ fontSize: '16px', opacity: 0.9, marginBottom: '28px' }}>
          Discover unique handcrafted products from talented makers
        </p>

        {/* Search */}
        <div style={{ maxWidth: '480px', margin: '0 auto', position: 'relative' }}>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search products..."
            style={{
              width: '100%', padding: '14px 20px', borderRadius: '50px',
              border: 'none', fontSize: '15px', outline: 'none',
              boxSizing: 'border-box', boxShadow: '0 4px 20px rgba(0,0,0,0.15)'
            }}
          />
        </div>
      </div>

      {/* Category Pills */}
      <div style={{
        display: 'flex', gap: '10px', padding: '24px 32px',
        overflowX: 'auto', background: 'white',
        borderBottom: '1px solid #f0f0f0'
      }}>
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            style={{
              padding: '8px 20px', borderRadius: '50px', cursor: 'pointer',
              border: category === cat ? 'none' : '1.5px solid #e5e7eb',
              background: category === cat ? '#7c3aed' : 'white',
              color: category === cat ? 'white' : '#555',
              fontWeight: '500', fontSize: '13px', whiteSpace: 'nowrap',
              transition: 'all 0.2s'
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Products Grid */}
      <div style={{ padding: '32px' }}>
        <p style={{ color: '#888', fontSize: '14px', marginBottom: '20px' }}>
          {filtered.length} product{filtered.length !== 1 ? 's' : ''} found
        </p>

        {loading ? (
          <p style={{ textAlign: 'center', color: '#a78bfa', fontSize: '16px' }}>Loading...</p>
        ) : filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px', color: '#aaa' }}>
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>🧺</div>
            <p style={{ fontSize: '16px' }}>No products found</p>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
            gap: '24px'
          }}>
            {filtered.map(product => (
              <div
                key={product._id}
                onClick={() => navigate(`/product/${product._id}`)} 
                style={{
                  background: 'white', borderRadius: '16px',
                  overflow: 'hidden', boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
                  transition: 'transform 0.2s, box-shadow 0.2s',
                  cursor: 'pointer'
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = 'translateY(-4px)';
                  e.currentTarget.style.boxShadow = '0 8px 24px rgba(124,58,237,0.15)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,0,0,0.06)';

                }}
              >
                {/* Image */}
                <div style={{ height: '200px', overflow: 'hidden', background: '#f3f0ff' }}>
                  <img
                    src={`http://localhost:5000/uploads/${product.image}`}
                    alt={product.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    onError={e => { e.target.style.display = 'none'; }}
                  />
                </div>

                {/* Info */}
                <div style={{ padding: '16px' }}>
                  {product.category && (
                    <span style={{
                      fontSize: '11px', fontWeight: '600', color: '#7c3aed',
                      background: '#f3f0ff', padding: '3px 10px',
                      borderRadius: '50px', display: 'inline-block', marginBottom: '8px'
                    }}>
                      {product.category}
                    </span>
                  )}
                  <h3 style={{
                    margin: '0 0 6px', fontSize: '15px',
                    fontWeight: '700', color: '#1a1a1a'
                  }}>
                    {product.title}
                  </h3>
                  <p style={{
                    margin: '0 0 12px', fontSize: '13px',
                    color: '#888', lineHeight: '1.4',
                    display: '-webkit-box', WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical', overflow: 'hidden'
                  }}>
                    {product.description}
                  </p>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: '18px', fontWeight: '800', color: '#7c3aed' }}>
                      ₹{product.price}
                    </span>
                    <span style={{ fontSize: '12px', color: '#aaa' }}>
                      by {product.seller?.name || 'Maker'}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Home;