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
        <main>
            <img src={instrument.image} alt={instrument.name} width="220" />
            <h2>About the {instrument.name}</h2>
            <p>Type: {instrument.type}</p>
            <p>{instrument.description}</p>
            <h2>Listen to the {instrument.name}</h2>
            <audio ref={sound} src={instrument.sound} preload="none" />
            <button type="button" onClick={playSound}>Play Sound</button>
            {message !== "" && <p role="status">{message}</p>}
            <p><a href="index.html">Back to Home</a></p>
        </main>
    );
}

export default InstrumentDetails;
