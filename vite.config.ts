import { defineConfig } from "vite";

export default defineConfig({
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
