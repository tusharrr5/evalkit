import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
export default defineConfig(({ mode }) => ({
	publicDir: mode === "showcase" ? "showcase" : "public",
	plugins: [react(), tailwind()],
	server: {
		proxy: {
			"/docs": process.env.API_TARGET || "http://127.0.0.1:8000",
			"/openapi.json": process.env.API_TARGET || "http://127.0.0.1:8000",
			"/api": process.env.API_TARGET || "http://127.0.0.1:8000",
		},
	},
}));
