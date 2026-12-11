import http from "node:http";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { scanProjek } from "./scripts/scan-projek.mjs";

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
  ".woff": "font/woff",
  ".ttf": "font/ttf",
  ".gif": "image/gif",
  ".avif": "image/avif",
  ".mp3": "audio/mpeg",
  ".wav": "audio/wav",
  ".ogg": "audio/ogg",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  ".wasm": "application/wasm",
  ".webmanifest": "application/manifest+json",
  ".txt": "text/plain; charset=utf-8",
  ".md": "text/plain; charset=utf-8",
};

function forbidden(res) {
  res.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
  res.end("Forbidden");
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);
    let pathname = decodeURIComponent(url.pathname);

    // Daftar folder karya di projek/ (dipindai ulang setiap permintaan).
    if (pathname === "/api/projek") {
      const works = await scanProjek();
      res.writeHead(200, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
      res.end(JSON.stringify(works));
      return;
    }

    if (pathname === "/") pathname = "/index.html";

    // Jangan pernah sajikan file tersembunyi (.env, .git, .vercel) atau node_modules.
    const segments = pathname.split("/").filter(Boolean);
    if (segments.some((s) => s.startsWith(".") || s === "node_modules")) return forbidden(res);

    let target = path.resolve(root, "." + pathname);
    if (!target.startsWith(root + path.sep)) return forbidden(res);

    // Folder → index.html di dalamnya (redirect dulu agar path relatif benar).
    const info = await stat(target).catch(() => null);
    if (info && info.isDirectory()) {
      if (!url.pathname.endsWith("/")) {
        res.writeHead(301, { Location: url.pathname + "/" + url.search });
        res.end();
        return;
      }
      target = path.join(target, "index.html");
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
