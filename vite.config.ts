
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import { api } from "./server/api";

export default defineConfig({
    publicDir: "media",
    plugins: [
        tailwindcss(),
        {
            name: "music-api",
            configureServer(server) {
                server.middlewares.use(api);
            },
            configurePreviewServer(server) {
                server.middlewares.use(api);
            }
        }
    ],
    base: "./",
    build: {
        rollupOptions: {
            input: {
                index: "index.html",
                oud: "oud.html",
                guitar: "guitar.html",
                piano: "piano.html",
                violin: "violin.html",
                login: "login.html"
            }
        }
    }
});
