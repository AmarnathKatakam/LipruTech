import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

const resolveFromRoot = (relativePath: string) => path.resolve(__dirname, relativePath);

// https://vitejs.dev/config/
export default defineConfig({
  server: {
    host: "::",
    port: 8080,
    proxy: {
      "/api": {
        target: "http://localhost:3001",
        changeOrigin: true,
      },
    },
    headers: {
      "X-Frame-Options": "SAMEORIGIN",
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "strict-origin-when-cross-origin",
    },
    hmr: {
      overlay: false,
    },
  },
  preview: {
    headers: {
      "X-Frame-Options": "SAMEORIGIN",
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "strict-origin-when-cross-origin",
    },
  },
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
    dedupe: ["react", "react-dom", "react/jsx-runtime", "react/jsx-dev-runtime"],
  },
  build: {
    outDir: "dist",
    emptyOutDir: true,
    rollupOptions: {
      input: {
        home: resolveFromRoot("index.html"),
        about: resolveFromRoot("about/index.html"),
        services: resolveFromRoot("services/index.html"),
        technologies: resolveFromRoot("technologies/index.html"),
        contact: resolveFromRoot("contact/index.html"),
      },
      output: {
        manualChunks: {
          "react-core": ["react", "react-dom", "react-router-dom"],
          animation: ["framer-motion", "lottie-react"],
          three: ["three", "@react-three/fiber", "@react-three/drei"],
          radix: [
            "@radix-ui/react-accordion",
            "@radix-ui/react-alert-dialog",
            "@radix-ui/react-avatar",
            "@radix-ui/react-dialog",
            "@radix-ui/react-dropdown-menu",
            "@radix-ui/react-navigation-menu",
            "@radix-ui/react-tooltip",
          ],
        },
      },
    },
  },
});
