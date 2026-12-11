import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // three.js is loaded lazily in its own chunk, so its size does not affect first paint
  build: { chunkSizeWarningLimit: 700 },
  // `npm start` serves the built site on Render; allow its *.onrender.com host (and a custom domain)
  preview: { allowedHosts: true },
});
