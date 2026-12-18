import React from "react";
import useRestaurantMenu from "../utils/useRestaurantMenu";

const RestaurantMenu = () => {
    //calling custom hook
    const {title, subTitle} = useRestaurantMenu();
    debugger
    return (
        <div className="res-menu">
            <h1>{title}</h1>
            <p>{subTitle}</p>
        </div>
    )
}

export default RestaurantMenu;
