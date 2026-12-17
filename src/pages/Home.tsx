import { useState } from "react";
import type { Instrument } from "../instruments";
import InstrumentCard from "../components/InstrumentCard";

function Home({ instruments }: { instruments: Instrument[] }) {
    const [search, setSearch] = useState("");

    const results = instruments.filter(instrument => {
        const text = instrument.name + " " + instrument.type;
        return text.toLowerCase().includes(search.trim().toLowerCase());
    });

    return (
        <main className="bg-white w-[94%] max-w-[840px] mx-auto my-5 p-5 rounded flex-1">
            <h2 className="text-2xl font-bold text-[#654321] mb-2">Welcome to Our Website</h2>
            <p className="mb-5">Learn about different musical instruments and how they are played.</p>
            <h2 className="text-2xl font-bold text-[#654321] mb-3">Our Instruments</h2>
            <label className="block mb-2" htmlFor="search">Search Instruments:</label>
            <input className="border border-gray-400 rounded p-2 w-full sm:w-72"
                type="text" id="search" placeholder="Search by name or type"
                value={search} onChange={event => setSearch(event.target.value)} />
            <p className="my-3" aria-live="polite">Search results: {results.length}</p>
            {results.length === 0 && <p>No instruments found.</p>}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {results.map(instrument => (
                    <InstrumentCard key={instrument.id} instrument={instrument} />
                ))}
            </div>
        </main>
    );
}

export default Home;
