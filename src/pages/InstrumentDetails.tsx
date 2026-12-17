import { useRef, useState } from "react";
import type { Instrument } from "../instruments";

function InstrumentDetails({ instrument }: { instrument: Instrument }) {
    const sound = useRef<HTMLAudioElement>(null);
    const [message, setMessage] = useState("");

    function playSound() {
        if (sound.current !== null) {
            sound.current.currentTime = 0;
            setMessage("");
            sound.current.play().catch(() => {
                setMessage("Unable to play sound.");
            });
        }
    }

    return (
        <main className="bg-white w-[94%] max-w-[840px] mx-auto my-5 p-5 rounded flex-1">
            <img className="w-[220px] max-w-full rounded mb-4" src={instrument.image} alt={instrument.name} />
            <h2 className="text-2xl font-bold text-[#654321] mb-2">About the {instrument.name}</h2>
            <p className="mb-2">Type: {instrument.type}</p>
            <p>{instrument.description}</p>
            <h2 className="text-xl font-bold text-[#654321] mt-5 mb-3">Listen to the {instrument.name}</h2>
            <audio ref={sound} src={instrument.sound} preload="none" />
            <button className="bg-[#654321] text-white px-5 py-2 rounded cursor-pointer hover:bg-[#80552b]"
                type="button" onClick={playSound}>Play Sound</button>
            {message !== "" && <p className="mt-2" role="status">{message}</p>}
            <p className="mt-5"><a className="text-[#654321] underline" href="index.html">Back to Home</a></p>
        </main>
    );
}

export default InstrumentDetails;
