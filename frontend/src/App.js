
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import PrivateRoute from './components/PrivateRoute';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import SellProduct from './pages/SellProduct';
import EditProduct from './pages/EditProduct';
import Cart from './pages/Cart';
import Orders from './pages/Orders';
import OrderConformation from './pages/OrderConformation';
import ProductDetail from './pages/ProductDetail';
import SellerOrders from './pages/SellerOrders';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/product/:id" element={<ProductDetail />} />

        <Route path="/sell" element={<PrivateRoute><SellProduct /></PrivateRoute>} />
        <Route path="/edit/:id" element={<PrivateRoute><EditProduct /></PrivateRoute>} />
        <Route path="/cart" element={<PrivateRoute><Cart /></PrivateRoute>} />
        <Route path="/orders" element={<PrivateRoute><Orders /></PrivateRoute>} />
        <Route path="/order-confirmation" element={<PrivateRoute><OrderConformation /></PrivateRoute>} />
        <Route path="/seller-orders" element={<PrivateRoute><SellerOrders /></PrivateRoute>} />
      </Routes>
    </Router>
  );
}

export default App;