import { useState } from "react";
import type { FormEvent } from "react";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    function handleLogin(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (email.trim() === "student@example.com" && password === "music123") {
            setMessage("Demo login successful!");
        } else {
            setMessage("Incorrect demo email or password.");
        }
    }

    return (
        <main>
            <p>This is a demo login. Do not enter real account details.</p>
            <p>Email: student@example.com</p>
            <p>Password: music123</p>
            <form onSubmit={handleLogin} method="post">
                <label htmlFor="email">Email:</label><br />
                <input type="email" id="email" name="email" value={email}
                    onChange={event => setEmail(event.target.value)} required /><br /><br />
                <label htmlFor="password">Password:</label><br />
                <input type="password" id="password" name="password" value={password}
                    onChange={event => setPassword(event.target.value)} required /><br /><br />
                <button type="submit">Login</button>
            </form>
            <p role="status">{message}</p>
            <p><a href="index.html">Back to Home</a></p>
        </main>
    );
}

export default Login;
