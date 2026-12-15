import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
    plugin: [react()],
    server: {
        port: 5173,
        proxy: {
            target: "http://localhost:5000",
            changeOrigin: true
        }
    }
})