import React from "react";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart as ReBarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  RadarChart as ReRadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts";

interface DashboardChartsProps {
  atsScore: number;
  resumeScore: number;
  keywordScore: number;
  skillScore: number;
  matchedCount: number;
  missingCount: number;
}

export const DashboardCharts: React.FC<DashboardChartsProps> = ({
  atsScore,
  resumeScore,
  keywordScore,
  skillScore,
  matchedCount,
  missingCount,
}) => {
  // 1. Gauge Data (ATS Score)
  const gaugeData = [
    { value: atsScore },
    { value: 100 - atsScore },
  ];

  // 2. Bar Chart Data (Comparison metrics)
  const barData = [
    { name: "ATS Match", score: atsScore, color: "#FF6B00" },
    { name: "Resume Quality", score: resumeScore, color: "#111111" },
    { name: "Keyword density", score: keywordScore, color: "#F59E0B" },
    { name: "Skills index", score: skillScore, color: "#10B981" },
  ];

  // 3. Radar Chart Data (Multi-axis profile)
  const radarData = [
    { subject: "Keywords", A: keywordScore, fullMark: 100 },
    { subject: "Skills", A: skillScore, fullMark: 100 },
    { subject: "Experience", A: atsScore, fullMark: 100 },
    { subject: "Formatting", A: resumeScore, fullMark: 100 },
    { subject: "Relevance", A: Math.round((atsScore + skillScore) / 2), fullMark: 100 },
  ];

  // 4. Doughnut Chart Data (Skills Breakdown)
  const doughnutData = [
    { name: "Matched Skills", value: matchedCount || 1, color: "#10B981" },
    { name: "Missing Skills", value: missingCount || 1, color: "#EF4444" },
  ];

  const totalSkills = matchedCount + missingCount;
  const matchPercent = totalSkills > 0 ? Math.round((matchedCount / totalSkills) * 100) : 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 font-sans">
      {/* Chart 1: Circular ATS Score Gauge */}
      <div className="bg-white p-5 rounded-2xl border border-gray-200/80 shadow-sm flex flex-col items-center justify-center min-h-[250px]">
        <h4 className="font-bold text-xs text-gray-400 uppercase tracking-wider mb-2 self-start">ATS Score Match</h4>
        <div className="relative w-full h-[160px] flex items-center justify-center">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={gaugeData}
                cx="50%"
                cy="85%"
                startAngle={180}
                endAngle={0}
                innerRadius={55}
                outerRadius={75}
                paddingAngle={0}
                dataKey="value"
              >
                <Cell fill="#FF6B00" />
                <Cell fill="#F1F5F9" />
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute bottom-[20px] text-center">
            <span className="text-3xl font-extrabold text-[#111111]">{atsScore}%</span>
            <p className="text-[10px] text-gray-500 font-semibold mt-0.5">MATCH STRENGTH</p>
          </div>
        </div>
      </div>

      {/* Chart 2: Metric Comparison Bar Chart */}
      <div className="bg-white p-5 rounded-2xl border border-gray-200/80 shadow-sm flex flex-col min-h-[250px]">
        <h4 className="font-bold text-xs text-gray-400 uppercase tracking-wider mb-3">Index Comparison</h4>
        <div className="flex-1 w-full min-h-[160px]">
          <ResponsiveContainer width="100%" height="100%">
            <ReBarChart data={barData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
              <XAxis dataKey="name" tick={{ fontSize: 9, fill: "#94a3b8" }} tickLine={false} axisLine={false} />
              <YAxis domain={[0, 100]} tick={{ fontSize: 9, fill: "#94a3b8" }} tickCount={5} tickLine={false} axisLine={false} />
              <Tooltip
                contentStyle={{ background: "#111111", borderRadius: "10px", border: "none", color: "#fff", fontSize: "11px" }}
                itemStyle={{ color: "#fff" }}
                labelStyle={{ fontWeight: "bold" }}
              />
              <Bar dataKey="score" radius={[6, 6, 0, 0]}>
                {barData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </ReBarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Chart 3: Profile Spiderweb Radar Chart */}
      <div className="bg-white p-5 rounded-2xl border border-gray-200/80 shadow-sm flex flex-col min-h-[250px]">
        <h4 className="font-bold text-xs text-gray-400 uppercase tracking-wider mb-3">Relevance Profile</h4>
        <div className="flex-1 w-full min-h-[160px] flex items-center justify-center">
          <ResponsiveContainer width="100%" height="100%">
            <ReRadarChart cx="50%" cy="50%" outerRadius="65%" data={radarData}>
              <PolarGrid stroke="#f1f5f9" />
              <PolarAngleAxis dataKey="subject" tick={{ fontSize: 8, fill: "#64748b" }} />
              <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
              <Radar name="Candidate" dataKey="A" stroke="#FF6B00" fill="#FF6B00" fillOpacity={0.15} />
            </ReRadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Chart 4: Doughnut Skills breakdown */}
      <div className="bg-white p-5 rounded-2xl border border-gray-200/80 shadow-sm flex flex-col min-h-[250px]">
        <h4 className="font-bold text-xs text-gray-400 uppercase tracking-wider mb-3">Vocabulary Coverage</h4>
        <div className="flex-1 w-full min-h-[160px] relative flex items-center justify-center">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={doughnutData}
                cx="50%"
                cy="50%"
                innerRadius={45}
                outerRadius={65}
                paddingAngle={4}
                dataKey="value"
              >
                {doughnutData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute text-center">
            <span className="text-xl font-extrabold text-[#111111]">{matchPercent}%</span>
            <p className="text-[8px] text-gray-400 font-semibold uppercase">COVERED</p>
          </div>
        </div>
      </div>
    </div>
  );
};
