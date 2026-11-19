import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig(({ mode }) => {
  const env = { ...loadEnv(mode, process.cwd(), ""), ...process.env };
  const port = Number(env.PORT || 8787);
  if (!Number.isInteger(port) || port < 1024 || port > 65535) {
    throw new Error("Invalid backend PORT");
  }
  const target = `http://127.0.0.1:${port}`;
  const apiHeaders: Record<string, string> = env.COPPER_TIDE
    ? { Authorization: `Bearer ${env.COPPER_TIDE}` }
    : {};
  return {
    plugins: [react(), tailwindcss()],
    server: {
      host: "127.0.0.1",
      proxy: {
        "/api": {
          target,
          rewrite: (url) => url.replace(/^\/api/, ""),
          headers: apiHeaders,
        },
        "/media": { target },
      },
    },
    preview: { host: "127.0.0.1" },
  };
});
