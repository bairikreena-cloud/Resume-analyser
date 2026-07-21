import React from "react";
import { motion } from "motion/react";
import { FileSearch, Sparkles, Trophy, Cpu, ArrowRight, CheckCircle } from "lucide-react";

interface LandingPageProps {
  onStart: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onStart }) => {
  return (
    <div className="min-h-screen bg-[#F7F7F7] text-[#111111] font-sans">
      {/* Navigation */}
      <nav className="border-b border-gray-200 bg-white sticky top-0 z-50 px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#FF6B00] to-orange-400 flex items-center justify-center text-white font-bold text-lg shadow-sm shadow-[#FF6B00]/20">
              RA
            </div>
            <span className="font-bold text-xl tracking-tight text-gray-900">
              Resume <span className="text-[#FF6B00]">Analyser</span>
            </span>
          </div>
          <button
            onClick={onStart}
            className="px-5 py-2.5 bg-[#FF6B00] text-white hover:bg-[#E05E00] font-semibold text-sm rounded-xl transition duration-300 shadow-md shadow-[#FF6B00]/10 flex items-center gap-2 cursor-pointer"
          >
            Get Started <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-16 pb-20 px-6">
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-orange-50 border border-orange-100 text-[#FF6B00] text-xs font-semibold mb-6"
          >
            <Sparkles className="w-3.5 h-3.5" /> Powered by Gemini 2.5 Flash
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-6xl font-extrabold tracking-tight text-gray-900 leading-tight sm:leading-none max-w-4xl mx-auto"
          >
            Bridge the Gap Between Your <span className="text-[#FF6B00]">Resume</span> and the <span className="relative inline-block"><span className="relative z-10">Perfect Job</span><span className="absolute bottom-1 left-0 right-0 h-3 bg-orange-100 -z-10"></span></span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed"
          >
            Upload your resume, paste any job description, and get immediate, actionable AI-driven metrics, STAR-method optimizations, and predictive interview preparation.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-10 flex flex-col sm:flex-row justify-center gap-4"
          >
            <button
              onClick={onStart}
              className="px-8 py-4 bg-[#FF6B00] text-white hover:bg-[#E05E00] font-bold text-base rounded-2xl transition duration-300 shadow-lg shadow-[#FF6B00]/25 flex items-center justify-center gap-3 cursor-pointer"
            >
              Start Free Scan <ArrowRight className="w-5 h-5" />
            </button>
            <a
              href="#features"
              className="px-8 py-4 bg-white text-gray-700 hover:bg-gray-50 border border-gray-200 font-bold text-base rounded-2xl transition duration-300 flex items-center justify-center"
            >
              How It Works
            </a>
          </motion.div>
        </div>

        {/* Subtle Decorative elements */}
        <div className="absolute top-1/4 left-1/10 w-72 h-72 bg-orange-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 -z-10"></div>
        <div className="absolute top-1/3 right-1/10 w-80 h-80 bg-amber-100 rounded-full mix-blend-multiply filter blur-3xl opacity-40 -z-10"></div>
      </section>

      {/* Trust Badges */}
      <section className="bg-white py-8 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-4">OPTIMIZED FOR THE WORLD'S LEADING ATS PLATFORMS</p>
          <div className="flex flex-wrap justify-center items-center gap-8 sm:gap-16 opacity-50 grayscale hover:grayscale-0 transition duration-300 font-semibold text-gray-600 text-sm">
            <span>Workday</span>
            <span>Greenhouse</span>
            <span>Lever</span>
            <span>iCIMS</span>
            <span>Taleo</span>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-20 px-6 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900">What makes Resume Analyser superior?</h2>
          <p className="mt-4 text-gray-600">Traditional keyword scanners only look for exact matches. Our semantic engine understands experience alignment, skills hierarchy, and resume writing best practices.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm transition hover:shadow-md">
            <div className="w-12 h-12 rounded-xl bg-orange-50 flex items-center justify-center text-[#FF6B00] mb-5">
              <Cpu className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg text-gray-900 mb-2">ATS Score Optimization</h3>
            <p className="text-gray-600 text-sm leading-relaxed">Instantly benchmark your resume against specific ATS criteria. Learn where formatting or content is letting you down.</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm transition hover:shadow-md">
            <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center text-amber-500 mb-5">
              <FileSearch className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg text-gray-900 mb-2">Semantic Skill Matching</h3>
            <p className="text-gray-600 text-sm leading-relaxed">Identify critical missing skills and keywords that decision-makers and hiring systems scan for most heavily.</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm transition hover:shadow-md">
            <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center text-green-600 mb-5">
              <Trophy className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg text-gray-900 mb-2">STAR-Method Bullet Rewriting</h3>
            <p className="text-gray-600 text-sm leading-relaxed">Turn passive job descriptions into impactful, metric-driven STAR format achievements that command attention.</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm transition hover:shadow-md">
            <div className="w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-500 mb-5">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg text-gray-900 mb-2">Predictive Interview Prep</h3>
            <p className="text-gray-600 text-sm leading-relaxed">Get highly customized technical and behavioral interview questions mapped directly to your candidate gaps.</p>
          </div>
        </div>
      </section>

      {/* How it works simple flow */}
      <section className="bg-white py-20 px-6 border-t border-gray-100">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">How to optimize in 3 easy steps</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8 text-center relative">
            <div className="relative z-10 flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-orange-100 text-[#FF6B00] font-bold text-lg flex items-center justify-center mb-4">1</div>
              <h4 className="font-bold text-lg mb-2">Upload Resume</h4>
              <p className="text-gray-600 text-sm">Drag and drop your existing PDF or DOCX resume into our file container securely.</p>
            </div>
            <div className="relative z-10 flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-orange-100 text-[#FF6B00] font-bold text-lg flex items-center justify-center mb-4">2</div>
              <h4 className="font-bold text-lg mb-2">Add Target Job</h4>
              <p className="text-gray-600 text-sm">Paste the description of the role you want to target to calibrate the analyzer.</p>
            </div>
            <div className="relative z-10 flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-orange-100 text-[#FF6B00] font-bold text-lg flex items-center justify-center mb-4">3</div>
              <h4 className="font-bold text-lg mb-2">Review & Apply</h4>
              <p className="text-gray-600 text-sm">Instantly browse your customized dashboard charts and copy rewritten elements.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA section */}
      <section className="bg-[#111111] text-white py-16 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">Ready to bypass the digital filter?</h2>
          <p className="text-gray-400 max-w-lg mx-auto mb-8">Stop submitting resumes into black holes. Take control of your career pipeline today using Gemini-powered intelligence.</p>
          <button
            onClick={onStart}
            className="px-8 py-4 bg-[#FF6B00] hover:bg-[#E05E00] text-white font-bold rounded-2xl transition duration-300 shadow-lg shadow-[#FF6B00]/20 flex items-center gap-2 mx-auto cursor-pointer"
          >
            Start Analyzing Now <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-[#F7F7F7] py-10 text-center text-sm text-gray-500">
        <div className="max-w-7xl mx-auto px-6">
          <p>© 2026 Resume Analyser. Built with Google AI Studio & Gemini 2.5 Flash. All processing runs in-memory.</p>
        </div>
      </footer>
    </div>
  );
};
