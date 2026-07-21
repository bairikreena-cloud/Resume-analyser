import React, { useState } from "react";
import { Copy, Check, Sparkles, FileText, Briefcase, Code, Info } from "lucide-react";
import { SummaryData, ImprovementItem } from "../../types.ts";

interface SuggestionsTabProps {
  summary?: SummaryData;
  experience?: ImprovementItem[];
  projects?: ImprovementItem[];
}

export const SuggestionsTab: React.FC<SuggestionsTabProps> = ({ summary, experience = [], projects = [] }) => {
  const [copiedTextId, setCopiedTextId] = useState<string | null>(null);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedTextId(id);
    setTimeout(() => setCopiedTextId(null), 2000);
  };

  return (
    <div className="space-y-10 font-sans">
      {/* Information Banner */}
      <div className="p-4 rounded-xl bg-[#111111] text-white flex items-start gap-3.5 text-xs">
        <Info className="w-5 h-5 text-[#FF6B00] shrink-0 mt-0.5" />
        <div>
          <span className="font-bold block text-sm text-[#FF6B00] mb-0.5">STAR-Method Optimization Engine</span>
          Review side-by-side transformations of your resume content. We focus on injecting high-impact action verbs, removing passive descriptions, and establishing metric-driven achievement metrics. Use the copy button to transfer these directly.
        </div>
      </div>

      {/* 1. Professional Summary Optimization */}
      {summary && (summary.original || summary.improved) && (
        <div className="bg-white rounded-2xl border border-gray-200/80 p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-4 border-b border-gray-100 pb-3">
            <div className="w-8 h-8 rounded-lg bg-orange-50 text-[#FF6B00] flex items-center justify-center">
              <FileText className="w-4 h-4" />
            </div>
            <h4 className="font-bold text-gray-900 text-base">Professional Summary Rewrite</h4>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mt-4">
            {/* Original Summary */}
            <div className="bg-gray-50/50 p-4.5 rounded-xl border border-gray-100 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-2">Original Context</span>
                <p className="text-sm text-gray-600 leading-relaxed italic">
                  {summary.original || "No professional summary detected in the source resume file."}
                </p>
              </div>
            </div>

            {/* Optimized Summary */}
            <div className="bg-orange-50/10 p-4.5 rounded-xl border border-orange-100/60 relative flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[10px] font-bold text-[#FF6B00] uppercase tracking-wider flex items-center gap-1">
                    <Sparkles className="w-3 h-3" /> ATS OPTIMIZED VERSION
                  </span>
                  <button
                    onClick={() => handleCopy(summary.improved, "summary")}
                    className="p-1.5 hover:bg-orange-100/60 rounded-lg text-gray-500 hover:text-[#FF6B00] transition cursor-pointer"
                    title="Copy optimized summary"
                  >
                    {copiedTextId === "summary" ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
                <p className="text-sm text-gray-800 leading-relaxed font-medium">
                  {summary.improved || "An optimized summary could not be synthesized."}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. Professional Experiences Optimization */}
      {experience.length > 0 && (
        <div className="bg-white rounded-2xl border border-gray-200/80 p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-6 border-b border-gray-100 pb-3">
            <div className="w-8 h-8 rounded-lg bg-orange-50 text-[#FF6B00] flex items-center justify-center">
              <Briefcase className="w-4 h-4" />
            </div>
            <h4 className="font-bold text-gray-900 text-base">Work Experience & STAR Bullet Points</h4>
          </div>

          <div className="space-y-6">
            {experience.map((item, index) => {
              const id = `exp-${index}`;
              return (
                <div key={id} className="grid md:grid-cols-2 gap-6 border-b border-gray-100 pb-6 last:border-0 last:pb-0">
                  {/* Original Bullet */}
                  <div className="bg-gray-50/50 p-4 rounded-xl border border-gray-100">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-2">Original Role Description</span>
                    <p className="text-xs text-gray-600 leading-relaxed">{item.original}</p>
                  </div>

                  {/* Improved Bullet */}
                  <div className="bg-orange-50/10 p-4 rounded-xl border border-orange-100/60 relative flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-[10px] font-bold text-[#FF6B00] uppercase tracking-wider flex items-center gap-1">
                          <Sparkles className="w-3 h-3" /> STAR-REWRITE ACHIEVEMENT
                        </span>
                        <button
                          onClick={() => handleCopy(item.improved, id)}
                          className="p-1.5 hover:bg-orange-100/60 rounded-lg text-gray-500 hover:text-[#FF6B00] transition cursor-pointer"
                          title="Copy STAR bullet"
                        >
                          {copiedTextId === id ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4" />}
                        </button>
                      </div>
                      <p className="text-xs text-gray-800 leading-relaxed font-semibold">{item.improved}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 3. Projects Optimization */}
      {projects.length > 0 && (
        <div className="bg-white rounded-2xl border border-gray-200/80 p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-6 border-b border-gray-100 pb-3">
            <div className="w-8 h-8 rounded-lg bg-orange-50 text-[#FF6B00] flex items-center justify-center">
              <Code className="w-4 h-4" />
            </div>
            <h4 className="font-bold text-gray-900 text-base">Key Project Descriptions</h4>
          </div>

          <div className="space-y-6">
            {projects.map((item, index) => {
              const id = `project-${index}`;
              return (
                <div key={id} className="grid md:grid-cols-2 gap-6 border-b border-gray-100 pb-6 last:border-0 last:pb-0">
                  {/* Original Project */}
                  <div className="bg-gray-50/50 p-4 rounded-xl border border-gray-100">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-2">Original Project Bullet</span>
                    <p className="text-xs text-gray-600 leading-relaxed">{item.original}</p>
                  </div>

                  {/* Improved Project */}
                  <div className="bg-orange-50/10 p-4 rounded-xl border border-orange-100/60 relative flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-[10px] font-bold text-[#FF6B00] uppercase tracking-wider flex items-center gap-1">
                          <Sparkles className="w-3 h-3" /> TECH-FORWARD OPTIMIZATION
                        </span>
                        <button
                          onClick={() => handleCopy(item.improved, id)}
                          className="p-1.5 hover:bg-orange-100/60 rounded-lg text-gray-500 hover:text-[#FF6B00] transition cursor-pointer"
                          title="Copy project bullet"
                        >
                          {copiedTextId === id ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4" />}
                        </button>
                      </div>
                      <p className="text-xs text-gray-800 leading-relaxed font-semibold">{item.improved}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
