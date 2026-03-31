// ResearchMentor AI Server
import "dotenv/config";
import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import { createRequire } from "module";
import axios from "axios";
import * as cheerio from "cheerio";
import cors from "cors";
import fs from "fs";

const require = createRequire(import.meta.url);
const pdf = require("pdf-parse");
const multer = require("multer");
const upload = multer({ storage: multer.memoryStorage() });

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  // ✅ FIX 1: Read PORT from environment (Cloud Run sets this to 8080)
  const PORT = parseInt(process.env.PORT || "3000");

  app.use(cors());
  app.use(express.json({ limit: "50mb" }));

  // API: Health check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // API: PDF Parsing
  app.post("/api/parse-pdf", async (req, res) => {
    try {
      const { base64 } = req.body;
      if (!base64) return res.status(400).json({ error: "No PDF data provided" });

      const buffer = Buffer.from(base64, "base64");
      const data = await pdf(buffer);
      res.json({ text: data.text, numPages: data.numpages });
    } catch (error) {
      console.error("PDF Parse Error:", error);
      res.status(500).json({ error: "Failed to parse PDF" });
    }
  });

  // API: URL Fetching
  app.post("/api/fetch-url", async (req, res) => {
    try {
      const { url } = req.body;
      if (!url) return res.status(400).json({ error: "No URL provided" });

      const response = await axios.get(url, {
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36",
        },
      });

      res.json({ contents: response.data });
    } catch (error) {
      console.error("URL Fetch Error:", error);
      res.status(500).json({ error: "Failed to fetch URL" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");

    // ✅ FIX 2: Inject GEMINI_API_KEY into index.html at runtime
    // This is required because process.env is not available in the browser.
    // Cloud Run provides GEMINI_API_KEY as an env variable at runtime, not build time.
    app.get("/", (req, res) => {
      const htmlPath = path.join(distPath, "index.html");
      let html = fs.readFileSync(htmlPath, "utf8");
      const key = process.env.GEMINI_API_KEY || "";
      html = html.replace(
        "</head>",
        `<script>window.__GEMINI_API_KEY__ = ${JSON.stringify(key)};</script>\n</head>`
      );
      res.setHeader("Content-Type", "text/html");
      res.send(html);
    });

    app.use(express.static(distPath));

    app.get("/*splat", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  // Global error handler
  app.use(
    (
      err: any,
      req: express.Request,
      res: express.Response,
      next: express.NextFunction
    ) => {
      console.error("Global Server Error:", err);
      res.status(err.status || 500).json({
        error: err.message || "Internal Server Error",
        details:
          process.env.NODE_ENV === "development" ? err.stack : undefined,
      });
    }
  );

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });

  process.on("unhandledRejection", (reason, promise) => {
    console.error("Unhandled Rejection at:", promise, "reason:", reason);
  });

  process.on("uncaughtException", (err) => {
    console.error("Uncaught Exception:", err);
  });
}

startServer();
