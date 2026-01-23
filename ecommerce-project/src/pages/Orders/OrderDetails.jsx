import dayjs from "dayjs";
import BuyAgainIcon from "../../assets/images/icons/buy-again.png";
import { Fragment } from "react";
import { Link } from "react-router"; 
import axios from "axios";

export function OrdersDetails({ order, loadCart }) {

    return (
        <div className="order-details-grid">

            {
                order.products.map((orderProduct) => {

                    /* This is simply a buy again feature */
                    const addItemToCart = async () => {
                        await axios.post('/api/cart-items', {
                            productId: orderProduct.productId,
                            quantity: 1
                        });

                        await loadCart();
                    }

                    return (
                        <Fragment key={orderProduct.product.id}>
                            <div className="product-image-container">
                                <img src={orderProduct.product.image} />
                            </div>

                            <div className="product-details">
                                <div className="product-name">
                                    {orderProduct.product.name}
                                </div>
                                <div className="product-delivery-date">
                                    Arriving on: {dayjs(orderProduct.product.estimatedDeliveryTimeMs).format('MMMM D')}
                                </div>
                                <div className="product-quantity">
                                    Quantity: {orderProduct.quantity}
                                </div>
                                <button className="buy-again-button button-primary" onClick={addItemToCart}>
                                    <img className="buy-again-icon" src={BuyAgainIcon} />
                                    <span className="buy-again-message">Add to Cart</span>
                                </button>
                            </div>

                            <div className="product-actions">
                                {/* This button redirects to tracking page */}
                                <Link to={`/tracking/${order.id}/${orderProduct.product.id}`}>
                                    <button className="track-package-button button-secondary">
                                        Track package
                                    </button>
                                </Link>
                            </div>
                        </Fragment>
                    );
                })
            }
        </div>
    );
}