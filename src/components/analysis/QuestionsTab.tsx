import React, { useState } from "react";
import { MessageSquare, HelpCircle, ChevronDown, ChevronUp, Star, Lightbulb } from "lucide-react";
import { InterviewQuestion } from "../../types.ts";

interface QuestionsTabProps {
  questions?: InterviewQuestion[];
}

export const QuestionsTab: React.FC<QuestionsTabProps> = ({ questions = [] }) => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0); // Default open first item

  const toggleExpand = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  if (questions.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-gray-200/80 p-8 text-center max-w-md mx-auto font-sans">
        <MessageSquare className="w-12 h-12 text-gray-300 mx-auto mb-4" />
        <h4 className="font-bold text-gray-800 text-lg">No Predictive Questions</h4>
        <p className="text-xs text-gray-500 mt-2">
          Questions are dynamically generated based on gaps discovered between your resume and the job requirements. Review your upload files.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6 font-sans">
      <div className="p-5 bg-white border border-gray-100 rounded-2xl shadow-xs">
        <h3 className="font-bold text-gray-900 text-lg flex items-center gap-2">
          <Star className="w-5 h-5 text-[#FF6B00] fill-[#FF6B00]/10" />
          Predictive Interview Preparation
        </h3>
        <p className="text-xs text-gray-500 mt-1 max-w-xl">
          We analyzed your resume weaknesses and the job requirements to predict technical, architectural, and behavioral questions you are highly likely to encounter.
        </p>
      </div>

      <div className="space-y-4">
        {questions.map((q, index) => {
          const isExpanded = expandedIndex === index;
          return (
            <div
              key={index}
              className={`bg-white rounded-2xl border transition duration-200 ${
                isExpanded ? "border-[#FF6B00] shadow-sm shadow-[#FF6B00]/5" : "border-gray-200/80 hover:border-gray-300"
              }`}
            >
              {/* Accordion Trigger Header */}
              <button
                onClick={() => toggleExpand(index)}
                className="w-full text-left p-5 flex items-center justify-between gap-4 font-bold text-sm text-gray-800 select-none cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 text-sm font-semibold ${
                    isExpanded ? "bg-orange-50 text-[#FF6B00]" : "bg-gray-100 text-gray-500"
                  }`}>
                    Q{index + 1}
                  </div>
                  <span className="text-gray-900 font-bold hover:text-[#FF6B00] transition duration-150">
                    {q.question}
                  </span>
                </div>
                <div>
                  {isExpanded ? (
                    <ChevronUp className="w-5 h-5 text-gray-400" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-400" />
                  )}
                </div>
              </button>

              {/* Collapsible Content */}
              {isExpanded && (
                <div className="border-t border-gray-100 p-5 bg-gray-50/30 space-y-4.5 text-xs sm:text-sm animate-fadeIn">
                  {/* Why this is asked */}
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1">
                      <HelpCircle className="w-3.5 h-3.5" /> RECRUITER'S MOTIVATION
                    </span>
                    <p className="text-gray-600 leading-relaxed font-medium">
                      {q.context}
                    </p>
                  </div>

                  {/* Tips to answer */}
                  <div className="space-y-1 bg-orange-50/15 border border-orange-100/50 p-4 rounded-xl">
                    <span className="text-[10px] font-bold text-[#FF6B00] uppercase tracking-wider flex items-center gap-1 mb-1.5">
                      <Lightbulb className="w-3.5 h-3.5" /> STRATEGIC RESPONSE FORMULATION
                    </span>
                    <p className="text-gray-700 leading-relaxed font-semibold">
                      {q.tips}
                    </p>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
