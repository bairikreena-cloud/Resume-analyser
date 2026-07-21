export interface SummaryData {
  original: string;
  improved: string;
}

export interface ImprovementItem {
  original: string;
  improved: string;
}

export interface InterviewQuestion {
  question: string;
  context: string;
  tips: string;
}

export interface AnalysisResult {
  atsScore: number;
  resumeScore: number;
  keywordScore: number;
  skillScore: number;
  strengths: string[];
  weaknesses: string[];
  missingSkills: string[];
  matchedSkills: string[];
  summary: SummaryData;
  experience: ImprovementItem[];
  projects: ImprovementItem[];
  recommendations: string[];
  interviewQuestions: InterviewQuestion[];
}

export interface UploadedFile {
  name: string;
  size: number;
  type: string;
}

export type ActiveTab = "home" | "upload" | "dashboard" | "improvements" | "questions";
