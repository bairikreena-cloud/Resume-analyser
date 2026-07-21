import React from "react";
import { CheckCircle2, AlertTriangle, ShieldCheck, HelpCircle } from "lucide-react";

interface ScoreCardProps {
  title: string;
  score: number;
  description: string;
  type: "ats" | "quality" | "keyword" | "skill";
}

export const ScoreCard: React.FC<ScoreCardProps> = ({ title, score, description, type }) => {
  // Determine color theme based on score tiers
  const getColors = () => {
    if (score >= 80) {
      return {
        bg: "bg-green-50/50",
        border: "border-green-100",
        text: "text-green-700",
        badge: "bg-green-100 text-green-800",
        icon: <ShieldCheck className="w-5 h-5 text-green-600" />,
      };
    } else if (score >= 60) {
      return {
        bg: "bg-amber-50/50",
        border: "border-amber-100",
        text: "text-amber-700",
        badge: "bg-amber-100 text-amber-800",
        icon: <CheckCircle2 className="w-5 h-5 text-amber-600" />,
      };
    } else {
      return {
        bg: "bg-red-50/50",
        border: "border-red-100",
        text: "text-red-700",
        badge: "bg-red-100 text-red-800",
        icon: <AlertTriangle className="w-5 h-5 text-red-600" />,
      };
    }
  };

  const colors = getColors();

  return (
    <div className={`p-5 rounded-2xl border ${colors.border} ${colors.bg} shadow-sm font-sans flex flex-col justify-between`}>
      <div className="flex items-start justify-between gap-3 mb-4">
        <div>
          <h5 className="font-bold text-xs text-gray-400 uppercase tracking-wider">{title}</h5>
          <p className="text-[11px] text-gray-500 mt-0.5 leading-tight">{description}</p>
        </div>
        <div className="p-1.5 rounded-xl bg-white shadow-xs border border-gray-100">
          {colors.icon}
        </div>
      </div>
      <div className="flex items-baseline gap-2">
        <span className={`text-4xl font-extrabold tracking-tight ${colors.text}`}>{score}</span>
        <span className="text-xs text-gray-400 font-medium">/ 100</span>
      </div>
    </div>
  );
};
