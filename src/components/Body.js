import React from "react";
import Search from "./Search";
import RestaurantCard from "./RestaurantCard";
import resList from "../utils/mockData";
import {useState} from "react";

const Body = () => {
    const [list, setList] = useState(resList);

    return (
        <div className="body">
            <Search setList={setList}/>
            <h2 className="section-title">Restaurants near you</h2>
            <div className="res-container">
                {list.map((restaurant) => (
                    <RestaurantCard key={restaurant.id} resData={restaurant} />
                ))}
            </div>
        </div>
    )
}


export default Body;
