import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite"; // 👈 Yeh import karna zaroori hai

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(), // 👈 Ab yeh error nahi dega
  ],
  esbuild: {
    loader: "jsx",
    include: /src\/.*\.js$/, // src folder ki .js files mein JSX allow karein
    exclude: [],
  },
  optimizeDeps: {
    esbuildOptions: {
      loader: {
        ".js": "jsx",
      },
    },
  },
});
