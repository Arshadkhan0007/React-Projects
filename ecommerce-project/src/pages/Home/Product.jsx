import axios from "axios";
import { formatMoney } from "../../utils/money";
import { useState } from "react";
import CheckmarkIcon from "../../assets/images/icons/checkmark.png"

export function Product({ product, loadCart }) {

    const [quantity, setQuantity] = useState(1);
    /* Here isAdded it not directly shown in UI but it does affect element, so it has to be in useState() */
    const [isAdded, setIsAdded] = useState(false);

    /* 
        addToCart() function sends a post request to backend to update quantity of an item  in the cart.
        Then calls loadCart() so the changes are reflected on the UI
        
        It also sets isAdded to true so that, UI element are visible (`chekmark` Added) for some time (2 sec) and then sets isAdded back to false making UI element are invisible again.
    */
    const addToCart = async () => {
        await axios.post("/api/cart-items", {
            productId: product.id,
            quantity
        });
        await loadCart();

        setIsAdded(true);
        const timerId = setTimeout(() => {
            setIsAdded(false);
            clearTimeout(timerId);
        }, 2000);

    };

    /* 
        selectQuantity() function updates the quantity (useState) so that it is reflected on the UI 
        Later on when the save button is clicked addToCart() function is called to update the item's quantity.
    */
    const selectQuantity = (event) => {
        setQuantity(Number(event.target.value));
    }

    return (
        <div className="product-container">
            <div className="product-image-container">
                <img className="product-image"
                    src={product.image} />
            </div>

            <div className="product-name limit-text-to-2-lines">
                {product.name}
            </div>

            <div className="product-rating-container">
                <img className="product-rating-stars"
                    src={`images/ratings/rating-${product.rating.stars * 10}.png`} />
                <div className="product-rating-count link-primary">
                    {product.rating.count}
                </div>
            </div>

            <div className="product-price">
                {formatMoney(product.priceCents)}
            </div>

            <div className="product-quantity-container">
                <select value={quantity} onChange={selectQuantity}>
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                    <option value="4">4</option>
                    <option value="5">5</option>
                    <option value="6">6</option>
                    <option value="7">7</option>
                    <option value="8">8</option>
                    <option value="9">9</option>
                    <option value="10">10</option>
                </select>
            </div>

            <div className="product-spacer"></div>

            <div className="added-to-cart" style={
                isAdded ? {opacity: 1} : {opacity: 0}
            }>
                <img src={CheckmarkIcon} /> Added
            </div>

            <button className="add-to-cart-button button-primary"
                onClick={addToCart}>
                Add to Cart
            </button>
        </div>
    );
}