import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import multer from "multer";
import cors from "cors";
import fs from "fs";
import { exec } from "child_process";
import { fileURLToPath } from "url";

import xlsx from "xlsx";
import { kmeans } from "ml-kmeans";
import * as ss from "simple-statistics";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const upload = multer({ dest: "uploads/" });

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json());

  // API Routes
  app.post("/api/upload", upload.single("file"), (req, res) => {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }
    // Return file path and initial metadata
    res.json({
      filename: req.file.originalname,
      path: req.file.path,
      size: req.file.size
    });
  });

  app.post("/api/process-metadata", async (req, res) => {
    const { filePath } = req.body;
    if (!filePath) return res.status(400).json({ error: "No file path" });

    try {
      // Read file using XLSX for universal support
      const workbook = xlsx.readFile(filePath);
      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];
      const jsonData: any[] = xlsx.utils.sheet_to_json(worksheet);

      if (jsonData.length === 0) throw new Error("Empty dataset");

      const columns = Object.keys(jsonData[0]);
      const rows = jsonData.length;
      
      // Sample rows for preview
      const preview = jsonData.slice(0, 5);

      // Analyze variable types and quality
      const variableSummary: any = {};
      const idLikeTerms = ["id", "doc", "codigo", "name", "nombre", "documento", "rfc", "curp", "dni"];

      columns.forEach(col => {
        const values = jsonData.map(row => row[col]).filter(v => v !== undefined && v !== null);
        const missingCount = rows - values.length;
        const uniqueValues = new Set(values).size;
        
        // Simple type detection
        const isNumeric = values.every(v => !isNaN(Number(v)));
        const isDate = values.every(v => !isNaN(Date.parse(v)) && isNaN(Number(v)));
        
        let type = isNumeric ? "quantitative" : isDate ? "temporal" : "categorical";
        
        // Heuristic for ID variables
        if (idLikeTerms.some(term => col.toLowerCase().includes(term)) || uniqueValues === rows) {
          type = "identification";
        }

        variableSummary[col] = {
          type,
          uniqueValues,
          missingCount,
          quality: ((values.length / rows) * 100).toFixed(2)
        };
      });

      res.json({
        rowCount: rows,
        colCount: columns.length,
        columns,
        preview,
        variables: variableSummary
      });

    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Failed to process metadata" });
    }
  });

  app.post("/api/analyze-clustering", async (req, res) => {
    // This will handle the main logic: normalization + EDA + clustering
    // For now, simple mock or JS implementation if python is not available
    const { filePath, variables, config } = req.body;
    
    try {
      const workbook = xlsx.readFile(filePath);
      const jsonData = xlsx.utils.sheet_to_json(workbook.Sheets[workbook.SheetNames[0]]);
      
      // Filter only selected variables and keep them numeric
      const data = jsonData.map((row: any) => {
        const entry: any = {};
        variables.forEach((v: string) => entry[v] = Number(row[v]));
        return entry;
      });

      // 1. EDA Calculation
      const eda: any = {};
      variables.forEach((v: string) => {
        const values = data.map(r => r[v]);
        eda[v] = {
          mean: ss.mean(values),
          median: ss.median(values),
          std: ss.standardDeviation(values),
          min: ss.min(values),
          max: ss.max(values),
          variance: ss.variance(values)
        };
      });

      // 2. Correlation Matrix
      const correlationMatrix: any = [];
      variables.forEach((v1: string) => {
        const row: any = {};
        variables.forEach((v2: string) => {
          row[v2] = ss.sampleCorrelation(data.map(r => r[v1]), data.map(r => r[v2]));
        });
        correlationMatrix.push({ name: v1, ...row });
      });

      // 3. Normalization (Simple Min-Max for now)
      const normalizedData = data.map(row => {
        const normRow: number[] = [];
        variables.forEach(v => {
          const val = row[v];
          const min = eda[v].min;
          const max = eda[v].max;
          normRow.push((val - min) / (max - min || 1));
        });
        return normRow;
      });

      // 4. Clustering (K-Means)
      const kmeansResult = kmeans(normalizedData, config.k || 3, { initialization: 'kmeans++' });
      
      // Profiles
      const clusters = kmeansResult.clusters;
      const clusterCounts = new Array(config.k || 3).fill(0);
      clusters.forEach(c => clusterCounts[c]++);

      res.json({
        eda,
        correlationMatrix,
        clusters: kmeansResult,
        clusterCounts,
        // We'll add AI generated recommendations in next step
      });

    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Analysis failed" });
    }
  });

  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Check python availability (internal test)
  app.get("/api/check-python", (req, res) => {
    exec("python3 --version", (error, stdout, stderr) => {
      res.json({ error, stdout, stderr });
    });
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
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
