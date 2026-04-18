
import axios from 'axios';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function SellProduct() {
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('');
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem('token')) navigate('/login');
  }, [navigate]);

  const handleImage = (e) => {
    const file = e.target.files[0];
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const addProduct = async () => {
    if (!title || !description || !price || !category || !image) {
      alert('Please fill all fields');
      return;
    }
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('title', title);
      formData.append('description', description);
      formData.append('price', price);
      formData.append('category', category);
      formData.append('image', image);

      await axios.post('http://localhost:5000/api/products/', formData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
          'Content-Type': 'multipart/form-data',
        },
      });
      alert('Product listed successfully!');
      navigate('/');
    } catch (err) {
      console.log(err.response?.data);
      alert('Error adding product');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f9f6ff', padding: '40px 20px' }}>
      <div style={{
        maxWidth: '560px', margin: '0 auto',
        background: 'white', borderRadius: '16px',
        padding: '36px', boxShadow: '0 4px 24px rgba(124,58,237,0.08)'
      }}>
        <h2 style={{ color: '#7c3aed', marginBottom: '8px', fontSize: '24px' }}>List a Product</h2>
        <p style={{ color: '#888', marginBottom: '28px', fontSize: '14px' }}>Fill in the details to list your handmade item</p>

        {/* Image Upload */}
        <div
          onClick={() => document.getElementById('imgInput').click()}
          style={{
            border: '2px dashed #c4b5fd', borderRadius: '12px',
            height: '180px', display: 'flex', alignItems: 'center',
            justifyContent: 'center', cursor: 'pointer',
            marginBottom: '20px', overflow: 'hidden',
            background: preview ? 'black' : '#faf5ff'
          }}
        >
          {preview
            ? <img src={preview} alt="preview" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.85 }} />
            : <div style={{ textAlign: 'center', color: '#a78bfa' }}>
                <div style={{ fontSize: '32px', marginBottom: '8px' }}>📷</div>
                <p style={{ fontSize: '14px' }}>Click to upload image</p>
              </div>
          }
        </div>
        <input id="imgInput" type="file" accept="image/*" onChange={handleImage} style={{ display: 'none' }} />

        {[
          { label: 'Product Title', value: title, set: setTitle, placeholder: 'e.g. Hand-knitted scarf' },
          { label: 'Description', value: description, set: setDescription, placeholder: 'Describe your product...' },
        ].map(({ label, value, set, placeholder }) => (
          <div key={label} style={{ marginBottom: '16px' }}>
            <label style={{ fontSize: '13px', color: '#555', fontWeight: '500', display: 'block', marginBottom: '6px' }}>{label}</label>
            <input
              value={value}
              onChange={e => set(e.target.value)}
              placeholder={placeholder}
              style={{
                width: '100%', padding: '10px 14px', borderRadius: '8px',
                border: '1.5px solid #e5e7eb', fontSize: '14px',
                outline: 'none', boxSizing: 'border-box'
              }}
            />
          </div>
        ))}

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
          <div>
            <label style={{ fontSize: '13px', color: '#555', fontWeight: '500', display: 'block', marginBottom: '6px' }}>Price (₹)</label>
            <input
              type="number" value={price}
              onChange={e => setPrice(e.target.value)}
              placeholder="e.g. 499"
              style={{
                width: '100%', padding: '10px 14px', borderRadius: '8px',
                border: '1.5px solid #e5e7eb', fontSize: '14px',
                outline: 'none', boxSizing: 'border-box'
              }}
            />
          </div>
          <div>
            <label style={{ fontSize: '13px', color: '#555', fontWeight: '500', display: 'block', marginBottom: '6px' }}>Category</label>
            <select
              value={category}
              onChange={e => setCategory(e.target.value)}
              style={{
                width: '100%', padding: '10px 14px', borderRadius: '8px',
                border: '1.5px solid #e5e7eb', fontSize: '14px',
                outline: 'none', boxSizing: 'border-box',
                background: 'white', cursor: 'pointer'
              }}
            >
              <option value="">Select...</option>
              <option>Crochet</option>
              <option>Jewelry</option>
              <option>Art</option>
              <option>Clothing</option>
              <option>Home Decor</option>
              <option>Other</option>
            </select>
          </div>
        </div>

        <button
          onClick={addProduct}
          disabled={loading}
          style={{
            width: '100%', padding: '13px',
            background: loading ? '#c4b5fd' : '#7c3aed',
            color: 'white', border: 'none', borderRadius: '10px',
            fontSize: '15px', fontWeight: '600', cursor: loading ? 'not-allowed' : 'pointer',
            marginTop: '8px', transition: 'background 0.2s'
          }}
        >
          {loading ? 'Listing...' : '+ List Product'}
        </button>
      </div>
    </div>
  );
}

export default SellProduct;