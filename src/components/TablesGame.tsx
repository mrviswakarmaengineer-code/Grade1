import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Star, RefreshCw, Sparkles, BookOpen, Brain, HelpCircle } from "lucide-react";

interface TablesGameProps {
  onScoreUpdate: (score: number) => void;
}

export default function TablesGame({ onScoreUpdate }: TablesGameProps) {
  const [activeTab, setActiveTab] = useState<"learn" | "quiz">("learn");
  const [selectedTable, setSelectedTable] = useState<number>(2); // Default to table 2
  const [activeRowIndex, setActiveRowIndex] = useState<number>(0); // Row highlighted in learn tab
  const [showCountingGuide, setShowCountingGuide] = useState<boolean>(true); // Toggle to show sequential numbers (e.g. 1, 2, 3...)

  // Quiz State
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [factor1, setFactor1] = useState(2);
  const [factor2, setFactor2] = useState(3);
  const [options, setOptions] = useState<number[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [feedback, setFeedback] = useState("Solve the multiplication mystery!");
  const [showSparkles, setShowSparkles] = useState(false);

  // Generate a random table question (up to table 5)
  const generateQuizQuestion = () => {
    const f1 = Math.floor(Math.random() * 5) + 1; // Tables 1 to 5
    const f2 = Math.floor(Math.random() * 10) + 1; // Multipliers 1 to 10
    const correctAns = f1 * f2;

    setFactor1(f1);
    setFactor2(f2);
    setSelectedAnswer(null);
    setIsCorrect(null);
    setFeedback(`Solve the equation: ${f1} × ${f2} = ?`);

    // Generate smart choices
    const choices = [correctAns];
    while (choices.length < 4) {
      // Add sensible decoys: correct +/- f1, correct +/- f2, or some other table values
      const offsets = [f1, -f1, f2, -f2, 2, -2, 5, -5];
      const offset = offsets[Math.floor(Math.random() * offsets.length)];
      const decoy = correctAns + offset;

      if (decoy > 0 && decoy <= 55 && !choices.includes(decoy)) {
        choices.push(decoy);
      }
    }

    // Shuffle options
    setOptions(choices.sort(() => Math.random() - 0.5));
  };

  useEffect(() => {
    generateQuizQuestion();
  }, []);

  const handleAnswerSelect = (option: number) => {
    if (isCorrect !== null) return;
    setSelectedAnswer(option);

    const correctAns = factor1 * factor2;
    if (option === correctAns) {
      setIsCorrect(true);
      setScore(prev => prev + 10);
      onScoreUpdate(score + 10);
      setStreak(prev => prev + 1);
      setFeedback(`Excellent! ${factor1} times ${factor2} is exactly ${correctAns}! 🌟`);
      setShowSparkles(true);
      setTimeout(() => setShowSparkles(false), 1500);
    } else {
      setIsCorrect(false);
      setStreak(0);
      setFeedback(`Oops! Not quite. Let's look at equal groups: ${factor2} groups of ${factor1} equals ${correctAns}!`);
    }
  };

  // Helper to render equal groups of objects with sequential counting labels (Plates of sweets)
  const renderEqualGroups = (numGroups: number, numPerGroup: number, emoji: string = "🍎") => {
    return (
      <div className="flex flex-wrap items-center justify-center gap-4 p-4 bg-amber-50/40 rounded-2xl border border-amber-100 max-w-xl mx-auto">
        {Array.from({ length: numGroups }).map((_, gIdx) => (
          <div
            key={gIdx}
            className="flex flex-col items-center p-3 bg-white border border-amber-200 rounded-2xl shadow-xs min-w-[100px] relative"
          >
            <span className="text-[10px] font-black text-amber-600 font-mono tracking-wider mb-2">
              PLATE {gIdx + 1}
            </span>
            <div className="flex flex-wrap gap-2 justify-center items-center py-2 px-3 bg-amber-50/50 rounded-xl border border-amber-100/30 min-h-[48px]">
              {Array.from({ length: numPerGroup }).map((_, iIdx) => {
                const globalIdx = gIdx * numPerGroup + iIdx + 1;
                return (
                  <div key={iIdx} className="relative flex items-center justify-center">
                    <span className="text-2xl transform hover:scale-130 transition-transform select-none">
                      {emoji}
                    </span>
                    {showCountingGuide && (
                      <span className="absolute -top-1 -right-1 bg-amber-500 text-white font-mono text-[8px] font-black w-4 h-4 rounded-full flex items-center justify-center border border-white shadow-xs">
                        {globalIdx}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
            <span className="text-[10px] font-mono text-amber-700/80 mt-2 font-bold">{numPerGroup} {numPerGroup === 1 ? "item" : "items"}</span>
          </div>
        ))}
      </div>
    );
  };

  // Determine a nice emoji for the selected table to keep visual learning engaging
  const getTableEmoji = (table: number) => {
    switch (table) {
      case 1: return "🍭";
      case 2: return "🍒";
      case 3: return "🍉";
      case 4: return "⭐";
      case 5: return "🧁";
      default: return "🍎";
    }
  };

  return (
    <div className="bg-white rounded-3xl border-4 border-amber-200 p-6 shadow-xl relative overflow-hidden" id="tables-game-container">
      {showSparkles && (
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center z-50">
          <div className="text-6xl animate-ping opacity-75">✨🍉🍭🧁✨</div>
        </div>
      )}

      {/* Header / Mode Switcher */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-amber-100 pb-4 mb-4">
        <div>
          <h2 className="text-2xl font-black text-amber-800 font-sans flex items-center gap-2">
            <span>🧁</span> Sidharth's Tables Adventure
          </h2>
          <p className="text-xs text-gray-500 font-sans">Learn & master multiplication tables from 1 to 5 with visual groups!</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab("learn")}
            className={`py-1.5 px-4 rounded-full font-bold text-xs transition-all font-sans cursor-pointer flex items-center gap-1.5 ${
              activeTab === "learn"
                ? "bg-amber-500 text-white shadow-sm"
                : "bg-amber-50 text-amber-800 hover:bg-amber-100"
            }`}
            id="btn-tab-learn"
          >
            <BookOpen className="w-3.5 h-3.5" />
            Learn
          </button>
          <button
            onClick={() => setActiveTab("quiz")}
            className={`py-1.5 px-4 rounded-full font-bold text-xs transition-all font-sans cursor-pointer flex items-center gap-1.5 ${
              activeTab === "quiz"
                ? "bg-amber-500 text-white shadow-sm"
                : "bg-amber-50 text-amber-800 hover:bg-amber-100"
            }`}
            id="btn-tab-quiz"
          >
            <Brain className="w-3.5 h-3.5" />
            Play Quiz
          </button>
        </div>
      </div>

      {activeTab === "learn" ? (
        <div className="space-y-6">
          {/* Table select tabs */}
          <div className="flex justify-center gap-2">
            {[1, 2, 3, 4, 5].map((tableNum) => (
              <button
                key={tableNum}
                onClick={() => {
                  setSelectedTable(tableNum);
                  setActiveRowIndex(0);
                }}
                className={`w-11 h-11 rounded-2xl font-black text-base transition-all font-mono border-b-4 cursor-pointer flex flex-col items-center justify-center ${
                  selectedTable === tableNum
                    ? "bg-amber-500 text-white border-amber-700 shadow-md scale-105"
                    : "bg-amber-50 text-amber-800 hover:bg-amber-100 border-transparent"
                }`}
                id={`btn-table-sel-${tableNum}`}
              >
                <span>{tableNum}</span>
                <span className="text-xxxxs -mt-1">{getTableEmoji(tableNum)}</span>
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            {/* Table Rows List */}
            <div className="bg-amber-50/30 border border-amber-100 rounded-2xl p-4 space-y-1 max-h-[380px] overflow-y-auto">
              <h3 className="text-xs font-black text-amber-800 uppercase tracking-wider mb-2 font-mono text-center">
                Table of {selectedTable}
              </h3>
              {Array.from({ length: 10 }).map((_, index) => {
                const multiplier = index + 1;
                const result = selectedTable * multiplier;
                const isSelected = activeRowIndex === index;

                return (
                  <button
                    key={multiplier}
                    onClick={() => setActiveRowIndex(index)}
                    className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl border font-bold text-sm transition-all cursor-pointer ${
                      isSelected
                        ? "bg-amber-500 text-white border-amber-600 shadow-xs"
                        : "bg-white text-slate-700 hover:bg-amber-50/50 border-slate-100"
                    }`}
                    id={`btn-table-row-${multiplier}`}
                  >
                    <div className="flex items-center gap-2 font-mono">
                      <span className="text-amber-600 font-black">{selectedTable}</span>
                      <span className="text-slate-400">×</span>
                      <span className="text-slate-800 font-bold">{multiplier}</span>
                    </div>
                    <div className="font-mono text-base font-black">
                      = {result}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Visualizer Panel */}
            <div className="bg-white rounded-2xl border-2 border-dashed border-amber-200 p-5 space-y-4 text-center">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-2 border-b border-amber-100/50 pb-2">
                <div className="text-left">
                  <h4 className="text-sm font-black text-amber-900 uppercase tracking-widest font-sans">
                    Visual Learning Board
                  </h4>
                  <p className="text-[11px] text-gray-500 font-sans">
                    Each plate holds the group size. Count plates to find the total!
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowCountingGuide(prev => !prev)}
                  className={`px-2.5 py-1 rounded-full text-[10px] font-black font-sans flex items-center gap-1 transition-all cursor-pointer border ${
                    showCountingGuide
                      ? "bg-amber-500 border-amber-600 text-white shadow-xs"
                      : "bg-gray-100 border-gray-200 text-gray-500"
                  }`}
                  id="btn-toggle-guide-learn"
                >
                  <span>🔢</span>
                  <span>{showCountingGuide ? "Counting numbers: ON" : "Counting numbers: OFF"}</span>
                </button>
              </div>

              {/* Equation Statement */}
              <div className="bg-amber-50 px-4 py-3 rounded-2xl inline-flex flex-wrap items-center justify-center gap-2 border border-amber-100">
                <span className="text-2xl font-black text-amber-800 font-mono">{selectedTable}</span>
                <span className="text-sm text-slate-400 font-bold">×</span>
                <span className="text-2xl font-black text-amber-800 font-mono">{activeRowIndex + 1}</span>
                <span className="text-slate-400 font-bold">=</span>
                <span className="text-2xl font-black text-amber-900 font-mono">{selectedTable * (activeRowIndex + 1)}</span>
                <span className="text-xs bg-amber-100 text-amber-900 px-2.5 py-0.5 rounded-full font-bold ml-1">
                  ({activeRowIndex + 1} plates of {selectedTable})
                </span>
              </div>

              {/* Repeated Addition Explanation */}
              <div className="text-xs text-amber-900/80 font-bold bg-amber-50/50 p-2.5 rounded-xl border border-amber-100 max-w-sm mx-auto font-sans">
                <span className="text-gray-500 block text-[10px] font-medium mb-1">REPEATED ADDITION</span>
                {Array.from({ length: activeRowIndex + 1 })
                  .map(() => selectedTable)
                  .join(" + ")}{" "}
                = {selectedTable * (activeRowIndex + 1)}
              </div>

              {/* Equal Groups representation */}
              {renderEqualGroups(activeRowIndex + 1, selectedTable, getTableEmoji(selectedTable))}
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Quiz Score Header */}
          <div className="flex items-center justify-between bg-amber-50 p-3 rounded-2xl border border-amber-100">
            <div className="text-xs font-black text-amber-900 font-mono uppercase tracking-wider">
              TABLE CHALLENGE (1 to 5)
            </div>
            <div className="flex items-center gap-3">
              <div className="bg-amber-100 px-3 py-1 rounded-full font-bold text-amber-900 text-xs flex items-center gap-1 font-sans">
                <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                <span>Score: {score}</span>
              </div>
              {streak > 0 && (
                <div className="bg-red-100 px-2.5 py-0.5 rounded-full font-bold text-red-700 text-xxs animate-bounce font-sans">
                  🔥 Streak: {streak}
                </div>
              )}
            </div>
          </div>

          <div className="text-center space-y-6 py-4">
            {/* Equation Quest Display */}
            <div className="flex items-center justify-center gap-4 py-8 bg-amber-50/50 rounded-2xl border border-amber-100 max-w-md mx-auto">
              <div className="text-5xl font-extrabold text-amber-900 font-mono">{factor1}</div>
              <div className="text-3xl font-bold text-amber-500">×</div>
              <div className="text-5xl font-extrabold text-amber-900 font-mono">{factor2}</div>
              <div className="text-3xl font-bold text-amber-500">=</div>
              <div className="w-18 h-18 rounded-2xl border-4 border-dashed border-amber-300 flex items-center justify-center text-4xl font-extrabold text-amber-950 bg-white shadow-inner font-mono">
                {selectedAnswer !== null ? selectedAnswer : "?"}
              </div>
            </div>

            {/* Visual Help (Always show helper groups so they can count if they are stuck!) */}
            <div className="space-y-3 bg-white/50 border border-amber-100/50 rounded-2xl p-4 max-w-xl mx-auto">
              <div className="flex items-center justify-between gap-2 max-w-md mx-auto px-1">
                <div className="text-xxs font-black text-slate-400 font-mono uppercase tracking-widest flex items-center gap-1">
                  <HelpCircle className="w-3 h-3 text-amber-500" /> Visual Math Hint ({factor2} plates of {factor1})
                </div>
                <button
                  type="button"
                  onClick={() => setShowCountingGuide(prev => !prev)}
                  className={`px-2 py-0.5 rounded-full text-[9px] font-black font-sans flex items-center gap-0.5 transition-all cursor-pointer border ${
                    showCountingGuide
                      ? "bg-amber-500 border-amber-600 text-white"
                      : "bg-gray-100 border-gray-200 text-gray-500"
                  }`}
                  id="btn-toggle-guide-quiz"
                >
                  <span>🔢</span>
                  <span>{showCountingGuide ? "Counting numbers: ON" : "Counting numbers: OFF"}</span>
                </button>
              </div>
              {renderEqualGroups(factor2, factor1, getTableEmoji(factor1))}
            </div>

            {/* Feedback message */}
            <div className="text-sm py-2.5 px-4 rounded-xl bg-amber-50 border border-amber-100 text-amber-900 font-bold max-w-md mx-auto font-sans">
              {feedback}
            </div>

            {/* Answer Selection Grid */}
            <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto pt-2">
              {options.map((option) => {
                const isSelected = selectedAnswer === option;
                const isThisCorrect = option === factor1 * factor2;

                let btnStyle = "bg-amber-50 hover:bg-amber-100 border-amber-200 text-amber-950";
                if (isCorrect !== null) {
                  if (isThisCorrect) {
                    btnStyle = "bg-emerald-500 border-emerald-600 text-white shadow-emerald-200 shadow-md scale-102";
                  } else if (isSelected) {
                    btnStyle = "bg-rose-500 border-rose-600 text-white opacity-85";
                  } else {
                    btnStyle = "bg-gray-100 border-gray-200 text-gray-400 opacity-50";
                  }
                }

                return (
                  <button
                    key={option}
                    onClick={() => handleAnswerSelect(option)}
                    disabled={isCorrect !== null}
                    className={`py-3.5 rounded-2xl font-black text-2xl border-b-4 transition-all flex items-center justify-center cursor-pointer active:scale-95 ${btnStyle}`}
                    id={`btn-table-quiz-option-${option}`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>

            {/* Next question button */}
            {isCorrect !== null && (
              <div className="flex justify-center pt-2">
                <button
                  onClick={generateQuizQuestion}
                  className="flex items-center gap-2 bg-emerald-500 text-white hover:bg-emerald-600 font-bold px-8 py-3 rounded-full shadow-md shadow-emerald-500/20 transition-all font-sans cursor-pointer"
                  id="btn-table-quiz-next"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>Next Challenge!</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
