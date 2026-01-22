import axios from 'axios'
import { useEffect, useState } from 'react'
import { HomePage } from './pages/Home/HomePage'
import { CheckoutPage } from './pages/Checkhout/CheckoutPage'
import { OrdersPage } from './pages/Orders/OrdersPage'
import { Tracking } from './pages/Tracking/Tracking'
import { NotFoundPage } from './pages/NotFound/NotFoundPage'
import { Routes, Route } from 'react-router'
import './App.css'

function App() {

  const [cart, setCart] = useState([]);

  const loadCart = async () => {
    const response = await axios.get('/api/cart-items?expand=product');
    setCart(response.data);
  };

  useEffect(() => {
    loadCart();
  }, [])

  window.axios = axios;

  return (

    <Routes>
      <Route index element={<HomePage cart={cart} loadCart={loadCart}/>} />
      <Route path="/checkout" element={<CheckoutPage cart={cart} loadCart={loadCart} />} />
      <Route path="/orders" element={<OrdersPage cart={cart} loadCart={loadCart} />} />
      <Route path="/tracking/:orderId/:productId" element={<Tracking cart={cart} />} />
      <Route path='*' element={<NotFoundPage cart={cart} />} />
    </Routes>

  );
}

export default App
