import React from "react";
import { LOGO_URL } from "../utils/constants/urls";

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
                    <li className="active">Home</li>
                    <li>About Us</li>
                    <li>Contact Us</li>
                    <li className="cart-item">
                        Cart
                        <span className="cart-count">0</span>
                    </li>
                </ul>
            </div>
        </div>
    )
}

export default Header;
