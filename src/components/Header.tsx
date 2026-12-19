function Header({ title, page, user }: { title: string; page: string; user: string | null }) {
    return (
        <>
            <header className="bg-[#654321] text-white text-center p-5">
                <h1 className="text-4xl font-bold" style={{ fontFamily: 'Georgia, serif' }}> {title}</h1>
            </header>
            <nav className="bg-[#e5d3b3] text-[#654321] flex flex-wrap justify-center gap-2 sm:gap-4 p-3">
                <a href="index.html" aria-current={page === "index" ? "page" : undefined}>Home</a>
                <a href="oud.html" aria-current={page === "oud" ? "page" : undefined}>Oud</a>
                <a href="guitar.html" aria-current={page === "guitar" ? "page" : undefined}>Guitar</a>
                <a href="piano.html" aria-current={page === "piano" ? "page" : undefined}>Piano</a>
                <a href="violin.html" aria-current={page === "violin" ? "page" : undefined}>Violin</a>
                <a href="login.html" aria-current={page === "login" ? "page" : undefined}>{user ? "My Account" : "Login"}</a>
            </nav>
        </>
    );
}

export default Header;
