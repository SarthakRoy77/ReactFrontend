import { useState, useEffect } from "react";
import fetchExercises from "../src/useApi.js";

function Exercise({ query }) {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function getData() {
            setLoading(true); // Shows a clean loading state while searching
            try {
                // FIX 1: Pass 'query' as a raw string, not as an object wrapper
                const result = await fetchExercises(query);
                setData(result);
            } catch (error) {
                console.error("Error fetching data:", error);
            } finally {
                setLoading(false);
            }
        }
        getData();
    }, [query]); // FIX 2: Added query here so it re-runs when the user types

    if (loading) return <div className="loading">Searching exercises...</div>;

    const listItems = data.map((exercise, index) => {
        return (
            <li key={exercise.id || index} className="exercise-card">
                <span className="exercise-name">{exercise.name}</span>
                <p className="exercise-desc">{exercise.description}</p>
            </li>
        );
    });

    return (
        <div className="exercise-section">
            <h2 className="section-title">Available Exercises</h2>
            {data.length === 0 ? (
                <div className="no-results">No exercises match your search query.</div>
            ) : (
                <ol className="exercise-list">{listItems}</ol>
            )}
        </div>
    );
}

export default Exercise;
