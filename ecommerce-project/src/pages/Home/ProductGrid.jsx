import { Product } from "./Product";

/*
    ProductGrid iterates through all products and creates a div for each product and these products are represented as a grid
*/
export function ProductGrid({ products, loadCart }) {

    return (
        <div className="products-grid">

            {
                products.map((product) => {
                    return (
                        <Product
                            key={product.id} 
                            product={product}
                            loadCart={loadCart}
                        />
                    );
                })
            }
        </div>
    );
}