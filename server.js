const fs = require("node:fs");
const http = require("node:http");
const path = require("node:path");

const ROOT = __dirname;
const MIME_TYPES = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".js": "text/javascript; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webp": "image/webp"
};

function loadEnvFile() {
  const envPath = path.join(ROOT, ".env");
  if (!fs.existsSync(envPath)) return;

  fs.readFileSync(envPath, "utf8").split(/\r?\n/).forEach((line) => {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) return;
    const separator = trimmed.indexOf("=");
    if (separator < 1) return;

    const name = trimmed.slice(0, separator).trim();
    let value = trimmed.slice(separator + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    if (!process.env[name]) process.env[name] = value;
  });
}

loadEnvFile();

function sendJson(response, status, data) {
  response.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff"
  });
  response.end(JSON.stringify(data));
}

async function handleNews(response) {
  const domain = process.env.MICROCMS_SERVICE_DOMAIN;
  const apiKey = process.env.MICROCMS_API_KEY;
  if (!domain || !apiKey) {
    sendJson(response, 500, { error: "MicroCMS is not configured on the server." });
    return;
  }

  let apiUrl;
  try {
    const serviceUrl = new URL(domain);
    if (serviceUrl.protocol !== "https:") throw new Error("HTTPS is required");
    apiUrl = new URL("/api/v1/news", serviceUrl);
    apiUrl.searchParams.set("limit", "9");
    apiUrl.searchParams.set("orders", "-date");
  } catch {
    sendJson(response, 500, { error: "MicroCMS service domain is invalid." });
    return;
  }

  try {
    const cmsResponse = await fetch(apiUrl, {
      headers: { "X-MICROCMS-API-KEY": apiKey }
    });
    if (!cmsResponse.ok) {
      console.error("MicroCMS request failed with status", cmsResponse.status);
      sendJson(response, 502, { error: "Unable to fetch announcements from MicroCMS." });
      return;
    }

    const data = await cmsResponse.json();
    response.writeHead(200, {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "public, max-age=60",
      "X-Content-Type-Options": "nosniff"
    });
    response.end(JSON.stringify(data));
  } catch (error) {
    console.error("MicroCMS request failed:", error.message);
    sendJson(response, 502, { error: "Unable to connect to MicroCMS." });
  }
}

function serveStatic(request, response, pathname) {
  let decodedPath;
  try {
    decodedPath = decodeURIComponent(pathname);
  } catch {
    response.writeHead(400).end("Bad request");
    return;
  }

  const relativePath = decodedPath.replace(/^[/\\]+/, "") || "index.html";
  const filePath = path.resolve(ROOT, relativePath);
  if (!filePath.startsWith(ROOT + path.sep) || relativePath.split(/[\\/]/).some((part) => part.startsWith(".")) || ["server.js", "package.json"].includes(relativePath)) {
    response.writeHead(404).end("Not found");
    return;
  }

  fs.stat(filePath, (statError, stat) => {
    if (statError || !stat.isFile()) {
      response.writeHead(404).end("Not found");
      return;
    }

    response.writeHead(200, {
      "Content-Type": MIME_TYPES[path.extname(filePath).toLowerCase()] || "application/octet-stream",
      "X-Content-Type-Options": "nosniff",
      "Cache-Control": "no-cache"
    });
    if (request.method === "HEAD") {
      response.end();
      return;
    }
    fs.createReadStream(filePath).pipe(response);
  });
}

const server = http.createServer((request, response) => {
  if (request.method !== "GET" && request.method !== "HEAD") {
    response.writeHead(405, { Allow: "GET, HEAD" }).end("Method not allowed");
    return;
  }

  const requestUrl = new URL(request.url, "http://localhost");
  if (requestUrl.pathname === "/api/news") {
    handleNews(response);
    return;
  }
  serveStatic(request, response, requestUrl.pathname);
});

const port = Number(process.env.PORT) || 3000;
const host = process.env.HOST || "0.0.0.0";
server.listen(port, host, () => {
  console.log(`Tukubane site running at http://localhost:${port}`);
});
