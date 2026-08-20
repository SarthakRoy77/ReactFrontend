import { useState } from "react"; // 1. Import useState
import Hero from "./Hero.jsx";
import SearchBar from "./SearchBar.jsx"; // 2. Import your new SearchBar
import Exercise from "./Exercise.jsx";

function App() {
    const title = "Explore Exercises To Become A Fitter Person";
    const subtitle = "Filter Through Exercises";

    // 3. Create the state to store the search query string
    const [searchQuery, setSearchQuery] = useState("");

    // 4. Define the onSearch handler function
    const handleSearch = (query) => {
        setSearchQuery(query);
    };

    return (
        <div className="app-container">
            <Hero title={title} subtitle={subtitle} />

            {/* 5. Pass the handleSearch function to the SearchBar component */}
            <SearchBar onSearch={handleSearch} />

            <main>
                {/* 6. Pass the searchQuery state down into the Exercise list component */}
                <Exercise query={searchQuery} />
            </main>
        </div>
    );
}

export default App;
