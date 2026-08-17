import { useState, useEffect } from 'react';

function FetchExercises() {
    const [exercises, setExercises] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const apiUrl = "http://localhost:8000/api/exercises";

        // 1. Declare an async function inside the effect
        async function getExercises() {
            try {
                const response = await fetch(apiUrl);
                if (!response.ok) {
                    throw new Error(`HTTP error! Status: ${response.status}`);
                }
                const data = await response.json();
                // 2. Save data to state to trigger a re-render
                setExercises(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        getExercises();
    }, []); // 3. Empty dependency array ensures this runs once on mount

    // 4. Handle UI states (loading, error, success)
    if (loading) return <p>Loading exercises...</p>;
    if (error) return <p>Error: {error}</p>;

    return (
        <ul>
            {exercises.map((exercise) => (
                <li key={exercise.id}>{exercise.name || exercise.title}</li>
            ))}
        </ul>
    );
}

export default FetchExercises;