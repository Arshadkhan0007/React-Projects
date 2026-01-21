import { CartItemDetails } from "./CartItemDetails";
import { DeliveryOptions } from "./DeliveryOptions";

export function CartItemDetailsGrid({ item, deliveryOptions }) {
    return (
        <div className="cart-item-details-grid">
            <img className="product-image" src={item.product.image} />

            <CartItemDetails 
                item={item}
            />

            <DeliveryOptions
                deliveryOptions={deliveryOptions}
                item={item}
            />

        </div>
    );
}