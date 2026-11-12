import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";

/** remixicon ships 5 font formats; every modern browser uses woff2. Keep only that one in the build (saves ~4.5MB of upload & disk). */
function remixWoff2Only(): Plugin {
  return {
    name: "remix-woff2-only",
    apply: "build",
    generateBundle(_o, bundle) {
      for (const [name, chunk] of Object.entries(bundle)) {
        if (chunk.type === "asset" && /remixicon-.*\.(eot|svg|ttf|woff)$/.test(name)) delete bundle[name];
        else if (chunk.type === "asset" && name.endsWith(".css") && typeof chunk.source === "string") {
          chunk.source = chunk.source.replace(/@font-face\{font-family:remixicon;[^}]*\}/, (blk) => {
            const m = blk.match(/url\(([^)]*remixicon[^)]*\.woff2[^)]*)\)/);
            return m ? `@font-face{font-family:remixicon;src:url(${m[1]}) format("woff2");font-display:swap}` : blk;
          });
        }
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), remixWoff2Only()],
  resolve: { alias: { "@": "/src" } },
  server: { port: 5173, proxy: { "/api": "http://localhost:8000", "/static": "http://localhost:8000" } },
  esbuild: { legalComments: "none", drop: process.env.NODE_ENV === "production" ? ["debugger"] : [] },
  build: {
    target: "es2020",
    cssCodeSplit: true,
    sourcemap: false,
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      output: {
        manualChunks: (id) => {
          if (id.includes("node_modules/recharts") || id.includes("node_modules/d3-") || id.includes("node_modules/victory-")) return "charts";
          if (/node_modules\/(react|react-dom|react-router|react-router-dom|scheduler|@remix-run)\//.test(id)) return "vendor";
        },
      },
    },
  },
});
