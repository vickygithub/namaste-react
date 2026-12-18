import React, { useState } from "react";
import { filters } from "../utils/filters";

const Search = (props) => {
    const { activeFilter, onFilterChange, onSearch } = props;
    const [searchText, setSearchText] = useState("");

    const handleSearch = () => {
        onSearch(searchText);
    };

    return (
        <div className="search">
            <div className="search-box">
                <span className="search-icon">⌕</span>
                <input
                    className="search-input"
                    type="text"
                    placeholder="Search for restaurants, cuisines or dishes..."
                    value={searchText}
                    onChange={(e) => setSearchText(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === "Enter") handleSearch();
                    }}
                />
                <button className="search-btn" onClick={handleSearch}>Search</button>
            </div>
            <div className="search-filters">
                {filters.map((filter) => (
                    <button
                        key={filter.label}
                        className={`filter-chip ${activeFilter === filter.label ? "active" : ""}`}
                        onClick={() => onFilterChange(filter.label)}
                    >
                        {filter.label}
                    </button>
                ))}
            </div>
        </div>
    )
}

export default Search;
