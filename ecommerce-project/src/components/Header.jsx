import { NavLink, useNavigate } from 'react-router';
import SearchIcon from "../assets/images/icons/search-icon.png";
import CartIcon from "../assets/images/icons/cart-icon.png";
import WhiteLogo from "../assets/images/logo-white.png";
import MobileWhiteLogo from "../assets/images/mobile-logo-white.png";
import './Header.css';
import { useState } from 'react';

export function Header({ cart }) {

    // Counts the total quantity and stores it in totalQuantity
    // If a value can be calculated from props or state, don’t put it in useState.
    let totalQuantity = 0;
    cart.forEach((item) => {
        totalQuantity += item.quantity;
    })

    // Controlled input
    const [searchText, setSearchText] = useState("");
    const saveSearchText = (event) => {
        setSearchText(event.target.value)
    }

    // If a keyword in entered on the search bar and then enter is pressed, it'll navigate to the home page with the search keyword as query parameters, then homepage loads matching items.
    const navigate = useNavigate();
    const navigateToHome = (event) => {
        if(event.key !== "Enter") {
            return; 
        }
        navigate(`/?search=${searchText}`);
    }

    return (
        <div className="header">
            <div className="left-section">
                <NavLink to="/" className="header-link">
                    <img className="logo"
                        src={WhiteLogo} />
                    <img className="mobile-logo"
                        src={MobileWhiteLogo} />
                </NavLink>
            </div>

            <div className="middle-section">
                <input 
                    className="search-bar" 
                    type="text" 
                    placeholder="Search" 
                    value={searchText} 
                    onChange={saveSearchText}
                    onKeyDown={navigateToHome}
                    />

                <button className="search-button">
                    <img className="search-icon" src={SearchIcon} onClick={navigateToHome} />
                </button>
            </div>

            <div className="right-section">
                <NavLink className="orders-link header-link" to="/orders">

                    <span className="orders-text">Orders</span>
                </NavLink>

                <NavLink className="cart-link header-link" to="/checkout">
                    <img className="cart-icon" src={CartIcon} />
                    <div className="cart-quantity">{totalQuantity}</div>
                    <div className="cart-text">Cart</div>
                </NavLink>
            </div>
        </div>
    );
}