import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig({
   server: {
    host: "0.0.0.0",
    port: 8080,
    allowedHosts: true
  },
  plugins: [
    react(),
    // componentTagger removed for production
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    outDir: "dist",
    sourcemap: false,
    minify: "esbuild",
    target: "esnext", 
    assetsInlineLimit: 4096, 
    cssCodeSplit: true, 
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ["react", "react-dom"], 
        },
      },
    },
  },
});