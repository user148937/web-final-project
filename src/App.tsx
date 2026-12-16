import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Login from "./pages/Login";
import InstrumentDetails from "./pages/InstrumentDetails";
import instruments from "./instruments";

function App({ page }: { page: string }) {
    let title = "Musical Instruments";
    let content = <Home />;
    const instrument = instruments.find(item => item.id === page);

    if (page === "login") {
        title = "Login";
        content = <Login />;
    } else if (instrument !== undefined) {
        title = instrument.name;
        content = <InstrumentDetails instrument={instrument} />;
    }

    return (
        <>
            <Header title={title} />
            {content}
            <Footer />
        </>
    );
}

export default App;
