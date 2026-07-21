import React, { useState } from "react";
import {
  FileText,
  TrendingUp,
  Award,
  AlertOctagon,
  CheckCircle,
  Sparkles,
  ArrowLeft,
  Briefcase,
  HelpCircle,
  Sliders,
  ChevronRight,
  BookOpen,
} from "lucide-react";
import { AnalysisResult, UploadedFile } from "../../types.ts";
import { ScoreCard } from "../dashboard/ScoreCard.tsx";
import { DashboardCharts } from "../charts/DashboardCharts.tsx";
import { SuggestionsTab } from "./SuggestionsTab.tsx";
import { QuestionsTab } from "./QuestionsTab.tsx";

interface AnalysisDashboardProps {
  result: AnalysisResult;
  uploadedFile: UploadedFile | null;
  onReset: () => void;
}

type SubTab = "overview" | "suggestions" | "questions";

export const AnalysisDashboard: React.FC<AnalysisDashboardProps> = ({ result, uploadedFile, onReset }) => {
  const [activeSubTab, setActiveSubTab] = useState<SubTab>("overview");

  return (
    <div className="max-w-7xl mx-auto py-8 px-6 font-sans text-[#111111]">
      {/* 1. Header Metadata Section */}
      <div className="bg-white p-5 rounded-2xl border border-gray-200/80 shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div className="flex items-center gap-3.5 overflow-hidden">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-[#FF6B00] to-orange-400 flex items-center justify-center text-white font-bold shrink-0 shadow-sm shadow-[#FF6B00]/15">
            <FileText className="w-5.5 h-5.5" />
          </div>
          <div className="overflow-hidden">
            <h3 className="font-extrabold text-base text-gray-900 truncate max-w-[320px]">
              {uploadedFile?.name || "extracted_resume.pdf"}
            </h3>
            <div className="flex items-center gap-2 mt-0.5 text-xs text-gray-500 font-semibold">
              <span className="uppercase tracking-wider">ATS MATCH SCAN COMPLETED</span>
              <span className="w-1 h-1 rounded-full bg-gray-300"></span>
              <span>Gemini 2.5 Flash</span>
            </div>
          </div>
        </div>

        <button
          onClick={onReset}
          className="px-5 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold text-sm rounded-xl transition duration-200 flex items-center gap-2 cursor-pointer border border-gray-200/40"
        >
          <ArrowLeft className="w-4 h-4" /> Scan Another Resume
        </button>
      </div>

      {/* 2. Sub-tab Selection Rail */}
      <div className="flex border-b border-gray-200/80 mb-8 gap-1.5 overflow-x-auto pb-1">
        <button
          onClick={() => setActiveSubTab("overview")}
          className={`px-5 py-3.5 font-bold text-sm tracking-tight border-b-2 transition shrink-0 cursor-pointer flex items-center gap-2 ${
            activeSubTab === "overview"
              ? "border-[#FF6B00] text-[#FF6B00]"
              : "border-transparent text-gray-500 hover:text-gray-900"
          }`}
        >
          <Sliders className="w-4 h-4" /> Match Analytics
        </button>
        <button
          onClick={() => setActiveSubTab("suggestions")}
          className={`px-5 py-3.5 font-bold text-sm tracking-tight border-b-2 transition shrink-0 cursor-pointer flex items-center gap-2 ${
            activeSubTab === "suggestions"
              ? "border-[#FF6B00] text-[#FF6B00]"
              : "border-transparent text-gray-500 hover:text-gray-900"
          }`}
        >
          <Sparkles className="w-4 h-4" /> Resume Rewrites & Summary
        </button>
        <button
          onClick={() => setActiveSubTab("questions")}
          className={`px-5 py-3.5 font-bold text-sm tracking-tight border-b-2 transition shrink-0 cursor-pointer flex items-center gap-2 ${
            activeSubTab === "questions"
              ? "border-[#FF6B00] text-[#FF6B00]"
              : "border-transparent text-gray-500 hover:text-gray-900"
          }`}
        >
          <HelpCircle className="w-4 h-4" /> Interview Preparation
        </button>
      </div>

      {/* 3. Conditional Sub-tab Content Rendering */}
      {activeSubTab === "overview" && (
        <div className="space-y-8 animate-fadeIn">
          {/* Index Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <ScoreCard
              title="ATS Match Rating"
              score={result.atsScore}
              description="Algorithmic scan compatibility"
              type="ats"
            />
            <ScoreCard
              title="Resume Score"
              score={result.resumeScore}
              description="Impact, language, structure quality"
              type="quality"
            />
            <ScoreCard
              title="Keyword Density"
              score={result.keywordScore}
              description="Contextual buzzword coverage"
              type="keyword"
            />
            <ScoreCard
              title="Technical Skills index"
              score={result.skillScore}
              description="Alignment of core competencies"
              type="skill"
            />
          </div>

          {/* Interactive Recharts visualizers */}
          <DashboardCharts
            atsScore={result.atsScore}
            resumeScore={result.resumeScore}
            keywordScore={result.keywordScore}
            skillScore={result.skillScore}
            matchedCount={result.matchedSkills.length}
            missingCount={result.missingSkills.length}
          />

          {/* Dual Column Bullet Listings */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Column list cards */}
            <div className="space-y-8">
              {/* Strengths */}
              <div className="bg-white rounded-2xl border border-gray-200/80 p-6 shadow-sm">
                <h4 className="font-extrabold text-[#111111] text-base mb-4 flex items-center gap-2 border-b border-gray-50 pb-2.5">
                  <span className="w-1.5 h-4.5 rounded-full bg-green-500 inline-block"></span>
                  Key Professional Strengths
                </h4>
                <ul className="space-y-3">
                  {result.strengths.map((str, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-700 font-medium">
                      <CheckCircle className="w-4.5 h-4.5 text-green-500 shrink-0 mt-0.5" />
                      <span>{str}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Matched Skills */}
              <div className="bg-white rounded-2xl border border-gray-200/80 p-6 shadow-sm">
                <h4 className="font-extrabold text-[#111111] text-base mb-4 flex items-center gap-2 border-b border-gray-50 pb-2.5">
                  <span className="w-1.5 h-4.5 rounded-full bg-[#FF6B00] inline-block"></span>
                  Aligned & Covered Skills ({result.matchedSkills.length})
                </h4>
                <div className="flex flex-wrap gap-2">
                  {result.matchedSkills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1.5 bg-green-50 border border-green-100 text-green-700 text-xs font-semibold rounded-lg flex items-center gap-1"
                    >
                      ✓ {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Final Recommendations */}
              <div className="bg-white rounded-2xl border border-gray-200/80 p-6 shadow-sm">
                <h4 className="font-extrabold text-[#111111] text-base mb-4 flex items-center gap-2 border-b border-gray-50 pb-2.5">
                  <span className="w-1.5 h-4.5 rounded-full bg-blue-500 inline-block"></span>
                  Actionable Recommendations
                </h4>
                <ul className="space-y-4">
                  {result.recommendations.map((rec, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-gray-700 font-medium leading-relaxed">
                      <div className="w-5 h-5 rounded-md bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs">
                        {idx + 1}
                      </div>
                      <span>{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Column list cards */}
            <div className="space-y-8">
              {/* Weaknesses */}
              <div className="bg-white rounded-2xl border border-gray-200/80 p-6 shadow-sm">
                <h4 className="font-extrabold text-[#111111] text-base mb-4 flex items-center gap-2 border-b border-gray-50 pb-2.5">
                  <span className="w-1.5 h-4.5 rounded-full bg-amber-500 inline-block"></span>
                  Discovered Resume Weaknesses
                </h4>
                <ul className="space-y-3">
                  {result.weaknesses.map((weak, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-700 font-medium">
                      <AlertOctagon className="w-4.5 h-4.5 text-amber-500 shrink-0 mt-0.5" />
                      <span>{weak}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Missing Skills */}
              <div className="bg-white rounded-2xl border border-gray-200/80 p-6 shadow-sm">
                <h4 className="font-extrabold text-[#111111] text-base mb-4 flex items-center gap-2 border-b border-gray-50 pb-2.5">
                  <span className="w-1.5 h-4.5 rounded-full bg-red-500 inline-block"></span>
                  Crucial Missing Vocabulary ({result.missingSkills.length})
                </h4>
                <p className="text-xs text-gray-400 mb-4 font-semibold">
                  These keywords were requested in the Job Description but not identified in your resume:
                </p>
                <div className="flex flex-wrap gap-2">
                  {result.missingSkills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1.5 bg-red-50 border border-red-100/55 text-red-600 text-xs font-semibold rounded-lg"
                    >
                      + {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeSubTab === "suggestions" && (
        <SuggestionsTab
          summary={result.summary}
          experience={result.experience}
          projects={result.projects}
        />
      )}

      {activeSubTab === "questions" && <QuestionsTab questions={result.interviewQuestions} />}
    </div>
  );
};
