// import axios from 'axios';
// import {useState,useEffect} from 'react';
// import {useNavigate,useParams} from 'react-router-dom';

// function EditProduct(){

// const navigate = useNavigate();
// const {id} = useParams();

// const [title,setTitle] = useState('');
// const [description,setDescription] = useState('');
// const [price,setPrice] = useState('');
// const [image,setImage] = useState(null);
// const [oldImage,setOldImage] = useState('');


// // FETCH PRODUCT
// const fetchProduct = async()=>{

// try{

// const res = await axios.get(
// 'http://localhost:5000/api/products'
// );

// const product =
// res.data.find(p=>p._id===id);

// if(product){

// setTitle(product.title);
// setDescription(product.description);
// setPrice(product.price);
// setOldImage(product.image);

// }

// }catch(err){

// console.log(err);

// }

// };


// // SINGLE CLEAN useEffect
// useEffect(()=>{

// // check login
// if(!localStorage.getItem("token")){

// navigate("/login");
// return;

// }

// // fetch product
// fetchProduct();

// },[id,navigate]);



// // UPDATE PRODUCT
// const updateProduct = async()=>{

// try{

// const formData = new FormData();

// formData.append("title",title);
// formData.append("description",description);
// formData.append("price",price);

// if(image){

// formData.append("image",image);

// }

// await axios.put(

// `http://localhost:5000/api/products/${id}`,

// formData,

// {
// headers:{
// 'Content-Type':'multipart/form-data',
// Authorization:`Bearer ${localStorage.getItem("token")}`
// }
// }

// );

// alert("Product Updated");

// navigate("/products");

// }catch(err){

// console.log(err);

// alert("Update failed");

// }

// };



// return(

// <div>

// <h2>Edit Product</h2>

// <input
// value={title}
// placeholder="Title"
// onChange={(e)=>setTitle(e.target.value)}
// />

// <br/><br/>

// <input
// value={description}
// placeholder="Description"
// onChange={(e)=>setDescription(e.target.value)}
// />

// <br/><br/>

// <input
// type="number"
// value={price}
// placeholder="Price"
// onChange={(e)=>setPrice(e.target.value)}
// />

// <br/><br/>

// <input
// type="file"
// onChange={(e)=>setImage(e.target.files[0])}
// />

// <br/><br/>

// {/* old image */}
// {oldImage && (

// <img
// src={`http://localhost:5000/uploads/${oldImage}`}
// width="150"
// alt="product"
// />

// )}

// {/* new preview */}
// {image && (

// <div>

// <p>New Image Preview:</p>

// <img
// src={URL.createObjectURL(image)}
// width="150"
// alt="preview"
// />

// </div>

// )}

// <br/><br/>

// <button onClick={updateProduct}>

// Update Product

// </button>

// </div>

// );

// }

// export default EditProduct;



import axios from 'axios';
import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

function EditProduct() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('');
  const [image, setImage] = useState(null);
  const [oldImage, setOldImage] = useState('');
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem('token')) { navigate('/login'); return; }
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/products');
      const product = res.data.find(p => p._id === id);
      if (product) {
        setTitle(product.title);
        setDescription(product.description);
        setPrice(product.price);
        setCategory(product.category || '');
        setOldImage(product.image);
      }
    } catch (err) { console.log(err); }
  };

  const handleImage = (e) => {
    const file = e.target.files[0];
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const updateProduct = async () => {
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('title', title);
      formData.append('description', description);
      formData.append('price', price);
      formData.append('category', category);
      if (image) formData.append('image', image);

      await axios.put(`http://localhost:5000/api/products/${id}`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });
      alert('Product updated!');
      navigate('/');
    } catch (err) {
      console.log(err);
      alert('Update failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f9f6ff', padding: '40px 20px' }}>
      <div style={{
        maxWidth: '560px', margin: '0 auto', background: 'white',
        borderRadius: '16px', padding: '36px',
        boxShadow: '0 4px 24px rgba(124,58,237,0.08)'
      }}>
        <h2 style={{ color: '#7c3aed', marginBottom: '8px', fontSize: '24px' }}>Edit Product</h2>
        <p style={{ color: '#888', marginBottom: '28px', fontSize: '14px' }}>Update your listing details</p>

        {/* Image */}
        <div
          onClick={() => document.getElementById('imgInput').click()}
          style={{
            border: '2px dashed #c4b5fd', borderRadius: '12px',
            height: '180px', display: 'flex', alignItems: 'center',
            justifyContent: 'center', cursor: 'pointer',
            marginBottom: '20px', overflow: 'hidden', background: '#faf5ff'
          }}
        >
          {(preview || oldImage)
            ? <img
                src={preview || `http://localhost:5000/uploads/${oldImage}`}
                alt="product"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            : <div style={{ textAlign: 'center', color: '#a78bfa' }}>
                <div style={{ fontSize: '32px' }}>📷</div>
                <p style={{ fontSize: '14px' }}>Click to change image</p>
              </div>
          }
        </div>
        <input id="imgInput" type="file" accept="image/*" onChange={handleImage} style={{ display: 'none' }} />

        {[
          { label: 'Product Title', value: title, set: setTitle },
          { label: 'Description', value: description, set: setDescription },
        ].map(({ label, value, set }) => (
          <div key={label} style={{ marginBottom: '16px' }}>
            <label style={{ fontSize: '13px', color: '#555', fontWeight: '500', display: 'block', marginBottom: '6px' }}>{label}</label>
            <input
              value={value}
              onChange={e => set(e.target.value)}
              style={{
                width: '100%', padding: '10px 14px', borderRadius: '8px',
                border: '1.5px solid #e5e7eb', fontSize: '14px',
                outline: 'none', boxSizing: 'border-box'
              }}
            />
          </div>
        ))}

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '24px' }}>
          <div>
            <label style={{ fontSize: '13px', color: '#555', fontWeight: '500', display: 'block', marginBottom: '6px' }}>Price (₹)</label>
            <input
              type="number" value={price}
              onChange={e => setPrice(e.target.value)}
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
                outline: 'none', boxSizing: 'border-box', background: 'white'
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

        <div style={{ display: 'flex', gap: '12px' }}>
          <button
            onClick={() => navigate('/')}
            style={{
              flex: 1, padding: '13px', background: 'white',
              color: '#7c3aed', border: '1.5px solid #7c3aed',
              borderRadius: '10px', fontSize: '15px', fontWeight: '600', cursor: 'pointer'
            }}
          >
            Cancel
          </button>
          <button
            onClick={updateProduct}
            disabled={loading}
            style={{
              flex: 2, padding: '13px',
              background: loading ? '#c4b5fd' : '#7c3aed',
              color: 'white', border: 'none', borderRadius: '10px',
              fontSize: '15px', fontWeight: '600',
              cursor: loading ? 'not-allowed' : 'pointer'
            }}
          >
            {loading ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default EditProduct;