import { useState } from "react";
import type { FormEvent } from "react";
import type useAuth from "../hooks/useAuth";

function Login({ auth }: { auth: ReturnType<typeof useAuth> }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    async function handleLogin(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        await auth.login(email, password);
        setPassword("");
    }

    return (
        <main className="bg-white w-[94%] max-w-[840px] mx-auto my-5 p-5 rounded flex-1">
            {auth.loading ? <p>Loading account...</p> : auth.user ? (
                <div>
                    <h2 className="text-2xl font-bold text-[#654321] mb-3">Welcome!</h2>
                    <p className="mb-4 break-words">Email: {auth.user}</p>
                    <button className="bg-[#654321] text-white px-5 py-2 rounded cursor-pointer hover:bg-[#80552b]"
                        type="button" onClick={auth.logout} disabled={auth.busy}>Logout</button>
                </div>
            ) : (
                <div>
                    <p className="mb-3">Demo account only. Do not enter real account details.</p>
                    <p>Email: student@example.com</p>
                    <p className="mb-4">Password: music123</p>
                    <form className="max-w-sm" onSubmit={handleLogin} method="post">
                        <label className="block mb-1" htmlFor="email">Email:</label>
                        <input className="border border-gray-400 rounded p-2 w-full mb-4"
                            type="email" id="email" name="email" value={email}
                            onChange={event => setEmail(event.target.value)} autoComplete="off" required />
                        <label className="block mb-1" htmlFor="password">Password:</label>
                        <input className="border border-gray-400 rounded p-2 w-full mb-4"
                            type="password" id="password" name="password" value={password}
                            onChange={event => setPassword(event.target.value)} autoComplete="off" required />
                        <button className="bg-[#654321] text-white px-5 py-2 rounded cursor-pointer hover:bg-[#80552b]"
                            type="submit" disabled={auth.busy}>Login</button>
                    </form>
                </div>
            )}
            <p className="mt-3" role="status">{auth.message}</p>
            <p className="mt-5"><a className="text-[#654321] underline" href="index.html">Back to Home</a></p>
        </main>
    );
}

export default Login;
