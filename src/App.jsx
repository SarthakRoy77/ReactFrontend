import { useState } from 'react';
// 1. Import the simple function
import fetchJobs from './useApi.js';

function Hero({ hero }) {
    return (
        <div className="hero">
            <h1>{hero}</h1>
        </div>
    );
}

function Explore({ handleClick, jobs }) {
    return (
        <div className="explore">
            <h6>Explore React Jobs</h6>
            <p>Explore React Jobs and connect with them to get your job according to your portfolio and needs at your website</p>

            {/* 3. The button triggers the fetch directly */}
            <button onClick={handleClick}>Explore</button>

            {/* 4. Display the jobs when they load */}
            <div className="jobs-list" style={{ marginTop: '20px', width: '100%' }}>
                {jobs.map((job, index) => (
                    <p key={index}><strong>{job.name}</strong> - {job.description}</p>
                ))}
            </div>
        </div>
    );
}

function App() {
    const [jobs, setJobs] = useState([]);

    // 2. Simple async handler to get data and set it into state
    const handleExploreClick = async () => {
        const data = await fetchJobs();
        setJobs(data);
    };

    return (
        <>
            <Hero hero={"Become a React Developer"} />
            <Explore handleClick={handleExploreClick} jobs={jobs} />
        </>
    );
}

export default App;
