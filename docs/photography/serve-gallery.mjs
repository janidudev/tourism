import { createServer } from "node:http";
import { readFileSync, writeFileSync, renameSync } from "node:fs";
import { resolve, sep, extname } from "node:path";
import { fileURLToPath } from "node:url";

const docs = fileURLToPath(new URL("./", import.meta.url));
const publicImages = fileURLToPath(new URL("../../public/assets/images/", import.meta.url));
const port = Number(process.argv[2] || 3491);
const manifest = resolve(docs, "APPROVED_IMAGES.json");
const catalogue = JSON.parse(readFileSync(resolve(docs, "IMAGE_CANDIDATES.json"), "utf8"));
const requirements = new Map(catalogue.requirements.map((item) => [item.id, item]));
const parseManifest = () => JSON.parse(readFileSync(manifest, "utf8"));
const contentType = { ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".json": "application/json; charset=utf-8", ".webp": "image/webp", ".jpg": "image/jpeg" };
const allowed = new Set(["index.html", "gallery.css", "gallery.js", "IMAGE_CANDIDATES.json", "APPROVED_IMAGES.json"]);

function json(response, status, body) {
  response.writeHead(status, { "Content-Type": contentType[".json"], "Cache-Control": "no-store" });
  response.end(JSON.stringify(body));
}

const server = createServer(async (request, response) => {
  try {
    const url = new URL(request.url, "http://127.0.0.1:" + port);
    const pathname = decodeURIComponent(url.pathname);
    if (pathname === "/approval" && request.method === "POST") {
      if (request.headers.origin !== url.origin || request.headers["content-type"] !== "application/json") {
        return json(response, 403, { error: "Open the gallery from its local server." });
      }
      let raw = "";
      for await (const chunk of request) {
        raw += chunk.toString();
        if (raw.length > 4096) return json(response, 413, { error: "Decision too large." });
      }
      let decision;
      try { decision = JSON.parse(raw); } catch { return json(response, 400, { error: "Invalid JSON." }); }
      const { requirement, candidate, action, note = "" } = decision || {};
      const item = requirements.get(requirement);
      if (!item || !["approve", "reject", "alternative"].includes(action) ||
          (action !== "alternative" && !item.candidateIds.includes(candidate)) ||
          typeof note !== "string" || note.length > 2000) {
        return json(response, 400, { error: "Invalid requirement or decision." });
      }
      const state = parseManifest();
      const entry = state.decisions[requirement] ??= { approvedCandidate: null, candidates: {}, alternative: null };
      const updatedAt = new Date().toISOString();
      if (action === "alternative") {
        entry.alternative = { note, updatedAt };
        if (entry.approvedCandidate) delete entry.candidates[entry.approvedCandidate];
        entry.approvedCandidate = null;
      } else {
        if (action === "approve") {
          if (entry.approvedCandidate && entry.approvedCandidate !== candidate) delete entry.candidates[entry.approvedCandidate];
          entry.approvedCandidate = candidate;
          entry.alternative = null;
        } else if (entry.approvedCandidate === candidate) {
          entry.approvedCandidate = null;
        }
        entry.candidates[candidate] = { status: action === "approve" ? "approved" : "rejected", note, updatedAt };
      }
      const temporary = manifest + ".tmp";
      writeFileSync(temporary, JSON.stringify(state, null, 2) + "\n");
      renameSync(temporary, manifest);
      return json(response, 200, state);
    }
    if (request.method !== "GET") return json(response, 405, { error: "Method unavailable." });
    let file;
    if (pathname.startsWith("/assets/images/")) {
      const parent = resolve(publicImages);
      file = resolve(parent, pathname.slice("/assets/images/".length));
      if (!file.startsWith(parent + sep) || extname(file) !== ".webp") return json(response, 404, {});
    } else if (/^\/previews\/[\w-]+\.jpg$/.test(pathname)) {
      file = resolve(docs, pathname.slice(1));
    } else {
      const entry = pathname === "/" ? "index.html" : pathname.slice(1);
      if (!allowed.has(entry)) return json(response, 404, { error: "File not found." });
      file = resolve(docs, entry);
    }
    const data = readFileSync(file);
    response.writeHead(200, { "Content-Type": contentType[extname(file)] || "application/octet-stream", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" });
    response.end(data);
  } catch (error) {
    json(response, error.code === "ENOENT" ? 404 : 500, { error: "Could not access the gallery file." });
  }
});

server.listen(port, "127.0.0.1", () => console.log("Photography review gallery at http://127.0.0.1:" + port));
