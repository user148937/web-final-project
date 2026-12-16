import type { Instrument } from "../instruments";

function InstrumentCard({ instrument }: { instrument: Instrument }) {
    return (
        <div className="instrument">
            <h3><a href={instrument.id + ".html"}>{instrument.name}</a></h3>
            <a href={instrument.id + ".html"}>
                <img src={instrument.image} alt={instrument.name} width="180" />
            </a>
            <p>{instrument.type}</p>
        </div>
    );
}

export default InstrumentCard;
