import http from "node:http";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const port = Number(process.env.PORT) || 4173;

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
  ".md": "text/plain; charset=utf-8",
};

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);
    let pathname = decodeURIComponent(url.pathname);
    if (pathname === "/") pathname = "/index.html";

    const target = path.resolve(root, "." + pathname);
    if (!target.startsWith(root + path.sep)) {
      res.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Forbidden");
      return;
    }

    const data = await readFile(target);
    const ext = path.extname(target).toLowerCase();
    res.writeHead(200, {
      "Content-Type": types[ext] || "application/octet-stream",
      "Cache-Control": "no-cache",
    });
    res.end(data);
  } catch (err) {
    const notFound = err && err.code === "ENOENT";
    res.writeHead(notFound ? 404 : 500, { "Content-Type": "text/html; charset=utf-8" });
    res.end(
      `<!DOCTYPE html><html lang="id"><meta charset="utf-8"><title>${notFound ? "404" : "500"}</title>` +
        `<body style="font-family:system-ui;padding:40px;background:#fff9f0;color:#16151a">` +
        `<h1 style="font-size:28px">${notFound ? "Halaman tidak ditemukan" : "Terjadi kesalahan server"}</h1>` +
        `<p><a href="/" style="color:#2f5bff">Kembali ke RuangKarya</a></p></body></html>`
    );
  }
});

server.listen(port, () => {
  console.log(`\n  RuangKarya berjalan di http://localhost:${port}\n`);
});
