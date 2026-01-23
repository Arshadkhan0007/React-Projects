import axios from 'axios';
import { useState, useEffect } from 'react';
import { CheckoutHeader } from './CheckoutHeader';
import { OrderSummary } from './OrderSummary';
import { PaymentSummary } from './PaymentSummary';
import './CheckoutPage.css';

export function CheckoutPage({ cart, loadCart }) {

    const [deliveryOptions, setDeliveryOptions] = useState([]);
    const [paymentSummary, setPaymentSummary] = useState(null);

    /* Loads delivery options from the back-end once after this page gets loaded */
    useEffect(() => {
        const getCheckoutData = async () => {
            const response = await axios.get('/api/delivery-options?expand=estimatedDeliveryTime');
            setDeliveryOptions(response.data);
        }

        getCheckoutData();
    }, []);

    /* 
        Loads delivery options from the back-end once after this page gets loaded and when anything is added into the cart 
    */
    useEffect(() => {
        const updatePaymentSummary = async () => {
            const response = await axios.get('/api/payment-summary');
            setPaymentSummary(response.data);
        }

        updatePaymentSummary();
    }, [cart]);

    return (
        <>

            <link rel="icon" type="image/svg+xml" href="/vite.svg" />

            <title>Chechout</title>

            <CheckoutHeader />

            <div className="checkout-page">
                <div className="page-title">Review your order</div>

                <div className="checkout-grid">
                    <OrderSummary
                        cart={cart}
                        deliveryOptions={deliveryOptions}
                        loadCart={loadCart}
                    />

                    <PaymentSummary
                        paymentSummary={paymentSummary}
                        loadCart={loadCart}
                    />
                </div>
            </div>
        </>
    );
}