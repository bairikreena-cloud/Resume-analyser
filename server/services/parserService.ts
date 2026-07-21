import { createRequire } from "module";
import mammoth from "mammoth";

const require = createRequire(import.meta.url);
const pdfParse = require("pdf-parse");

export class ParserService {
  /**
   * Extracts raw text from a PDF or DOCX file buffer
   */
  static async extractText(buffer: Buffer, mimeType: string): Promise<string> {
    if (mimeType === "application/pdf") {
      return this.parsePDF(buffer);
    } else if (
      mimeType === "application/vnd.openxmlformats-officedocument.wordprocessingml.document" ||
      mimeType === "application/msword"
    ) {
      return this.parseDOCX(buffer);
    } else {
      throw new Error("Unsupported file format. Please upload a PDF or DOCX file.");
    }
  }

  /**
   * Helper to parse PDF buffer
   */
  private static async parsePDF(buffer: Buffer): Promise<string> {
    try {
      const data = await pdfParse(buffer);
      if (!data || !data.text) {
        throw new Error("PDF file appears to be empty or unreadable.");
      }
      return this.cleanText(data.text);
    } catch (error: any) {
      console.error("PDF parsing error:", error);
      throw new Error(`Failed to parse PDF: ${error.message || error}`);
    }
  }

  /**
   * Helper to parse DOCX buffer
   */
  private static async parseDOCX(buffer: Buffer): Promise<string> {
    try {
      const result = await mammoth.extractRawText({ buffer });
      if (!result || !result.value) {
        throw new Error("DOCX file appears to be empty or unreadable.");
      }
      return this.cleanText(result.value);
    } catch (error: any) {
      console.error("DOCX parsing error:", error);
      throw new Error(`Failed to parse DOCX: ${error.message || error}`);
    }
  }

  /**
   * Standardizes text formatting and eliminates redundant spacing
   */
  private static cleanText(text: string): string {
    if (!text) return "";
    return text
      .replace(/\r\n/g, "\n")
      .replace(/\r/g, "\n")
      .replace(/[ \t]+/g, " ") // Clean multiple spaces/tabs
      .replace(/\n\s*\n+/g, "\n\n") // Clean multiple consecutive newlines
      .trim();
  }
}
