import { CartItemDetails } from "./CartItemDetails";
import { DeliveryOptions } from "./DeliveryOptions";

/* Displays Item details and its delivery options in a grid */
export function CartItemDetailsGrid({ item, deliveryOptions, loadCart }) {
    return (
        <div className="cart-item-details-grid">
            <img className="product-image" src={item.product.image} />

            <CartItemDetails 
                item={item}
                loadCart={loadCart}
            />

            <DeliveryOptions
                deliveryOptions={deliveryOptions}
                item={item}
                loadCart={loadCart}
            />

        </div>
    );
}