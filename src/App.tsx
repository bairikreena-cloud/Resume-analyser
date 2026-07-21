/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { LandingPage } from "./components/layout/LandingPage.tsx";
import { UploadSection } from "./components/upload/UploadSection.tsx";
import { AnalysisLoading } from "./components/analysis/AnalysisLoading.tsx";
import { AnalysisDashboard } from "./components/analysis/AnalysisDashboard.tsx";
import { ApiService } from "./services/api.ts";
import { AnalysisResult, UploadedFile } from "./types.ts";
import { AlertCircle, ChevronLeft, LayoutDashboard, Sparkles } from "lucide-react";

type AppView = "home" | "upload" | "loading" | "dashboard";

export default function App() {
  const [currentView, setCurrentView] = useState<AppView>("home");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [uploadedFile, setUploadedFile] = useState<UploadedFile | null>(null);
  const [error, setError] = useState<string | null>(null);

  /**
   * Triggers the Express backend upload & AI analysis pipeline
   */
  const handleAnalyze = async (file: File, jobDescription: string) => {
    setIsLoading(true);
    setCurrentView("loading");
    setError(null);

    try {
      // 1. Capture file metadata for dashboard header
      const fileMetadata: UploadedFile = {
        name: file.name,
        size: file.size,
        type: file.type,
      };

      // 2. Perform multipart upload and analysis
      const result = await ApiService.analyzeResume(file, jobDescription);
      
      // 3. Set successful states
      setAnalysisResult(result);
      setUploadedFile(fileMetadata);
      setCurrentView("dashboard");
    } catch (err: any) {
      console.error("App Analysis error:", err);
      setError(err.message || "An unexpected error occurred during analysis. Please check your network and file structure.");
      setCurrentView("upload");
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Resets state back to upload form for a new scan
   */
  const handleReset = () => {
    setAnalysisResult(null);
    setUploadedFile(null);
    setError(null);
    setCurrentView("upload");
  };

  return (
    <div className="min-h-screen bg-[#F7F7F7] text-[#111111] font-sans flex flex-col justify-between">
      {/* Dynamic Navigation for internal pages */}
      {currentView !== "home" && (
        <header className="bg-white border-b border-gray-200 py-4.5 px-6 sticky top-0 z-40">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <button
              onClick={() => {
                if (currentView === "dashboard") {
                  handleReset();
                } else {
                  setCurrentView("home");
                }
              }}
              className="flex items-center gap-2 font-bold text-sm text-gray-600 hover:text-[#FF6B00] transition cursor-pointer select-none"
            >
              <ChevronLeft className="w-4.5 h-4.5" />
              <span>{currentView === "dashboard" ? "New Scan" : "Home"}</span>
            </button>

            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-orange-50 text-[#FF6B00] flex items-center justify-center font-bold text-sm shadow-xs">
                RA
              </div>
              <span className="font-bold text-sm text-gray-800 tracking-tight">
                Resume <span className="text-[#FF6B00]">Analyser</span>
              </span>
            </div>
          </div>
        </header>
      )}

      {/* Main View Controller */}
      <main className="flex-grow">
        {currentView === "home" && <LandingPage onStart={() => setCurrentView("upload")} />}

        {currentView === "upload" && (
          <div className="py-10">
            {error && (
              <div className="max-w-4xl mx-auto px-6 mb-4">
                <div className="p-4 rounded-xl bg-red-50 border border-red-100 flex items-start gap-3 text-red-700 text-sm shadow-sm">
                  <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" strokeWidth={2.5} />
                  <div>
                    <span className="font-bold block text-red-800">Pipeline Execution Failure</span>
                    {error}
                  </div>
                </div>
              </div>
            )}
            <UploadSection onAnalyze={handleAnalyze} isLoading={isLoading} />
          </div>
        )}

        {currentView === "loading" && <AnalysisLoading />}

        {currentView === "dashboard" && analysisResult && (
          <AnalysisDashboard
            result={analysisResult}
            uploadedFile={uploadedFile}
            onReset={handleReset}
          />
        )}
      </main>

      {/* Persistent Footer */}
      {currentView !== "home" && (
        <footer className="bg-white border-t border-gray-150 py-6 text-center text-xs text-gray-400 font-medium">
          <div className="max-w-7xl mx-auto px-6">
            <p>© 2026 Resume Analyser • Built with Google GenAI & Gemini 3.5 Flash • Secure In-Memory Parsing</p>
          </div>
        </footer>
      )}
    </div>
  );
}
