import { Router } from "express";
import { upload } from "../middlewares/upload.ts";
import { AnalyzeController } from "../controllers/analyzeController.ts";

const router = Router();

// Endpoint: POST /api/analyze
// Accepts multipart/form-data with a single file field 'resume' and body field 'jobDescription'
router.post("/analyze", upload.single("resume"), AnalyzeController.analyze);

export default router;
