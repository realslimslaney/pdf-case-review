// The smoke harness needs only these files and the downloaded PDF.js distribution.

import { readFile, realpath } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, join, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = await realpath(fileURLToPath(new URL("../..", import.meta.url)));
const vendor = join(root, "vendor", "pdfjs") + sep;
const harnessFiles = new Set(
  [
    "dist/webview/main.js",
    "media/webview.css",
    "test/e2e/.out/index.html",
    "test/e2e/.out/high-contrast.html",
    "test/e2e/stub.js",
    "test/fixtures/generated/sample-case.pdf",
  ].map((name) => join(root, name)),
);
const port = Number(process.env.PORT ?? 8123);

const types = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".mjs": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".pdf": "application/pdf",
  ".wasm": "application/wasm",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".gif": "image/gif",
  ".ttf": "font/ttf",
  ".ftl": "text/plain",
};

createServer(async (request, response) => {
  try {
    const { pathname } = new URL(request.url, "http://127.0.0.1");
    const file = join(root, pathname);
    if (/^[\w./-]+$/.test(pathname) && (harnessFiles.has(file) || file.startsWith(vendor))) {
      // A link in a generated asset directory must not expose its target elsewhere.
      if ((await realpath(file)) === file) {
        const bytes = await readFile(file);
        response.writeHead(200, { "content-type": types[extname(file)] ?? "application/octet-stream" });
        response.end(bytes);
        return;
      }
    }
  } catch {
    // Missing files and malformed URLs both get the same response.
  }
  response.writeHead(404);
  response.end();
}).listen(port, "127.0.0.1", () => {
  process.stdout.write(`serving smoke fixtures on http://127.0.0.1:${port}\n`);
});
