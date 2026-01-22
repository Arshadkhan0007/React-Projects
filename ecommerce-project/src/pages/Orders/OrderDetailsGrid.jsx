import { OrdersDetails } from './OrderDetails';
import { OrderHeader } from './OrderHeader';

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