import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { handleBriefRequest } from "./server/telegram.mjs";

function telegramApi(config: Record<string, string>): Plugin {
  return {
    name: "local-telegram-api",
    configureServer(server) {
      server.middlewares.use("/api/brief", (request, response) => {
        void handleBriefRequest(request, response, config);
      });
    }
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, ".", "");
  return {
    plugins: [react(), telegramApi(env)],
    build: {
      target: "es2022",
      sourcemap: true
    }
  };
});
