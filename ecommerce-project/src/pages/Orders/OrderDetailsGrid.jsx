import { OrdersDetails } from './OrderDetails';
import { OrderHeader } from './OrderHeader';

/* OrderDetailsGrid iterates through orders and creates a div for each order */
export function OrderDetailsGrid({ orders, loadCart }) {
    return (
        <div className="orders-grid">
            {
                orders.map((order) => {
                    return (
                        <div key={order.id} className="order-container">
                            <OrderHeader
                                order={order}
                            />

                            <OrdersDetails
                                order={order}
                                loadCart={loadCart}
                            />
                        </div>
                    );
                })
            }
        </div>
    );
}