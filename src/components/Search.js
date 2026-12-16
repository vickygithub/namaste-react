import React from "react";

const Search = () => {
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
                <button className="filter-chip active">All</button>
                <button className="filter-chip">Top Rated</button>
                <button className="filter-chip">Fast Delivery</button>
                <button className="filter-chip">Pure Veg</button>
                <button className="filter-chip">Offers</button>
            </div>
        </div>
    )
}

export default Search;
