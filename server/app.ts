import express from "express";
import cors from "cors";
import helmet from "helmet";
import analyzeRouter from "./routes/analyze.ts";

const app = express();

// Standard middlewares
app.use(
  helmet({
    contentSecurityPolicy: false, // Turn off CSP during development so preview iframe works flawlessly
    crossOriginEmbedderPolicy: false,
  })
);

app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// Mount routes
app.use("/api", analyzeRouter);

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "healthy", timestamp: new Date().toISOString() });
});

export default app;
