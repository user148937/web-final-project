export type Instrument = {
    id: string;
    name: string;
    type: string;
    description: string;
    image: string;
    sound: string;
};

const instruments: Instrument[] = [
    {
        id: "oud",
        name: "Oud",
        type: "String instrument",
        description: "The oud is used in Arabic music. It is played with a pick.",
        image: "images/oud.jpg",
        sound: "sounds/oud.wav"
    },
    {
        id: "guitar",
        name: "Guitar",
        type: "String instrument",
        description: "The guitar usually has six strings. It is used in many types of music.",
        image: "images/guitar.jpg",
        sound: "sounds/guitar.wav"
    },
    {
        id: "piano",
        name: "Piano",
        type: "Keyboard instrument",
        description: "The piano has black and white keys. It is played by pressing the keys.",
        image: "images/piano.jpg",
        sound: "sounds/piano.wav"
    },
    {
        id: "violin",
        name: "Violin",
        type: "String instrument",
        description: "The violin has four strings and is usually played with a bow.",
        image: "images/violin.jpg",
        sound: "sounds/violin.wav"
    }
];

export default instruments;
