import { useState } from "react";

function SearchBar({ onSearch }) {
    const [query, setQuery] = useState("");

    const handleChange = (e) => {
        const value = e.target.value;
        setQuery(value);
        onSearch(value); // Passes the search term up to the parent component
    };

    const handleClear = () => {
        setQuery("");
        onSearch(""); // Resets the search in the parent component
    };

    return (
        <div className="search-container">
            <div className="search-wrapper">
                {/* Search Glass Icon */}
                <svg className="search-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://w3.org">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                </svg>

                <input
                    type="text"
                    className="search-input"
                    placeholder="Search exercises (e.g., Pushups, Squats)..."
                    value={query}
                    onChange={handleChange}
                />

                {/* Clear Button (only shows when there is text) */}
                {query && (
                    <button className="clear-button" onClick={handleClear} aria-label="Clear search">
                        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://w3.org">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                        </svg>
                    </button>
                )}
            </div>
        </div>
    );
}

export default SearchBar;
