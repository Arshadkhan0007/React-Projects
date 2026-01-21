import dayjs from "dayjs";
import { CartItemDetailsGrid } from "./CartItemDetailsGrid";

export function OrderSummary({cart, deliveryOptions, loadCart}) {
    return (
        <div className="order-summary">

            {
                deliveryOptions.length > 0 && cart.map((item) => {
                    const selectedDeliveryOption = deliveryOptions.find((deliveryOption) => {
                        return deliveryOption.id === item.deliveryOptionId;
                    })
                    return (
                        <div key={item.productId} className="cart-item-container">
                            <div className="delivery-date">
                                Delivery date: {dayjs(selectedDeliveryOption.estimatedDeliveryTimeMs).format('dddd, MMMM D')}
                            </div>

                            <CartItemDetailsGrid 
                                item={item}
                                deliveryOptions={deliveryOptions}
                                loadCart={loadCart}
                            />
                        </div>
                    );
                })
            }
        </div>
    );
}