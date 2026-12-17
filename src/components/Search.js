import React, { useState } from "react";
import resList from "../utils/mockData";

const filters = [
    { label: "All", apply: (list) => list },
    { label: "Top Rated", apply: (list) => list.filter((res) => res.rating > 4.3) },
    {
        label: "Fast Delivery",
        // deliveryTime is a string like "25–30", so compare the upper limit
        apply: (list) => list.filter((res) => parseInt(res.deliveryTime.split("–")[1]) <= 25),
    },
    { label: "Pure Veg", apply: (list) => list.filter((res) => res.isVeg) },
    { label: "Offers", apply: (list) => list.filter((res) => res.offer.includes("% OFF")) },
];

const Search = (props) => {
    const {setList} = props;
    const [activeFilter, setActiveFilter] = useState("All");

    return (
        <div className="search">
            <div className="search-box">
                <span className="search-icon">⌕</span>
                <input
                    className="search-input"
                    type="text"
                    placeholder="Search for restaurants, cuisines or dishes..."
                />
                <button className="search-btn">Search</button>
            </div>
            <div className="search-filters">
                {filters.map((filter) => (
                    <button
                        key={filter.label}
                        className={`filter-chip ${activeFilter === filter.label ? "active" : ""}`}
                        onClick={() => {
                            setActiveFilter(filter.label);
                            setList(filter.apply(resList));
                        }}
                    >
                        {filter.label}
                    </button>
                ))}
            </div>
        </div>
    )
}

export default Search;
