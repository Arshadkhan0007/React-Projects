import { OrdersDetailsGrid } from './OrderDetailsGrid';
import { OrderHeader } from './OrderHeader';

export function OrderGrid({ orders }) {
    return (
        <div className="orders-grid">
            {
                orders.map((order) => {
                    return (
                        <div key={order.id} className="order-container">
                            <OrderHeader
                                order={order}
                            />

                            <OrdersDetailsGrid
                                order={order}
                            />
                        </div>
                    );
                })
            }
        </div>
    );
}