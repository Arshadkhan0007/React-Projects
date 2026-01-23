import axios from 'axios';
import { useState, useEffect} from 'react';
import { Header } from '../../components/Header';
import { OrderDetailsGrid } from './OrderDetailsGrid';
import './OrdersPage.css'

export function OrdersPage({ cart, loadCart }) {

    const [orders, setOrders] = useState([]);

    /* 
        Whenever the orders page is loaded, latest data is requested from the backed a stored in orders (useState) 
    */
    useEffect(() => {
        const getOrdersData = async () => {
            const response = await axios.get("/api/orders?expand=products");
            setOrders(response.data);
        }

        getOrdersData();
    }, []);

    return (
        <>

            <link rel="icon" type="image/svg+xml" href="orders-favicon.png" />

            <title>Orders</title>

            <Header cart={cart} />

            <div className="orders-page">
                <div className="page-title">Your Orders</div>

                <OrderDetailsGrid 
                    orders={orders}
                    loadCart={loadCart}
                />                
            </div>
        </>
    );
}