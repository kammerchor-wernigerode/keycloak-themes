import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../dist_harness/", import.meta.url));
const contentTypes = {
    ".html": "text/html",
    ".js": "text/javascript",
    ".css": "text/css",
    ".png": "image/png",
    ".svg": "image/svg+xml",
    ".woff2": "font/woff2"
};

createServer(async (request, response) => {
    const requested = normalize(
        new URL(request.url.replace(/^\/+/, "/"), "http://localhost").pathname
    );
    if (requested === "/favicon.ico") {
        response.writeHead(204).end();
        return;
    }
    const file = join(root, requested === "/" ? "index.html" : requested);
    try {
        const body = await readFile(
            file.startsWith(root) ? file : join(root, "index.html")
        );
        response.writeHead(200, {
            "content-type": contentTypes[extname(file)] ?? "application/octet-stream"
        });
        response.end(body);
    } catch {
        response.writeHead(404).end();
    }
}).listen(4173);
