import {useEffect,useState} from 'react';
import axios from 'axios';
import {useNavigate} from 'react-router-dom';

function Product(){

const [products,setProducts] = useState([]);

const navigate = useNavigate();

useEffect(()=>{

fetchProducts();

},[]);

const fetchProducts = async()=>{

try{

const res = await axios.get(
'http://localhost:5000/api/products'
);

setProducts(res.data);

}catch(err){

console.log(err);

}

};

// DELETE PRODUCT
const deleteProduct = async(id)=>{
try{

await axios.delete(
`http://localhost:5000/api/products/${id}`,

{
headers:{
Authorization:`Bearer ${localStorage.getItem("token")}`
}
}

);

alert("Deleted");

fetchProducts();
}catch(err){
console.log(err);
}

};

return(

<div>

<h2>Products</h2>

{products.map((product)=>(

<div key={product._id}
style={{
border:"1px solid black",
padding:"10px",
margin:"10px",
width:"250px"
}}
>

<img
src={`http://localhost:5000/uploads/${product.image}`}
alt="product"
style={{
width:"200px",
height:"200px",
objectFit:"cover"
}}

/>

<h3>{product.title}</h3>
<p>{product.description}</p>
<p>₹ {product.price}</p>

<button>
Buy
</button>

<button

onClick={()=>navigate(`/edit/${product._id}`)}

style={{
marginLeft:"10px",
background:"blue",
color:"white",
border:"none",
padding:"5px"
}}

>

Edit

</button>

<button
onClick={()=>deleteProduct(product._id)}
style={{
marginLeft:"10px",
background:"red",
color:"white",
border:"none",
padding:"5px",
cursor:"pointer"
}}
>

Delete

</button>

</div>

))}

</div>

);


}



export default Product;