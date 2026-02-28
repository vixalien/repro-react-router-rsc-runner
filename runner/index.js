import { createServer } from "vite";

const server = await createServer({
  root: "../app",
});
await server.listen();

server.printUrls();
server.bindCLIShortcuts({ print: true });
