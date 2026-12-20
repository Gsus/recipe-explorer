import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig(({ command }) => ({
	base: command === "build" ? "/recipe-explorer/" : "/",
	plugins: [react(), tailwindcss()],
	server: {
		allowedHosts: [".modal.host"],
	},
}));
