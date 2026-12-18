import React, { useEffect } from "react";
import Search from "./Search";
import RestaurantCard from "./RestaurantCard";
import resList from "../utils/mockData";
import {useState} from "react";
import { filters, searchRestaurants } from "../utils/filters";

const Body = () => {
    // Full restaurant data. A future API response can be stored here with setList.
    
    const [list, setList] = useState(resList);
    const [activeFilter, setActiveFilter] = useState("All");
    const [searchQuery, setSearchQuery] = useState("");
    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = () => {}

    // The visible list is calculated from the full data on every render,
    // so the chip filter and the search text always work together.
    const currentFilter = filters.find((filter) => filter.label === activeFilter);
    const visibleList = searchRestaurants(currentFilter.filterFn(list), searchQuery);

    return (
        <div className="body">
            <Search
                activeFilter={activeFilter}
                onFilterChange={setActiveFilter}
                onSearch={setSearchQuery}
            />
            <h2 className="section-title">Restaurants near you</h2>
            <div className="res-container">
                {visibleList.map((restaurant) => (
                    <RestaurantCard key={restaurant.id} resData={restaurant} />
                ))}
                {visibleList.length === 0 && (
                    <p className="no-results">No restaurants found. Try a different search or filter.</p>
                )}
            </div>
        </div>
    )
}


export default Body;
