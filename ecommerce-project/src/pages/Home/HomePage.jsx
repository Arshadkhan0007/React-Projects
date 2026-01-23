import axios from 'axios';
import { useEffect, useState } from 'react';
import { Header } from '../../components/Header';
import { ProductGrid } from './ProductGrid';
import { useSearchParams } from 'react-router';
import './HomePage.css';

export function HomePage({ cart, loadCart }) {

    const [products, setProducts] = useState([]);

    const [searchParams] = useSearchParams();

    const search = searchParams.get("search");

    /* 
        getProductsData() function loads product data from the back-end once after the application has been loaded or when search keyword is provided in the URL as a query param.
        
        If the search keyword is provided then on matching results are returned or else all products are retruned.
    */
    useEffect(() => {
        const getProductsData = async () => {

            if(search) {
                const response = await axios.get(`/api/products?search=${search}`);
                setProducts(response.data);
            } else {
                const response = await axios.get('/api/products');
                setProducts(response.data);
            }
        }

        getProductsData();
    }, [search]);

    return (
        <>
            <link rel="icon" type="image/svg+xml" href="home-favicon.png" />

            <title>E-Commerce Home Page</title>

            <Header cart={cart} />

            <div className="home-page">
                <ProductGrid products={products} loadCart={loadCart} />
            </div>
        </>
    );
}