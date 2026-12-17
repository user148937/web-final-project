import { useEffect, useState } from "react";

function useAuth() {
    const [user, setUser] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);
    const [busy, setBusy] = useState(false);
    const [message, setMessage] = useState("");

    useEffect(() => {
        async function checkSession() {
            try {
                const response = await fetch("api/auth/session");
                if (!response.ok) {
                    throw new Error();
                }
                const data = await response.json();
                setUser(data.email);
            } catch {
                setMessage("Unable to connect to the server.");
            } finally {
                setLoading(false);
            }
        }

        checkSession();
    }, []);

    async function login(email: string, password: string) {
        setBusy(true);
        setMessage("");
        try {
            const response = await fetch("api/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email: email.trim(), password })
            });
            const data = await response.json();
            if (response.ok) {
                setUser(data.email);
                setMessage("Login successful!");
            } else {
                setMessage(data.message);
            }
        } catch {
            setMessage("Unable to connect to the server.");
        } finally {
            setBusy(false);
        }
    }

    async function logout() {
        setBusy(true);
        try {
            const response = await fetch("api/auth/logout", { method: "POST" });
            if (!response.ok) {
                throw new Error();
            }
            setUser(null);
            setMessage("Logged out successfully.");
        } catch {
            setMessage("Unable to log out. Please try again.");
        } finally {
            setBusy(false);
        }
    }

    return { user, loading, busy, message, login, logout };
}

export default useAuth;
