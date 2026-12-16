function Header({ title }: { title: string }) {
    return (
        <>
            <header>
                <h1>{title}</h1>
            </header>
            <nav>
                <a href="index.html">Home</a> |
                <a href="oud.html">Oud</a> |
                <a href="guitar.html">Guitar</a> |
                <a href="piano.html">Piano</a> |
                <a href="violin.html">Violin</a> |
                <a href="login.html">Login</a>
            </nav>
            <hr />
        </>
    );
}

export default Header;
