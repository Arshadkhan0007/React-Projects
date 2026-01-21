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

  useEffect(() => {
    const getAppData = async () => {
      const response = await axios.get('/api/cart-items?expand=product');
      setCart(response.data);
    };

    getAppData();
  }, [])

  return (

    <Routes>
      <Route index element={<HomePage cart={cart} />} />
      <Route path="/checkout" element={<CheckoutPage cart={cart} />} />
      <Route path="/orders" element={<OrdersPage cart={cart} />} />
      <Route path="/tracking/:orderId/:productId" element={<Tracking cart={cart} />} />
      <Route path='*' element={<NotFoundPage cart={cart} />} />
    </Routes>

  );
}

export default App
