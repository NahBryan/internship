import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  return {
    base: "/", // Change if deploying to subpath
    plugins: [react()],

    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },

    build: {
      target: "esnext",
      outDir: "dist",
      assetsDir: "assets",
      sourcemap: false,
      minify: "esbuild",
      chunkSizeWarningLimit: 1000,
      rollupOptions: {
        output: {
          manualChunks: {
            react: ["react", "react-dom"],
          },
        },
      },
    },

    css: {
      modules: {
        localsConvention: "camelCaseOnly",
      },
    },

    server: {
      host: "0.0.0.0",
      port: 5173,
      open: false,
      allowedHosts: true,
    },

    preview: {
      port: 8080,
      strictPort: true,
      // 🔥 Middleware for React Router SPA fallback
      proxy: {},
    },

    // Replace process.env.* at build time
    define: {
      "process.env": env,
    },
  };
});
