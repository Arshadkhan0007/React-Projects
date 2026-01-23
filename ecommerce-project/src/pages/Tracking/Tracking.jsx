import axios from "axios";
import { Header } from "../../components/Header";
import { Link, useParams } from 'react-router';
import './Tracking.css';
import { useEffect, useState } from "react";
import dayjs from "dayjs";

export function Tracking({ cart }) {
    const { orderId, productId } = useParams();
    const [order, setOrder] = useState(null);

    /* 
        Whenever orderId has been given in the URL, this useEffect() gets that particular order object from the backend 
    */
    useEffect(() => {
        const getTrackingData = async () => {
            const response = await axios.get(`/api/orders/${orderId}?expand=products`);
            setOrder(response.data);
        };

        getTrackingData();
    }, [orderId]);

    /* If the order isn't found it returns nothing */
    if (!order) { return null; }

    /* 
        If order has been found then, using the productId the required product is extracted from the orders object  
    */
    const product = order.products.find((product) => {
        return product.productId === productId;
    })

    const totalDeliveryTime = product.estimatedDeliveryTimeMs - order.orderTimeMs;
    // const timePassedMs = dayjs().valueOf() - order.orderTimeMs;
    const timePassedMs = totalDeliveryTime * 0.3;
    const deliveryPercent = (timePassedMs / totalDeliveryTime) * 100;

    let isPreparing = false;
    let isShipped = false;
    let isDelivered = false;
    if(deliveryPercent <= 33) {
        isPreparing = true;
    } else if (deliveryPercent < 100) {
        isShipped = true;
    } else {
        isDelivered = true;
    }


    return (
        <>

            <link rel="icon" type="image/svg+xml" href="tracking-favicon.png" />

            <title>Tracking</title>

            <Header cart={cart} />

            <div className="tracking-page">
                <div className="order-tracking">
                    <Link className="back-to-orders-link link-primary" to="/orders">
                        View all orders
                    </Link>

                    <div className="delivery-date">
                        {deliveryPercent < 100 && (<>Arriving on </>)}
                        {deliveryPercent === 100 && (<>Delivered on </>)}
                        {dayjs(product.estimatedDeliveryTimeMs).format('dddd, MMMM D')}
                    </div>

                    <div className="product-info">
                        {product.product.name}
                    </div>

                    <div className="product-info">
                        Quantity: {product.quantity}
                    </div>

                    <img className="product-image" src={product.product.image} />

                    <div className="progress-labels-container">
                        <div className={`progress-label ${isPreparing && 'current-status'}`}>
                            Preparing
                        </div>
                        <div className={`progress-label ${isShipped && 'current-status'}`}>
                            Shipped
                        </div>
                        <div className={`progress-label ${isDelivered && 'current-status'}`}>
                            Delivered
                        </div>
                    </div>

                    <div className="progress-bar-container">
                        <div className="progress-bar" style={{width: `${deliveryPercent}%`}}></div>
                    </div>
                </div>
            </div>

        </>
    );
}