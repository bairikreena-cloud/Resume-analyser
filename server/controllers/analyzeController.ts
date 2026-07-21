import { Request, Response } from "express";
import { ParserService } from "../services/parserService.ts";
import { GeminiService } from "../services/geminiService.ts";

export class AnalyzeController {
  /**
   * Main handler for the /api/analyze endpoint
   */
  static async analyze(req: Request, res: Response): Promise<void> {
    try {
      const file = req.file;
      const { jobDescription } = req.body;

      // 1. Validation
      if (!file) {
        res.status(400).json({
          error: "Missing resume file.",
          message: "Please upload your resume (PDF or DOCX format).",
        });
        return;
      }

      if (!jobDescription || typeof jobDescription !== "string" || !jobDescription.trim()) {
        res.status(400).json({
          error: "Missing job description.",
          message: "Please provide a valid Job Description to compare against.",
        });
        return;
      }

      // 2. Parse File Buffer to Plain Text
      console.log(`Starting parsing for file: ${file.originalname} (${file.size} bytes)`);
      const resumeText = await ParserService.extractText(file.buffer, file.mimetype);

      if (!resumeText || !resumeText.trim()) {
        res.status(422).json({
          error: "Parsing empty text.",
          message: "Could not extract any readable text from the uploaded resume file.",
        });
        return;
      }

      console.log("Successfully extracted text from resume. Characters:", resumeText.length);

      // 3. Perform AI Analysis with Gemini
      console.log("Sending text and job description to Gemini for comparison...");
      const analysisResult = await GeminiService.analyzeResume(resumeText, jobDescription);

      console.log("Analysis completed successfully. Sending results back to client.");

      // 4. Return complete analysis JSON
      res.status(200).json(analysisResult);
    } catch (error: any) {
      console.error("Resume analysis controller error:", error);
      res.status(500).json({
        error: "Analysis failed.",
        message: error.message || "An unexpected error occurred during resume analysis.",
      });
    }
  }
}
