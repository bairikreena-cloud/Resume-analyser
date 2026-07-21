import { GoogleGenAI, Type } from "@google/genai";

// Initialize the Google GenAI SDK
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

export class GeminiService {
  /**
   * Compares a resume and a job description to generate detailed ATS analysis
   */
  static async analyzeResume(resumeText: string, jobDescription: string): Promise<any> {
    if (!process.env.GEMINI_API_KEY) {
      throw new Error("GEMINI_API_KEY environment variable is not set. Please add it in your Secrets/Settings panel.");
    }

    const systemInstruction = `
You are an expert Applicant Tracking System (ATS) algorithm, an elite executive recruiter, and a professional resume writer.
Your job is to compare the provided Resume Text with the Job Description and perform a deep, objective analysis.

You MUST evaluate:
1. ATS Score (0-100) based on exact keyword match, critical skills alignment, experience levels, and overall relevance.
2. Resume Score (0-100) representing overall professional writing quality, layout readability, and impact of bullet points.
3. Keyword Score (0-100) based on keyword density of necessary tools, methods, and soft skills listed in the job description.
4. Skill Score (0-100) indicating core alignment of tech stack and soft skills.
5. Strengths: What the candidate does exceptionally well that matches the job description.
6. Weaknesses: Any red flags, gaps in experience, or areas where the resume is weak.
7. Missing Skills: Essential technologies, methodologies, or soft skills mentioned in the job description but not found in the resume.
8. Matched Skills: Skills found in both documents.
9. Summary optimization: Original summary (if exists) and a rewritten, high-impact, keyword-rich version.
10. Experience optimization: Original bullet points or tasks paired with rewritten, results-oriented alternatives using the STAR method (with metrics).
11. Projects optimization: Original project descriptions paired with optimized alternatives emphasizing technologies and business results.
12. Recommendations: Clear, actionable advice to format, structure, or improve the resume.
13. Predictive interview questions: Customized behavioral or technical questions with advice on how to respond.

CRITICAL RULES:
- You must ONLY return a valid JSON object matching the defined schema.
- Do NOT wrap your response in markdown code blocks like \`\`\`json.
- Return raw JSON only.
- Ensure all numbers are integers between 0 and 100.
- If there is no summary or experience section in the resume, provide empty strings or sensible defaults.
`;

    const prompt = `
=== RESUME TEXT ===
${resumeText}

=== JOB DESCRIPTION ===
${jobDescription}
`;

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          systemInstruction,
          temperature: 0.2, // Low temperature for high accuracy and compliance
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              atsScore: { type: Type.INTEGER, description: "ATS matching score from 0 to 100" },
              resumeScore: { type: Type.INTEGER, description: "Resume quality score from 0 to 100" },
              keywordScore: { type: Type.INTEGER, description: "Keyword alignment score from 0 to 100" },
              skillScore: { type: Type.INTEGER, description: "Technical and soft skill score from 0 to 100" },
              strengths: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "List of key professional strengths identified.",
              },
              weaknesses: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "List of potential gaps or weaknesses.",
              },
              missingSkills: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "Critical skills in Job Description missing from the Resume.",
              },
              matchedSkills: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "Skills present in both Job Description and Resume.",
              },
              summary: {
                type: Type.OBJECT,
                properties: {
                  original: { type: Type.STRING, description: "Original professional summary from the resume." },
                  improved: { type: Type.STRING, description: "An optimized, high-impact, keyword-rich professional summary." },
                },
                required: ["original", "improved"],
              },
              experience: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    original: { type: Type.STRING, description: "The original experience statement or bullet point." },
                    improved: { type: Type.STRING, description: "A rewritten, result-driven statement using the STAR method with metrics." },
                  },
                  required: ["original", "improved"],
                },
                description: "Optimized experience bullet points.",
              },
              projects: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    original: { type: Type.STRING, description: "The original project description." },
                    improved: { type: Type.STRING, description: "An improved project description showcasing technical stack and results." },
                  },
                  required: ["original", "improved"],
                },
                description: "Optimized project entries.",
              },
              recommendations: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "List of actionable, step-by-step suggestions to improve the resume layout or impact.",
              },
              interviewQuestions: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    question: { type: Type.STRING, description: "Likely interview question based on resume gaps or role requirements." },
                    context: { type: Type.STRING, description: "Why this question is being asked." },
                    tips: { type: Type.STRING, description: "Tips and guidelines for structuring a stellar answer." },
                  },
                  required: ["question", "context", "tips"],
                },
                description: "Predictive customized interview questions.",
              },
            },
            required: [
              "atsScore",
              "resumeScore",
              "keywordScore",
              "skillScore",
              "strengths",
              "weaknesses",
              "missingSkills",
              "matchedSkills",
              "summary",
              "experience",
              "projects",
              "recommendations",
              "interviewQuestions",
            ],
          },
        },
      });

      const responseText = response.text;
      if (!responseText) {
        throw new Error("Empty response received from the AI model.");
      }

      // Safe JSON parsing
      const result = JSON.parse(responseText.trim());
      return result;
    } catch (error: any) {
      console.error("Gemini service analysis error:", error);
      throw new Error(`AI Analysis failed: ${error.message || error}`);
    }
  }
}
