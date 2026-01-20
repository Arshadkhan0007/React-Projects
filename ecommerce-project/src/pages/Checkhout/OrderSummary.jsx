import dayjs from "dayjs";
import { CartItemsDetailsGrid } from "./CartItemsDetailsGrid";

export function OrderSummary({cart, deliveryOptions}) {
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

                            <CartItemsDetailsGrid 
                                item={item}
                                deliveryOptions={deliveryOptions}
                            />
                        </div>
                    );
                })
            }
        </div>
    );
}