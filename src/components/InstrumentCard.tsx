import type { Instrument } from "../instruments";

function InstrumentCard({ instrument }: { instrument: Instrument }) {
    return (
        <div className="border border-stone-300 rounded p-4 text-center">
            <h3 className="text-xl font-bold text-[#654321] mb-2">
                <a className="hover:underline" href={instrument.id + ".html"}>{instrument.name}</a>
            </h3>
            <a href={instrument.id + ".html"}>
                <img className="w-full h-72 object-contain rounded" src={instrument.image} alt={instrument.name} />
            </a>
            <p className="mt-2">{instrument.type}</p>
        </div>
    );
}

export default InstrumentCard;
