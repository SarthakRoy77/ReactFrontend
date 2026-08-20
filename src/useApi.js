// Simple, direct API fetch function
async function fetchExercises(query) {
    if (query && query.length > 0) {
        try {
            const response = await fetch(`http://localhost:8000/api/exercise?tag=${query}`);
            const data = await response.json();
            return data;
        } catch (error) {
            console.error("Error fetching jobs:", error);
            return []; // Returns an empty list if it fails so your app doesn't crash
        }
    }
    else {
        try {
            const response = await fetch(`http://localhost:8000/api/exercise`);
            const data = await response.json();
            return data;
        } catch (error) {
            console.error("Error fetching jobs:", error);
            return []; // Returns an empty list if it fails so your app doesn't crash
        }
    }
}

export default fetchExercises;