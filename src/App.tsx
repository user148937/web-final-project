import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Login from "./pages/Login";
import InstrumentDetails from "./pages/InstrumentDetails";
import useInstruments from "./hooks/useInstruments";
import useAuth from "./hooks/useAuth";

function App({ page }: { page: string }) {
    const { instruments, loading, error } = useInstruments();
    const auth = useAuth();
    const instrument = instruments.find(item => item.id === page);
    let title = "Musical Instruments";
    let content;

    if (page === "login") {
        title = auth.user ? "My Account" : "Login";
        content = <Login auth={auth} />;
    } else if (loading) {
        content = <main className="bg-white w-[94%] max-w-[840px] mx-auto my-5 p-5 rounded flex-1">Loading instruments...</main>;
    } else if (error) {
        content = <main className="bg-white w-[94%] max-w-[840px] mx-auto my-5 p-5 rounded flex-1" role="alert">{error}</main>;
    } else if (page === "index") {
        content = <Home instruments={instruments} />;
    } else if (instrument !== undefined) {
        title = instrument.name;
        content = <InstrumentDetails instrument={instrument} />;
    } else {
        content = <main className="bg-white w-[94%] max-w-[840px] mx-auto my-5 p-5 rounded flex-1">Instrument not found.</main>;
    }

    return (
        <>
            <Header title={title} page={page} user={auth.user} />
            {content}
            <Footer />
        </>
    );
}

export default App;
