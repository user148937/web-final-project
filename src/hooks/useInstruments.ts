import { useEffect, useState } from "react";
import type { Instrument } from "../instruments";

function useInstruments() {
    const [instruments, setInstruments] = useState<Instrument[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function loadInstruments() {
            try {
                const response = await fetch("api/instruments");
                if (!response.ok) {
                    throw new Error("Unable to load instruments.");
                }
                const data: Instrument[] = await response.json();
                setInstruments(data);
            } catch {
                setError("Unable to load instruments. Please try again.");
            } finally {
                setLoading(false);
            }
        }

        loadInstruments();
    }, []);

    return { instruments, loading, error };
}

export default useInstruments;
