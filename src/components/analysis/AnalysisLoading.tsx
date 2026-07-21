import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Cpu, CheckCircle2, Loader2 } from "lucide-react";

export const AnalysisLoading: React.FC = () => {
  const [progress, setProgress] = useState(0);
  const [statusIndex, setStatusIndex] = useState(0);

  const statuses = [
    "Reading uploaded file buffer...",
    "Extracting metadata and plain text sections...",
    "Analyzing skills taxonomy alignment...",
    "Scanning for missing keywords...",
    "Running side-by-side Gemini AI semantic evaluations...",
    "Compiling optimized summary and experiences...",
    "Synthesizing predictive interview materials...",
    "Formatting final ATS metrics dashboard...",
  ];

  useEffect(() => {
    // Increment progress bar over time (simulated up to 95%)
    const progressTimer = setInterval(() => {
      setProgress((prev) => {
        if (prev < 30) return prev + 3;
        if (prev < 65) return prev + 2;
        if (prev < 92) return prev + 1;
        return prev;
      });
    }, 150);

    // Stagger status text messages
    const statusTimer = setInterval(() => {
      setStatusIndex((prev) => (prev < statuses.length - 1 ? prev + 1 : prev));
    }, 1800);

    return () => {
      clearInterval(progressTimer);
      clearInterval(statusTimer);
    };
  }, []);

  return (
    <div className="max-w-2xl mx-auto py-20 px-6 font-sans flex flex-col items-center text-center">
      <div className="relative mb-8">
        {/* Animated glowing backplate */}
        <div className="absolute inset-0 bg-orange-100/50 rounded-full blur-2xl animate-pulse"></div>
        <div className="relative w-20 h-20 rounded-2xl bg-white border border-orange-100 flex items-center justify-center text-[#FF6B00] shadow-md">
          <Loader2 className="w-10 h-10 animate-spin" />
        </div>
      </div>

      <h3 className="text-2xl font-bold text-gray-900 tracking-tight">AI Analysis in Progress</h3>
      <p className="mt-2 text-sm text-gray-500 max-w-sm">
        Please wait while Gemini evaluates your experience against target credentials. This typically takes 5–10 seconds.
      </p>

      {/* Progress container */}
      <div className="w-full max-w-md mt-10">
        {/* Progress Bar */}
        <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-[#FF6B00] to-orange-400 rounded-full"
            style={{ width: `${progress}%` }}
            initial={{ width: "0%" }}
            animate={{ width: `${progress}%` }}
            transition={{ ease: "easeOut" }}
          ></motion.div>
        </div>
        <div className="flex justify-between items-center mt-2 text-xs font-mono text-gray-400">
          <span>PIPELINE MATCH</span>
          <span>{progress}%</span>
        </div>
      </div>

      {/* Status log container */}
      <div className="w-full max-w-sm mt-10 space-y-3.5 text-left border border-gray-100 bg-white p-5 rounded-2xl shadow-sm">
        {statuses.slice(0, statusIndex + 1).map((status, idx) => {
          const isLast = idx === statusIndex;
          return (
            <motion.div
              key={status}
              initial={{ opacity: 0, x: -5 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              className={`flex items-center gap-2.5 text-xs font-medium ${
                isLast ? "text-[#FF6B00]" : "text-gray-400"
              }`}
            >
              {isLast ? (
                <Loader2 className="w-4 h-4 animate-spin text-[#FF6B00] shrink-0" />
              ) : (
                <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" />
              )}
              <span className={isLast ? "font-bold" : ""}>{status}</span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
