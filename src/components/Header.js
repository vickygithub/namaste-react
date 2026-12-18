import React from "react";
import { LOGO_URL } from "../utils/constants/urls";
import { Link } from "react-router-dom";

const Header = () => {
    return (
        <div className="header">
            <div className="logo-container">
                <img
                className="logo"
                src={LOGO_URL}
                alt="NamasteEats logo"
                />
                <span className="brand-name">Namaste<span className="brand-accent">Eats</span></span>
            </div>
            <div className="nav-items">
                <ul>
                    <li className="active"><Link to="/">Home</Link></li>
                    <li><Link to="/about">About Us</Link></li>
                    <li><Link to="/contact">Contact Us</Link></li>
                    <li className="cart-item">
                        Cart
                        <span className="cart-count">0</span>
                    </li>
                    <li className=""><Link to="/grocery">Grocery</Link></li>
                </ul>
            </div>
        </div>
    )
}

export default Header;
