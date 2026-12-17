import { randomUUID } from "node:crypto";
import type { IncomingMessage, ServerResponse } from "node:http";
import instruments from "./instruments.json";

const demoEmail = "student@example.com";
const demoPassword = "music123";
const sessions = new Map<string, number>();

function send(response: ServerResponse, status: number, data: object) {
    response.statusCode = status;
    response.setHeader("Content-Type", "application/json");
    response.setHeader("Cache-Control", "no-store");
    response.end(JSON.stringify(data));
}

function getSession(request: IncomingMessage): string {
    const cookies = (request.headers.cookie || "").split(";");
    const cookie = cookies.find(item => item.trim().startsWith("musicSession="));
    return cookie ? cookie.trim().slice("musicSession=".length) : "";
}

export async function api(request: IncomingMessage, response: ServerResponse, next: () => void) {
    const path = request.url?.split("?")[0];

    if (!path?.startsWith("/api/")) {
        next();
        return;
    }

    const session = getSession(request);

    if (path === "/api/instruments" && request.method === "GET") {
        send(response, 200, instruments);
    } else if (path === "/api/auth/session" && request.method === "GET") {
        const expires = sessions.get(session) || 0;
        if (expires > Date.now()) {
            send(response, 200, { email: demoEmail });
        } else {
            sessions.delete(session);
            send(response, 200, { email: null });
        }
    } else if (path === "/api/auth/login" && request.method === "POST") {
        if (request.headers["content-type"] !== "application/json") {
            send(response, 400, { message: "Invalid request." });
            return;
        }

        let body = "";
        try {
            for await (const chunk of request) {
                body += chunk.toString();
                if (body.length > 4096) {
                    send(response, 413, { message: "Request is too large." });
                    return;
                }
            }
            const data = JSON.parse(body);

            if (data?.email !== demoEmail || data?.password !== demoPassword) {
                send(response, 401, { message: "Incorrect demo email or password." });
                return;
            }

            for (const [id, expires] of sessions) {
                if (expires <= Date.now()) {
                    sessions.delete(id);
                }
            }
            sessions.delete(session);
            const id = randomUUID();
            sessions.set(id, Date.now() + 3600000);
            response.setHeader("Set-Cookie", "musicSession=" + id + "; Path=/; HttpOnly; SameSite=Strict; Max-Age=3600");
            send(response, 200, { email: demoEmail });
        } catch {
            if (!response.writableEnded) {
                send(response, 400, { message: "Invalid request." });
            }
        }
    } else if (path === "/api/auth/logout" && request.method === "POST") {
        sessions.delete(session);
        response.setHeader("Set-Cookie", "musicSession=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0");
        send(response, 200, { email: null });
    } else {
        send(response, 404, { message: "Not found." });
    }
}
