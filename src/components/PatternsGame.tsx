import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Star, RefreshCw, Sparkles, Wand2 } from "lucide-react";

interface PatternsGameProps {
  onScoreUpdate: (score: number) => void;
}

interface Pattern {
  id: string;
  sequence: string[]; // e.g., ["🍎", "🍌", "🍎", "🍌"]
  options: string[];  // e.g., ["🍎", "🍌", "🍇", "🍊"]
  correctAnswer: string; // "🍎"
  description: string; // "An AB AB fruit pattern! Apple, banana, apple, banana..."
  type: "AB" | "AAB" | "ABB" | "ABC";
}

const PATTERNS_POOL: Pattern[] = [
  {
    id: "fruits-ab",
    sequence: ["🍎", "🍌", "🍎", "🍌", "🍎"],
    options: ["🍎", "🍌", "🍇", "🍊"],
    correctAnswer: "🍌",
    description: "An A-B-A-B fruit pattern! Apple, Banana, Apple, Banana, Apple, then...",
    type: "AB"
  },
  {
    id: "shapes-ab",
    sequence: ["🔴", "🔵", "🔴", "🔵", "🔴"],
    options: ["🔴", "🔵", "🟢", "🟡"],
    correctAnswer: "🔵",
    description: "An A-B-A-B color circle pattern! Red, Blue, Red, Blue, Red, then...",
    type: "AB"
  },
  {
    id: "weather-ab",
    sequence: ["☀️", "🌧️", "☀️", "🌧️", "☀️"],
    options: ["☀️", "🌧️", "❄️", "⚡"],
    correctAnswer: "🌧️",
    description: "An A-B-A-B weather pattern! Sun, Rain, Sun, Rain, Sun, then...",
    type: "AB"
  },
  {
    id: "animals-abb",
    sequence: ["🐱", "🐶", "🐶", "🐱", "🐶"],
    options: ["🐱", "🐶", "🦁", "🐭"],
    correctAnswer: "🐶",
    description: "An A-B-B-A-B-B pattern! Kitten, Puppy, Puppy, Kitten, Puppy, then...",
    type: "ABB"
  },
  {
    id: "stars-aab",
    sequence: ["🌟", "🌟", "🌙", "🌟", "🌟"],
    options: ["🌟", "🌙", "☁️", "☄️"],
    correctAnswer: "🌙",
    description: "An A-A-B-A-A-B pattern! Star, Star, Moon, Star, Star, then...",
    type: "AAB"
  },
  {
    id: "transport-abc",
    sequence: ["🚗", "✈️", "🚢", "🚗", "✈️"],
    options: ["🚗", "✈️", "🚢", "🚲"],
    correctAnswer: "🚢",
    description: "An A-B-C-A-B-C pattern! Car, Airplane, Ship, Car, Airplane, then...",
    type: "ABC"
  },
  {
    id: "sweets-abb",
    sequence: ["🍩", "🍬", "🍬", "🍩", "🍬"],
    options: ["🍩", "🍬", "🧁", "🍫"],
    correctAnswer: "🍬",
    description: "An A-B-B-A-B-B sweet pattern! Donut, Candy, Candy, Donut, Candy, then...",
    type: "ABB"
  },
  {
    id: "sports-abc",
    sequence: ["⚽", "🏀", "🎾", "⚽", "🏀"],
    options: ["⚽", "🏀", "🎾", "🏐"],
    correctAnswer: "🎾",
    description: "An A-B-C-A-B-C sports pattern! Soccer, Basketball, Tennis, Soccer, Basketball, then...",
    type: "ABC"
  },
  {
    id: "trees-aab",
    sequence: ["🌳", "🌳", "🌸", "🌳", "🌳"],
    options: ["🌳", "🌸", "🍁", "🌱"],
    correctAnswer: "🌸",
    description: "An A-A-B-A-A-B nature pattern! Tree, Tree, Flower, Tree, Tree, then...",
    type: "AAB"
  },
  {
    id: "toys-abb",
    sequence: ["🧸", "🎈", "🎈", "🧸", "🎈"],
    options: ["🧸", "🎈", "🪁", "🚗"],
    correctAnswer: "🎈",
    description: "An A-B-B-A-B-B toy pattern! Teddy, Balloon, Balloon, Teddy, Balloon, then...",
    type: "ABB"
  }
];

export default function PatternsGame({ onScoreUpdate }: PatternsGameProps) {
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);

  const [activePattern, setActivePattern] = useState<Pattern>(PATTERNS_POOL[0]);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [feedback, setFeedback] = useState("Look at the row of symbols. What comes next to complete the magic pattern?");
  const [showSparkles, setShowSparkles] = useState(false);

  const initNewPattern = () => {
    // Select a random pattern, making sure it's different from current if possible
    let nextPattern = activePattern;
    if (PATTERNS_POOL.length > 1) {
      while (nextPattern.id === activePattern.id) {
        const idx = Math.floor(Math.random() * PATTERNS_POOL.length);
        nextPattern = PATTERNS_POOL[idx];
      }
    } else {
      nextPattern = PATTERNS_POOL[0];
    }

    setActivePattern(nextPattern);
    setSelectedAnswer(null);
    setIsCorrect(null);
    setFeedback("Look at the row of symbols. What comes next to complete the magic pattern?");
  };

  useEffect(() => {
    initNewPattern();
  }, []);

  const handleAnswerSelect = (option: string) => {
    if (isCorrect !== null) return;
    setSelectedAnswer(option);

    if (option === activePattern.correctAnswer) {
      setIsCorrect(true);
      setScore(prev => prev + 10);
      onScoreUpdate(score + 10);
      setStreak(prev => prev + 1);
      setFeedback(`Hoo-hoo! Perfect! You cracked the pattern! ${activePattern.description} 🌟`);
      setShowSparkles(true);
      setTimeout(() => setShowSparkles(false), 1500);
    } else {
      setIsCorrect(false);
      setStreak(0);
      setFeedback(`Not quite! Look at the sequence again. It goes: ${activePattern.sequence.join(", ")}. Can you see the repeating pattern?`);
    }
  };

  return (
    <div className="bg-white rounded-3xl border-4 border-indigo-200 p-6 shadow-xl relative overflow-hidden" id="patterns-game-container">
      {showSparkles && (
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center z-50">
          <div className="text-6xl animate-ping opacity-75">✨💖🌟</div>
        </div>
      )}

      {/* Score Header */}
      <div className="flex items-center justify-end gap-3 border-b border-indigo-100 pb-3 mb-4">
        <div className="bg-indigo-100 px-4 py-1.5 rounded-full font-bold text-indigo-900 text-sm flex items-center gap-1 font-sans">
          <Star className="w-4 h-4 fill-indigo-500 text-indigo-500" />
          <span>Score: {score}</span>
        </div>
        {streak > 0 && (
          <div className="bg-red-100 px-3 py-1 rounded-full font-bold text-red-700 text-xs animate-bounce font-sans">
            🔥 Streak: {streak}
          </div>
        )}
      </div>

      <div className="text-center space-y-6 my-4">
        <div className="flex items-center justify-center gap-2 text-indigo-800 font-bold">
          <Wand2 className="w-5 h-5 text-indigo-600" />
          <span className="font-mono text-sm tracking-wide uppercase">Sidharth's Pattern Quest</span>
        </div>

        {/* Pattern Display Board */}
        <div className="bg-indigo-50/50 rounded-2xl border border-indigo-100 p-8 max-w-lg mx-auto flex flex-col items-center justify-center gap-4">
          <div className="flex items-center justify-center gap-3 sm:gap-4 flex-wrap">
            {activePattern.sequence.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: idx * 0.08 }}
                className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white border-2 border-indigo-200 flex items-center justify-center text-3xl sm:text-4xl shadow-sm hover:rotate-6 transition-transform"
              >
                {item}
              </motion.div>
            ))}
            
            {/* The Mystery Next Item */}
            <motion.div
              animate={isCorrect ? { scale: [1, 1.15, 1], backgroundColor: "#ecfdf5", borderColor: "#10b981" } : { scale: [1, 1.05, 1] }}
              transition={{ repeat: isCorrect ? 0 : Infinity, duration: 2 }}
              className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl border-4 border-dashed flex items-center justify-center text-3xl sm:text-4xl shadow-sm ${
                isCorrect 
                  ? "bg-emerald-50 border-emerald-400 text-emerald-600 font-black" 
                  : isCorrect === false
                  ? "bg-rose-50 border-rose-400 text-rose-500 font-black"
                  : "bg-indigo-50 border-indigo-300 text-indigo-400 font-black"
              }`}
            >
              {isCorrect 
                ? activePattern.correctAnswer 
                : isCorrect === false 
                ? "❌" 
                : "?"
              }
            </motion.div>
          </div>
          
          <div className="text-xs bg-indigo-100/40 text-indigo-950 font-bold px-3 py-1 rounded-full border border-indigo-200 mt-2 font-mono uppercase tracking-widest">
            Pattern Type: {activePattern.type}
          </div>
        </div>

        {/* Feedback Bubble */}
        <div className="text-center py-2 px-4 rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-900 font-bold font-sans animate-fade-in max-w-lg mx-auto">
          {feedback}
        </div>

        {/* Answer Options */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-md mx-auto pt-2">
          {activePattern.options.map((option) => {
            const isSelected = selectedAnswer === option;
            const isThisCorrect = option === activePattern.correctAnswer;

            let btnStyle = "bg-indigo-50 hover:bg-indigo-100 border-indigo-200 text-indigo-950";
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
                className={`py-4 rounded-2xl font-black text-4xl border-b-4 transition-all flex items-center justify-center cursor-pointer active:scale-95 ${btnStyle}`}
                id={`btn-pattern-option-${option}`}
              >
                {option}
              </button>
            );
          })}
        </div>

        {/* Next Question Control */}
        {isCorrect !== null && (
          <div className="flex justify-center pt-4">
            <button
              onClick={initNewPattern}
              className="flex items-center gap-2 bg-emerald-500 text-white hover:bg-emerald-600 font-bold px-8 py-3.5 rounded-full shadow-md shadow-emerald-500/20 transition-all font-sans cursor-pointer"
              id="btn-pattern-next"
            >
              <RefreshCw className="w-5 h-5" />
              <span>Next Pattern!</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
