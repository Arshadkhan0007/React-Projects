import dayjs from "dayjs";
import BuyAgainIcon from "../../assets/images/icons/buy-again.png";
import { Fragment } from "react";
import axios from "axios";

export function OrdersDetails({ order, loadCart }) {

    return (
        <div className="order-details-grid">

            {
                order.products.map((orderProduct) => {

                    const addItemToCart = async () => {
                        await axios.post('/api/cart-items', {
                            productId: orderProduct.productId,
                            quantity: orderProduct.quantity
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
                                <a href={`/tracking/${order.id}/${orderProduct.product.id}`}>
                                    <button className="track-package-button button-secondary">
                                        Track package
                                    </button>
                                </a>
                            </div>
                        </Fragment>
                    );
                })
            }
        </div>
    );
}