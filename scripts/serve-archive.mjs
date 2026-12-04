import { createServer } from "node:http";
import { parseArgs } from "node:util";
import nextEnv from "@next/env";
import next from "next";

const { values } = parseArgs({
  options: { dev: { type: "boolean", default: false }, port: { type: "string", short: "p" }, hostname: { type: "string", short: "H" } },
});
const dev = values.dev;
const hostname = values.hostname ?? process.env.HOST ?? (process.env.PORT ? "0.0.0.0" : "127.0.0.1");
const port = Number(values.port ?? process.env.PORT ?? 3000);
if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error("Invalid HTTP port.");
process.env.NODE_ENV ??= dev ? "development" : "production";
nextEnv.loadEnvConfig(process.cwd(), dev);

// 两套应用共用已有模型配置。原版入口使用原版 HTTP 路由，其余工坊路由由 Next 处理。
process.env.LLM_API_BASE_URL ??= process.env.LLM_BASE_URL ?? "";
process.env.LLM_API_MODEL ??= process.env.LLM_MODEL ?? "";
const { handleArchive } = await import("../archive/server/app.mjs");
const app = next({ dev, hostname, port });
await app.prepare();
const handleNext = app.getRequestHandler();
const handleUpgrade = app.getUpgradeHandler();

const server = createServer(async (req, res) => {
  try {
    const pathname = new URL(req.url, "http://localhost").pathname;
    const slug = /^\/cases\/([a-z0-9][a-z0-9_-]{0,63})$/.exec(pathname)?.[1];
    if (slug && req.method === "GET") {
      res.writeHead(302, { Location: `/play.html?case=${encodeURIComponent(slug)}` });
      res.end();
      return;
    }
    if (/^\/(?:_next|art|api\/(?:sources|story|featured)|play)(?:\/|$)/.test(pathname) ||
        pathname === "/create" || pathname === "/favicon.ico") {
      await handleNext(req, res);
      return;
    }
    await handleArchive(req, res);
  } catch {
    if (res.headersSent) { res.end(); return; }
    res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("The server could not complete the request.");
  }
});
server.on("upgrade", handleUpgrade);
server.listen(port, hostname, () => console.log(`The Case Archive is ready at http://${hostname}:${port}`));
