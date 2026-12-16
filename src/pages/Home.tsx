import { useState } from "react";
import instruments from "../instruments";
import InstrumentCard from "../components/InstrumentCard";

function Home() {
    const [search, setSearch] = useState("");

    const results = instruments.filter(instrument => {
        const text = instrument.name + " " + instrument.type;
        return text.toLowerCase().includes(search.trim().toLowerCase());
    });

    return (
        <main>
            <h2>Welcome to Our Website</h2>
            <p>Learn about different musical instruments and how they are played.</p>
            <h2>Our Instruments</h2>
            <label htmlFor="search">Search Instruments: </label>
            <input type="text" id="search" placeholder="Search by name or type"
                value={search} onChange={event => setSearch(event.target.value)} />
            <p>Search results: {results.length}</p>
            {results.length === 0 && <p>No instruments found.</p>}
            {results.map(instrument => (
                <InstrumentCard key={instrument.id} instrument={instrument} />
            ))}
            <h2>More Options</h2>
            <ul>
                <li><a href="login.html">Login</a></li>
            </ul>
        </main>
    );
}

export default Home;
