import dayjs from "dayjs";
import axios from "axios";
import { formatMoney } from "../../utils/money";

export function DeliveryOptions({ deliveryOptions, item, loadCart }) {
    return (
        <div className="delivery-options">
            <div className="delivery-options-title">
                Choose a delivery option:
            </div>

            {
                deliveryOptions.map((option) => {

                    // Default shipping price text
                    let priceString = "FREE Shipping";

                    // If shipping is not free, format the price
                    if (option.priceCents > 0) {
                        priceString = `${formatMoney(option.priceCents)} - Shipping`;
                    }

                    // Function that runs when a delivery option is selected and updates the delivery option in the backend
                    const updateDeliveryOption = async () => {
                        await axios.put(`api/cart-items/${item.productId}`, {
                            deliveryOptionId: option.id
                        });

                        loadCart();
                    }

                    return (
                        <div key={option.id} className="delivery-option"
                            onClick={updateDeliveryOption}>
                            <input type="radio"
                                checked={option.id === item.deliveryOptionId} //Checked if selected
                                onChange={() => {}}
                                className="delivery-option-input"
                                name={`delivery-option-${item.productId}`} />
                            <div>
                                <div className="delivery-option-date">
                                    {dayjs(option.estimatedDeliveryTimeMs).format('dddd, MMMM D')}
                                </div>
                                <div className="delivery-option-price">
                                    {priceString}
                                </div>
                            </div>
                        </div>
                    );
                })
            }
        </div>
    );
}