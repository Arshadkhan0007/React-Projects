import axios from "axios";
import { formatMoney } from "../../utils/money";
import { useState } from "react";

export function CartItemDetails({ item, loadCart }) {
    const deleteCartItem = async () => {
        await axios.delete(`/api/cart-items/${item.productId}`);
        await loadCart();
    };

    const [updatingQuantity, setUpdatingQuantity] = useState(false);
    const [updatedQuantity, setUpdatedQuantity] = useState(item.quantity);

    const updateCartItemQuantity = async () => {
        setUpdatingQuantity(true);
    }
    const updateQuantity = (event) => {
        if(event.key === "Enter") {
            saveCartItemQuantity(Number(event.target.value));
        } else if (event.key === "Escape") {
            setUpdatingQuantity(false);
        } else {
            setUpdatedQuantity(Number(event.target.value));
        }
    };
    const saveCartItemQuantity = async () => {
        await axios.put(`api/cart-items/${item.productId}`, {
            quantity: updatedQuantity
        });
        setUpdatingQuantity(false);
        await loadCart();
    }

    return (

        <div className="cart-item-details">
            <div className="product-name">
                {item.product.name}
            </div>
            <div className="product-price">
                {formatMoney(item.product.priceCents)}
            </div>
            <div className="product-quantity">
                <span>
                    Quantity: 
                    {updatingQuantity 
                    ? (<input className="quantity-selector" type="number" step="1" min="1" max="10" value={updatedQuantity} onChange={updateQuantity} onKeyDown={updateQuantity}></input>)
                    : (<span className="quantity-label">{item.quantity}</span>)}
                </span>
                <span className="update-quantity-link link-primary"
                    onClick={updateCartItemQuantity}>
                    {updatingQuantity
                    ? (<span onClick={saveCartItemQuantity}>Save</span>)
                    : (<>Update</>)}
                </span>
                <span className="delete-quantity-link link-primary" 
                    onClick={deleteCartItem}>
                    Delete
                </span>
            </div>
        </div>
    );
}