/* =========================================================
   Pemindai folder projek/
   Setiap subfolder yang punya index.html otomatis jadi karya.
   Metadata opsional: projek/<folder>/karya.json
   Jalankan langsung untuk membuat projek/daftar.json (hosting statis):
     node scripts/scan-projek.mjs
   ========================================================= */
import { readdir, readFile, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const PROJEK_DIR = path.join(root, "projek");

const SKIP = new Set(["node_modules"]);

function decodeEntities(str) {
  return str
    .replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&nbsp;/g, " ");
}

function pickTag(html, re) {
  const m = html.match(re);
  return m ? decodeEntities(m[1].replace(/\s+/g, " ").trim()) : "";
}

function slug(text) {
  return String(text).toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "karya";
}

function guessCategory(name, title, html) {
  const hay = `${name} ${title}`.toLowerCase();
  if (/\b(game|gim|play|main)\b/.test(hay)) return "game";
  // Halaman yang isinya hampir hanya <canvas> biasanya game.
  if (/<canvas[\s>]/i.test(html) && html.length < 20000) return "game";
  return "web";
}

async function readMeta(dir) {
  try {
    const raw = await readFile(path.join(dir, "karya.json"), "utf8");
    const data = JSON.parse(raw.replace(/^﻿/, ""));
    return data && typeof data === "object" && !Array.isArray(data) ? data : {};
  } catch {
    return {};
  }
}

export async function scanProjek() {
  let entries;
  try {
    entries = await readdir(PROJEK_DIR, { withFileTypes: true });
  } catch {
    return [];
  }

  const works = [];
  for (const entry of entries) {
    if (!entry.isDirectory() || entry.name.startsWith(".") || SKIP.has(entry.name)) continue;
    const dir = path.join(PROJEK_DIR, entry.name);
    const indexPath = path.join(dir, "index.html");
    let html, info;
    try {
      [html, info] = await Promise.all([readFile(indexPath, "utf8"), stat(indexPath)]);
    } catch {
      continue; // folder tanpa index.html dilewati
    }

    const meta = await readMeta(dir);

    // Gambar sampul: karya.json "thumbnail", atau cover/screenshot/thumbnail.(png|jpg|jpeg|webp) di folder.
    let thumbFile = "";
    const files = await readdir(dir).catch(() => []);
    if (typeof meta.thumbnail === "string" && files.includes(meta.thumbnail)) {
      thumbFile = meta.thumbnail;
    } else {
      thumbFile = files.find((f) => /^(cover|screenshot|thumbnail|sampul)\.(png|jpe?g|webp)$/i.test(f)) || "";
    }
    const title = pickTag(html, /<title[^>]*>([\s\S]*?)<\/title>/i) || entry.name;
    const description =
      pickTag(html, /<meta\s+name=["']description["']\s+content=["']([^"']*)["']/i) ||
      pickTag(html, /<meta\s+content=["']([^"']*)["']\s+name=["']description["']/i);
    const shortTitle = title.split(/\s+[—–|-]\s+/)[0].trim();

    const toList = (v) => (Array.isArray(v) ? v.map(String).filter(Boolean) : typeof v === "string" && v ? v.split(",").map((s) => s.trim()).filter(Boolean) : []);
    const category = meta.category === "game" || meta.category === "web" ? meta.category : guessCategory(entry.name, title, html);

    works.push({
      id: "folder-" + slug(entry.name),
      folder: entry.name,
      title: String(meta.title || title),
      thumbTitle: String(meta.thumbTitle || shortTitle).slice(0, 28),
      tagline: String(meta.tagline || (description ? description.slice(0, 60) : "Karya dari folder " + entry.name)),
      creator: String(meta.creator || "Siswa"),
      className: String(meta.className || "-"),
      category,
      description: String(meta.description || description || `Karya ini dimuat otomatis dari folder "projek/${entry.name}".`),
      tech: toList(meta.tech).length ? toList(meta.tech) : ["HTML", "CSS", "JavaScript"],
      howTo: toList(meta.howTo).length ? toList(meta.howTo) : ["Buka pratinjau dan coba langsung di browser."],
      demo: "projek/" + encodeURIComponent(entry.name) + "/",
      thumbnail: thumbFile ? "projek/" + encodeURIComponent(entry.name) + "/" + encodeURIComponent(thumbFile) : "",
      repo: typeof meta.repo === "string" ? meta.repo : "",
      baseLikes: Number(meta.baseLikes) || 0,
      palette: meta.palette && typeof meta.palette === "object" ? meta.palette : null,
      emoji: String(meta.emoji || (category === "game" ? "🎮" : "🌐")),
      award: meta.award ? String(meta.award) : null,
      createdAt: String(meta.createdAt || info.mtime.toISOString().slice(0, 10)),
    });
  }
  return works.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

// Mode CLI: tulis projek/daftar.json untuk hosting statis tanpa server Node.
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const works = await scanProjek();
  await writeFile(path.join(PROJEK_DIR, "daftar.json"), JSON.stringify(works, null, 2) + "\n", "utf8");
  console.log(`daftar.json ditulis: ${works.length} folder karya`);
  for (const w of works) console.log(`  - ${w.folder}  →  ${w.title} [${w.category}]`);
}
