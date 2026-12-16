import React from "react";

const RestaurantCard = (props) => {
    const { resData } = props;
    const { name, image, offer, rating, cuisines, deliveryTime, costForTwo, location } = resData;

    return (
        <div className="res-card">

            <div className="res-image-container">
                <img
                    className="res-logo"
                    src={image}
                    alt={name}
                />

                <div className="res-offer">
                    {offer}
                </div>
            </div>

            <div className="res-details">

                <div className="res-title">
                    <h3>{name}</h3>
                    <span className="res-rating">
                        ★ {rating}
                    </span>
                </div>

                <p className="res-cuisine">
                    {cuisines.join(", ")}
                </p>

                <div className="res-info">
                    <span>◷ {deliveryTime} mins</span>
                    <span>₹{costForTwo} for two</span>
                </div>

                <div className="res-location">
                    📍 {location}
                </div>

            </div>
        </div>
    );
};

export default RestaurantCard;
