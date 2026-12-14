import fs from "node:fs";
import http from "node:http";
import path from "node:path";

const distDir = path.resolve(process.cwd(), "build", "client");
const host = process.env.HOST || "127.0.0.1";
const port = Number(process.env.PORT || 4173);

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".ico": "image/x-icon",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".woff2": "font/woff2",
};

function resolveFile(reqPath) {
  const cleanPath = decodeURIComponent(reqPath.split("?")[0]);
  const normalized = path.posix.normalize(cleanPath);
  const rel = normalized.replace(/^\/+/, "");

  const candidates = [
    path.join(distDir, rel),
    path.join(distDir, rel, "index.html"),
    path.join(distDir, `${rel}.html`),
  ];

  for (const candidate of candidates) {
    if (!candidate.startsWith(distDir)) continue;
    if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
      return { filePath: candidate, status: 200 };
    }
  }

  const spaFallback = path.join(distDir, "__spa-fallback.html");
  if (fs.existsSync(spaFallback)) {
    return { filePath: spaFallback, status: 200 };
  }

  return { filePath: path.join(distDir, "index.html"), status: 200 };
}

const server = http.createServer((req, res) => {
  const { filePath, status } = resolveFile(req.url || "/");
  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(status, { "Content-Type": mimeTypes[ext] || "application/octet-stream" });
  fs.createReadStream(filePath).pipe(res);
});

server.listen(port, host, () => {
  console.log(`Static preview server running at http://${host}:${port}`);
});
