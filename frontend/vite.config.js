import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Requests starting with /api are sent to the backend
export default defineConfig({
  plugins: [react()],
  server: { proxy: { "/api": "http://localhost:5000" } },
});
