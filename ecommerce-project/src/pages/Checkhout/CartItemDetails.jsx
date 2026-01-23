import axios from "axios";
import { formatMoney } from "../../utils/money";
import { useState } from "react";

export function CartItemDetails({ item, loadCart }) {
    const [updatingQuantity, setUpdatingQuantity] = useState(false);
    const [updatedQuantity, setUpdatedQuantity] = useState(item.quantity);

    /* 
        Deletes an item from the cart 
    */
    const deleteCartItem = async () => {
        await axios.delete(`/api/cart-items/${item.productId}`);
        await loadCart();
    };

    /* 
        This function sets updatingQuantity (useState) to true, which indicates that now the quantity can be updated 
    */
    const updateCartItemQuantity = () => {
        setUpdatingQuantity(true);
    }

    /* 
        This function sets the updateQuantity (useState) to the selected value 
    */
    const updateQuantity = (event) => {
        if(event.key === "Enter") {
            saveCartItemQuantity(Number(event.target.value));
        } else if (event.key === "Escape") {
            setUpdatingQuantity(false);
        } else {
            setUpdatedQuantity(Number(event.target.value));
        }
    };

    /* 
        Once the save button has been hit this function updates the quantity in the backend 
    */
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
                {/* This element changes between text and input type number based on updatingQuantity (useState) */}
                <span>
                    Quantity: 
                    {
                        updatingQuantity 
                        ? (<input 
                                className="quantity-selector" 
                                type="number" 
                                step="1" 
                                min="1" 
                                max="10" 
                                value={updatedQuantity} 
                                onChange={updateQuantity} 
                                onKeyDown={updateQuantity}></input>)
                        : (<span className="quantity-label">{item.quantity}</span>)
                    }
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