import { journalApi } from "./server/journal.js";
function attach(server) {
  const api = journalApi();
  server.middlewares.use("/api/journal", api);
  server.httpServer?.once("close", api.close);
}
export default {
  base: "./",
  server: { host: "localhost", strictPort: true },
  preview: { host: "localhost" },
  plugins: [
    {
      name: "local-journal",
      configureServer: attach,
      configurePreviewServer: attach,
    },
  ],
};
