import axios from 'axios';
import { useState, useEffect, Fragment } from 'react';
import '../../components/Header';
import { Header } from '../../components/Header';

import './OrdersPage.css'
import { OrderDetailsGrid } from './OrderDetailsGrid';

export function OrdersPage({ cart, loadCart }) {

    const [orders, setOrders] = useState([]);
    useEffect(() => {
        const getOrdersData = async () => {
            const response = await axios.get("/api/orders?expand=products");
            setOrders(response.data);
        }

        getOrdersData();
    }, [])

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