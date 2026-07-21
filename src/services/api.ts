import axios from "axios";
import { AnalysisResult } from "../types.ts";

export class ApiService {
  /**
   * Uploads resume file and job description to backend and returns AI Analysis results
   */
  static async analyzeResume(file: File, jobDescription: string): Promise<AnalysisResult> {
    const formData = new FormData();
    formData.append("resume", file);
    formData.append("jobDescription", jobDescription);

    try {
      const response = await axios.post<AnalysisResult>("/api/analyze", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      return response.data;
    } catch (error: any) {
      console.error("API error details:", error);
      const serverMessage = error.response?.data?.message;
      const genericMessage = error.message || "Connection to analysis server failed.";
      throw new Error(serverMessage || genericMessage);
    }
  }
}
