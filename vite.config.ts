import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react({
      babel: {
        plugins: [["babel-plugin-react-compiler"]],
      },
    }),
  ],
  server: {
    proxy: {
      // proxy all API requests to the backend
      "/auth": {
        target: "http://localhost:8000",
        changeOrigin: true,
      },
      "/avocats": {
        target: "http://localhost:8000",
        changeOrigin: true,
      },
      "/huissiers": {
        target: "http://localhost:8000",
        changeOrigin: true,
      },
    },
  },
});
