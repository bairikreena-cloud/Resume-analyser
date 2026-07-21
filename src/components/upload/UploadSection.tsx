import React, { useState, useRef } from "react";
import { Upload, FileText, AlertCircle, X, ChevronRight, CornerDownRight } from "lucide-react";
import { motion } from "motion/react";

interface UploadSectionProps {
  onAnalyze: (file: File, jobDescription: string) => void;
  isLoading: boolean;
}

export const UploadSection: React.FC<UploadSectionProps> = ({ onAnalyze, isLoading }) => {
  const [file, setFile] = useState<File | null>(null);
  const [jobDescription, setJobDescription] = useState<string>("");
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const validateFile = (selectedFile: File): boolean => {
    setError(null);

    // Size limit check (5MB)
    const MAX_SIZE = 5 * 1024 * 1024;
    if (selectedFile.size > MAX_SIZE) {
      setError("File exceeds the maximum 5MB size limit. Please upload a smaller file.");
      return false;
    }

    // Type extension check
    const allowedExtensions = ["pdf", "docx", "doc"];
    const fileExtension = selectedFile.name.split(".").pop()?.toLowerCase();
    
    if (!fileExtension || !allowedExtensions.includes(fileExtension)) {
      setError("Invalid file type. Only PDF and DOCX files are allowed.");
      return false;
    }

    return true;
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const droppedFile = e.dataTransfer.files?.[0];
    if (droppedFile) {
      if (validateFile(droppedFile)) {
        setFile(droppedFile);
      }
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      if (validateFile(selectedFile)) {
        setFile(selectedFile);
      }
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const clearFile = () => {
    setFile(null);
    setError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) {
      setError("Please upload your resume to continue.");
      return;
    }
    if (!jobDescription.trim()) {
      setError("Please paste the target job description to configure analysis.");
      return;
    }
    if (jobDescription.trim().length < 100) {
      setError("The job description is too short. Please provide a more detailed job description for accurate matching (minimum 100 characters).");
      return;
    }

    onAnalyze(file, jobDescription);
  };

  return (
    <div className="max-w-4xl mx-auto py-10 px-6 font-sans">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">Configure Your ATS Match Scan</h2>
        <p className="mt-2 text-gray-500 max-w-lg mx-auto text-sm sm:text-base">
          Our parser extracts raw sections directly in-memory and executes side-by-side Gemini semantic evaluations.
        </p>
      </div>

      {error && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 p-4 rounded-xl bg-red-50 border border-red-100 flex items-start gap-3 text-red-700 text-sm shadow-sm"
        >
          <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
          <div>
            <span className="font-semibold block">Configuration Error</span>
            {error}
          </div>
        </motion.div>
      )}

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Upload Container Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* File Upload Box */}
          <div className="bg-white p-6 rounded-2xl border border-gray-200/80 shadow-sm flex flex-col h-full">
            <h3 className="font-bold text-gray-800 text-base mb-4 flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-orange-50 text-[#FF6B00] flex items-center justify-center text-xs font-semibold">1</span>
              Upload Resume
            </h3>

            {!file ? (
              <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={triggerFileInput}
                className={`flex-1 min-h-[220px] rounded-xl border-2 border-dashed flex flex-col items-center justify-center p-6 text-center transition cursor-pointer ${
                  isDragging
                    ? "border-[#FF6B00] bg-orange-50/40"
                    : "border-gray-200 hover:border-[#FF6B00] hover:bg-orange-50/10"
                }`}
              >
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  accept=".pdf,.docx,.doc,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                  className="hidden"
                />
                <div className="w-12 h-12 rounded-full bg-orange-50 flex items-center justify-center text-[#FF6B00] mb-4">
                  <Upload className="w-6 h-6" />
                </div>
                <p className="font-bold text-sm text-gray-800">Drag & drop your file here</p>
                <p className="text-xs text-gray-400 mt-1">or click to browse local folders</p>
                <p className="text-[11px] text-gray-400 mt-5 uppercase tracking-wider font-semibold">Supported formats: PDF, DOCX (Max 5MB)</p>
              </div>
            ) : (
              <div className="flex-1 min-h-[220px] rounded-xl border border-orange-100 bg-orange-50/20 p-6 flex flex-col justify-between">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#FF6B00] to-orange-400 flex items-center justify-center text-white font-bold shadow-sm shadow-[#FF6B00]/15">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div className="overflow-hidden">
                      <p className="font-bold text-sm text-gray-800 truncate max-w-[220px]">{file.name}</p>
                      <p className="text-xs text-gray-500">{(file.size / (1024 * 1024)).toFixed(2)} MB</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={clearFile}
                    className="p-1.5 hover:bg-orange-100/60 rounded-lg text-gray-500 hover:text-red-500 transition cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="border-t border-orange-100/60 pt-4 flex items-center gap-2 text-xs text-green-600 font-semibold">
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                  Document successfully validated
                </div>
              </div>
            )}
          </div>

          {/* Job Description Textarea Box */}
          <div className="bg-white p-6 rounded-2xl border border-gray-200/80 shadow-sm flex flex-col h-full">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-gray-800 text-base flex items-center gap-2">
                <span className="w-6 h-6 rounded-lg bg-orange-50 text-[#FF6B00] flex items-center justify-center text-xs font-semibold">2</span>
                Job Description
              </h3>
              <span className="text-xs font-mono text-gray-400 bg-gray-50 border border-gray-100 px-2 py-0.5 rounded-lg">
                {jobDescription.length} chars
              </span>
            </div>

            <textarea
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste the complete job posting details (responsibilities, requirements, tools) here..."
              className="flex-1 min-h-[220px] w-full p-4 rounded-xl border border-gray-200 focus:border-[#FF6B00] focus:ring-1 focus:ring-[#FF6B00] bg-white text-sm text-gray-800 outline-none transition resize-none placeholder-gray-400"
            ></textarea>
          </div>
        </div>

        {/* Submit Bar */}
        <div className="flex justify-center pt-2">
          <button
            type="submit"
            disabled={isLoading || !file || !jobDescription.trim()}
            className={`w-full max-w-sm py-4 rounded-2xl font-bold text-base transition flex items-center justify-center gap-3 shadow-lg cursor-pointer ${
              isLoading || !file || !jobDescription.trim()
                ? "bg-gray-200 text-gray-400 cursor-not-allowed shadow-none"
                : "bg-[#FF6B00] text-white hover:bg-[#E05E00] shadow-[#FF6B00]/20 hover:scale-[1.01]"
            }`}
          >
            {isLoading ? (
              <>
                <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Processing Document...
              </>
            ) : (
              <>
                Analyze Resume Match <ChevronRight className="w-5 h-5" />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
