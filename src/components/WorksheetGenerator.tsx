import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Printer, Eye, EyeOff, BookOpen, AlertCircle, Check, FileText } from "lucide-react";
import { WorksheetData } from "../types";

const WORKSHEET_TOPICS = [
  { value: "Numbers and Place Value (Tens & Ones up to 50)", label: "🔢 Tens & Ones Place Value" },
  { value: "Single-Digit Addition Stories", label: "➕ Single-Digit Addition Stories" },
  { value: "Subtraction with Balloons and Sweets", label: "➖ Subtraction Word Problems" },
  { value: "Indian Rupees & Paisa (Small Money Payments)", label: "🪙 Indian Rupees (Coins & Notes)" },
  { value: "Comparing 2D Flat Shapes and 3D Solids", label: "🧩 Identifying 2D & 3D Shapes" },
  { value: "Reading Clock Hour (O'clock) and Calendar Days", label: "⏰ Clock Reading & Days of Week" }
];

export default function WorksheetGenerator() {
  const [selectedTopic, setSelectedTopic] = useState(WORKSHEET_TOPICS[0].value);
  const [worksheet, setWorksheet] = useState<WorksheetData | null>(null);
  const [loading, setLoading] = useState(false);
  const [showAnswers, setShowAnswers] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    setLoading(true);
    setError(null);
    setWorksheet(null);
    setShowAnswers(false);

    try {
      const res = await fetch("/api/generate-worksheet", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic: selectedTopic })
      });

      const data = await res.json();
      if (res.ok) {
        setWorksheet(data);
      } else {
        throw new Error(data.error || "Failed to generate worksheet.");
      }
    } catch (err: any) {
      console.error(err);
      setError("Hoo-hoo! The worksheet printer is slightly jammed. " + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="bg-white rounded-3xl border-4 border-slate-200 p-6 shadow-xl space-y-6" id="worksheet-generator-container">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b-2 border-slate-100 pb-4">
        <div>
          <h2 className="text-2xl font-black text-slate-800 flex items-center gap-2 font-sans">
            <span className="text-3xl">📝</span> Dynamic Worksheet Generator
          </h2>
          <p className="text-sm text-gray-500 font-sans">ICSE Mathematics • For Parents & Teachers to print custom worksheets</p>
        </div>
      </div>

      {/* Select Topic & Trigger */}
      <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-4">
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2 font-sans">Choose Curriculum Topic:</label>
          <select
            value={selectedTopic}
            onChange={(e) => setSelectedTopic(e.target.value)}
            className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-slate-800 font-sans font-medium focus:outline-none focus:ring-2 focus:ring-slate-400"
          >
            {WORKSHEET_TOPICS.map((topic, i) => (
              <option key={i} value={topic.value}>
                {topic.label}
              </option>
            ))}
          </select>
        </div>

        <button
          onClick={handleGenerate}
          disabled={loading}
          className="w-full bg-slate-800 text-white hover:bg-slate-900 font-black py-3.5 px-6 rounded-xl shadow-md transition-all cursor-pointer flex items-center justify-center gap-2 font-sans"
          id="btn-worksheet-generate"
        >
          {loading ? (
            <>
              <Sparkles className="w-5 h-5 animate-spin text-amber-300" />
              <span>Sidharth is writing word problems...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5 text-amber-300" />
              <span>Generate Printable ICSE Worksheet</span>
            </>
          )}
        </button>
      </div>

      {/* Error Panel */}
      {error && (
        <div className="p-4 bg-red-50 border border-red-200 text-red-800 rounded-2xl flex items-start gap-2 text-sm font-sans">
          <AlertCircle className="w-5 h-5 shrink-0 text-red-500" />
          <span>{error}</span>
        </div>
      )}

      {/* Dynamic Worksheet Render */}
      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="py-12 text-center space-y-4"
          >
            <div className="w-16 h-16 bg-slate-100 border-4 border-dashed border-slate-400 rounded-full flex items-center justify-center text-4xl mx-auto animate-spin">
              🦉
            </div>
            <p className="text-sm font-bold text-slate-600 font-sans">Drafting 5 standard Grade 1 ICSE problems with solutions...</p>
            <p className="text-xs text-gray-400 italic max-w-xs mx-auto font-sans">"Aarav has 5 gulab jamuns, Diya gives him 4 more..."</p>
          </motion.div>
        )}

        {worksheet && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
            id="printed-worksheet-area"
          >
            {/* Control panel for worksheet */}
            <div className="flex flex-col sm:flex-row gap-3 items-center justify-between bg-slate-100 p-3 rounded-xl print:hidden">
              <span className="text-xs font-bold text-slate-700 font-sans flex items-center gap-1">
                <FileText className="w-4 h-4 text-slate-500" />
                <span>Worksheet Ready!</span>
              </span>
              <div className="flex flex-col xs:flex-row gap-2 w-full sm:w-auto">
                <button
                  onClick={() => setShowAnswers(!showAnswers)}
                  className="bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 font-bold px-3 py-2 rounded-lg text-xs flex items-center justify-center gap-1.5 cursor-pointer flex-1 sm:flex-initial"
                  id="btn-worksheet-toggle-ans"
                >
                  {showAnswers ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  <span>{showAnswers ? "Hide Answer Key" : "Show Answer Key"}</span>
                </button>
                <button
                  onClick={handlePrint}
                  className="bg-slate-800 hover:bg-slate-950 text-white font-bold px-3 py-2 rounded-lg text-xs flex items-center justify-center gap-1.5 cursor-pointer flex-1 sm:flex-initial"
                  id="btn-worksheet-print"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print / Save PDF</span>
                </button>
              </div>
            </div>

            {/* Printable Sheet Canvas */}
            <div className="border-4 border-double border-slate-300 p-6 sm:p-10 rounded-2xl bg-white shadow-sm space-y-6 print:border-0 print:shadow-none print:p-0">
              {/* Institutional Header */}
              <div className="text-center border-b-4 border-slate-800 pb-4 space-y-1">
                <h3 className="text-lg font-bold text-slate-600 tracking-widest font-serif uppercase">Indian Council of Secondary Education (ICSE)</h3>
                <h1 className="text-2xl font-black text-slate-900 tracking-tight font-sans">GRADE 1 MATHEMATICS ASSIGNMENT</h1>
                <p className="text-xs text-slate-500 font-sans font-medium italic">Active Learning • Topic: {selectedTopic}</p>
              </div>

              {/* Student Metadata Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-3 border-b-2 border-slate-200 text-xs font-bold font-mono text-slate-700">
                <div>STUDENT NAME: _________________________</div>
                <div className="sm:text-center">ROLL NO: __________</div>
                <div className="sm:text-right">DATE: ____________</div>
              </div>

              {/* Title & Instructions */}
              <div className="space-y-2">
                <h2 className="text-xl font-extrabold text-slate-900 text-center font-sans mt-2">{worksheet.title}</h2>
                <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                  <p className="text-xs text-slate-700 leading-relaxed font-sans">
                    <strong className="text-slate-900">Instructions:</strong> {worksheet.instructions}
                  </p>
                </div>
              </div>

              {/* Question list */}
              <div className="space-y-6 pt-2">
                {worksheet.questions.map((q) => (
                  <div key={q.number} className="space-y-2 text-sm font-sans text-slate-800">
                    <div className="font-extrabold flex items-start gap-1.5">
                      <span>{q.number}.</span>
                      <p className="leading-relaxed font-medium">{q.text}</p>
                    </div>
                    {/* Writing space box for students */}
                    <div className="h-16 w-full border border-slate-200 rounded-lg bg-slate-50/50 p-2 text-xs flex items-end justify-between select-none font-mono text-slate-400">
                      <span>My Answer: [ ____________________ ]</span>
                      <span className="text-[10px]">Show working here</span>
                    </div>
                    <p className="text-[11px] text-amber-800 italic ml-4 font-sans font-semibold">💡 Sidharth's Hint: {q.hint}</p>
                  </div>
                ))}
              </div>

              {/* Parent/Teacher Answer Key (Toggleable or automatically hidden on print if printed without showing answers) */}
              {showAnswers && (
                <div className="border-t-4 border-dashed border-slate-300 pt-6 mt-10 space-y-4 print:block">
                  <div className="flex items-center gap-2 text-slate-900 border-b border-slate-200 pb-2">
                    <BookOpen className="w-5 h-5 text-slate-700" />
                    <h4 className="text-sm font-black uppercase tracking-wider font-sans">PARENT / TEACHER ANSWER KEY</h4>
                  </div>
                  
                  <div className="space-y-4">
                    {worksheet.answerKey.map((ans) => (
                      <div key={ans.number} className="text-xs font-sans text-slate-800 bg-emerald-50/40 p-3 rounded-xl border border-emerald-100">
                        <div className="font-bold text-slate-900 flex items-center gap-1 text-sm mb-1">
                          <Check className="w-4 h-4 text-emerald-600" />
                          <span>Question {ans.number} Answer: {ans.answer}</span>
                        </div>
                        <p className="text-slate-600 leading-relaxed font-medium pl-5">{ans.explanation}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
