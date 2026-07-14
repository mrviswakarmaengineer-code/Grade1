import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Award, Heart, Trophy, HelpCircle, ArrowRight, CheckCircle, XCircle } from "lucide-react";
import { playSuccessSound } from "../lib/audio";

interface HindiSubjectProps {
  onScoreUpdate: (score: number) => void;
}

interface HindiAlphabetItem {
  letter: string;
  pronunciation: string;
  word: string;
  englishMeaning: string;
  emoji: string;
}

const HINDI_VOWELS: HindiAlphabetItem[] = [
  { letter: "अ", pronunciation: "A", word: "अनार", englishMeaning: "Anar / Pomegranate", emoji: "🍎" },
  { letter: "आ", pronunciation: "Aa", word: "आम", englishMeaning: "Aam / Mango", emoji: "🥭" },
  { letter: "इ", pronunciation: "I", word: "इमली", englishMeaning: "Imli / Tamarind", emoji: "🍇" },
  { letter: "ई", pronunciation: "Ee", word: "ईख", englishMeaning: "Eekh / Sugarcane", emoji: "🎋" },
  { letter: "उ", pronunciation: "U", word: "उल्लू", englishMeaning: "Ullu / Owl", emoji: "🦉" },
  { letter: "ऊ", pronunciation: "Uu", word: "ऊन", englishMeaning: "Oon / Wool", emoji: "🧶" },
];

interface HindiQuestion {
  id: number;
  question: string;
  options: { text: string; isCorrect: boolean; emoji: string }[];
  explanation: string;
  hint: string;
}

const HINDI_QUESTIONS: HindiQuestion[] = [
  {
    id: 1,
    question: "Which fruit starts with the Hindi vowel 'आ' (Aa for आम)?",
    options: [
      { text: "आम (Aam / Mango)", isCorrect: true, emoji: "🥭" },
      { text: "अनार (Anar / Pomegranate)", isCorrect: false, emoji: "🍎" },
      { text: "इमली (Imli / Tamarind)", isCorrect: false, emoji: "🍇" }
    ],
    explanation: "Superb! 'आ' stands for 'आम' (Aam), which is the delicious Mango! 🥭👑",
    hint: "It is the yellow King of Fruits!"
  },
  {
    id: 2,
    question: "Which animal starts with the Hindi vowel 'उ' (U for उल्लू)?",
    options: [
      { text: "उल्लू (Ullu / Owl)", isCorrect: true, emoji: "🦉" },
      { text: "हाथी (Hathi / Elephant)", isCorrect: false, emoji: "🐘" },
      { text: "शेर (Sher / Lion)", isCorrect: false, emoji: "🦁" }
    ],
    explanation: "Splendid! 'उ' stands for 'उल्लू' (Ullu), which means Owl - just like our math coach Sidharth! 🦉📚",
    hint: "Think of an owl that flies at night!"
  },
  {
    id: 3,
    question: "Match 'अनार' (Anar / Pomegranate) with its starting letter:",
    options: [
      { text: "अ", isCorrect: true, emoji: "🍎" },
      { text: "आ", isCorrect: false, emoji: "🥭" },
      { text: "इ", isCorrect: false, emoji: "🍇" }
    ],
    explanation: "Perfect! 'अ' stands for 'अनार' (Anar), which is Pomegranate! 🍎❤️",
    hint: "It is a red fruit packed with small sweet seeds!"
  },
  {
    id: 4,
    question: "What does 'इमली' (Imli) mean, starting with the vowel 'इ'?",
    options: [
      { text: "Tamarind", isCorrect: true, emoji: "🍇" },
      { text: "Sugarcane", isCorrect: false, emoji: "🎋" },
      { text: "Wool", isCorrect: false, emoji: "🧶" }
    ],
    explanation: "Excellent! 'इ' stands for 'इमली' (Imli), which is Tamarind - sour and sweet! 🍇😋",
    hint: "It's a tangy-sour brown pod!"
  }
];

export default function HindiSubject({ onScoreUpdate }: HindiSubjectProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOptIdx, setSelectedOptIdx] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [showExplanation, setShowExplanation] = useState(false);
  const [completed, setCompleted] = useState(false);

  const activeQuest = HINDI_QUESTIONS[currentIdx];

  const handleOptionClick = (optIdx: number) => {
    if (isAnswered) return;
    setSelectedOptIdx(optIdx);
    setIsAnswered(true);
    setShowExplanation(true);

    const option = activeQuest.options[optIdx];
    if (option.isCorrect) {
      setScore(prev => prev + 15);
      onScoreUpdate(15);
      playSuccessSound();
    }
  };

  const handleNext = () => {
    if (currentIdx < HINDI_QUESTIONS.length - 1) {
      setCurrentIdx(prev => prev + 1);
      setSelectedOptIdx(null);
      setIsAnswered(false);
      setShowExplanation(false);
    } else {
      setCompleted(true);
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedOptIdx(null);
    setIsAnswered(false);
    setScore(0);
    setShowExplanation(false);
    setCompleted(false);
  };

  return (
    <div className="bg-white rounded-3xl border-4 border-rose-200 p-6 shadow-xl relative overflow-hidden" id="hindi-subject-container">
      {/* Decorative Hindi text background */}
      <div className="absolute top-2 right-4 opacity-10 select-none text-6xl font-extrabold text-rose-500 pointer-events-none">
        हिंदी
      </div>

      <div className="flex items-center justify-between border-b-2 border-rose-50 pb-4 mb-5">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 bg-rose-500 rounded-xl flex items-center justify-center text-xl text-white shadow-xs font-bold">
            अ
          </div>
          <div>
            <h2 className="font-black text-xl text-slate-800 font-sans tracking-tight">Hindi Language (हिंदी)</h2>
            <p className="text-xs text-rose-600 font-bold font-mono">Swarn & Shabd (स्वर - शब्द ज्ञान)</p>
          </div>
        </div>
        <div className="flex items-center gap-2 bg-rose-50 px-3 py-1.5 rounded-full border border-rose-100">
          <Trophy className="w-4 h-4 text-rose-600" />
          <span className="text-xs font-black text-rose-950 font-sans">Subject Score: {score}</span>
        </div>
      </div>

      {/* Swar Grid for Reference */}
      <div className="bg-rose-50/50 p-4 rounded-2xl border border-rose-100 mb-6">
        <h3 className="text-xs font-black text-rose-800 uppercase tracking-wider font-mono mb-2.5">💡 Learn the Vowels (स्वर):</h3>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
          {HINDI_VOWELS.map((item) => (
            <div key={item.letter} className="bg-white p-2 rounded-xl text-center border border-rose-100 shadow-xs">
              <span className="block text-2xl font-black text-rose-950">{item.letter}</span>
              <span className="block text-[10px] font-bold text-gray-400 font-mono">({item.pronunciation})</span>
              <span className="block text-sm mt-1">{item.emoji}</span>
              <span className="block text-[10px] font-bold text-slate-700 leading-none truncate">{item.word}</span>
            </div>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {!completed ? (
          <motion.div
            key={currentIdx}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="space-y-6"
          >
            {/* Question Card */}
            <div className="bg-rose-50/20 rounded-2xl border border-rose-100/50 p-5 space-y-2">
              <span className="text-xs text-gray-400 font-bold font-mono block">
                Quiz Question {currentIdx + 1} of {HINDI_QUESTIONS.length}
              </span>
              <h3 className="text-lg font-black text-slate-800 font-sans leading-snug">
                {activeQuest.question}
              </h3>
            </div>

            {/* Options List */}
            <div className="grid grid-cols-1 gap-3">
              {activeQuest.options.map((option, idx) => {
                const isSelected = selectedOptIdx === idx;
                const isCorrect = option.isCorrect;
                
                let optionStyle = "bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-800";
                
                if (isAnswered) {
                  if (isCorrect) {
                    optionStyle = "bg-rose-100 border-rose-400 text-rose-950 font-extrabold";
                  } else if (isSelected) {
                    optionStyle = "bg-rose-100 border-rose-400 text-rose-950";
                  } else {
                    optionStyle = "bg-slate-50 border-slate-200 text-slate-400 opacity-60";
                  }
                }

                return (
                  <button
                    key={idx}
                    disabled={isAnswered}
                    onClick={() => handleOptionClick(idx)}
                    className={`flex items-center gap-4 p-4 rounded-2xl border-2 border-b-4 transition-all text-left font-sans text-sm md:text-base cursor-pointer ${optionStyle}`}
                    id={`hindi-opt-btn-${idx}`}
                  >
                    <span className="text-2xl bg-white p-2 rounded-xl shadow-xs border shrink-0">
                      {option.emoji}
                    </span>
                    <span className="flex-1 font-bold">{option.text}</span>
                    {isAnswered && isCorrect && (
                      <CheckCircle className="w-6 h-6 text-rose-600 shrink-0" />
                    )}
                    {isAnswered && isSelected && !isCorrect && (
                      <XCircle className="w-6 h-6 text-rose-600 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Interactive Hints & Explanations */}
            <AnimatePresence>
              {showExplanation && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="bg-rose-50 border-2 border-rose-200 p-4 rounded-2xl space-y-3"
                >
                  <p className="text-sm font-semibold text-rose-950 font-sans leading-relaxed">
                    {activeQuest.explanation}
                  </p>
                  <button
                    onClick={handleNext}
                    className="flex items-center justify-center gap-2 w-full bg-rose-500 hover:bg-rose-600 text-white font-black py-3 rounded-xl border-b-4 border-rose-700 transition-all font-sans text-sm cursor-pointer"
                    id="hindi-next-btn"
                  >
                    <span>{currentIdx < HINDI_QUESTIONS.length - 1 ? "Next Question" : "Complete Hindi Quiz"}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            {!isAnswered && (
              <div className="flex items-start gap-2.5 bg-amber-50/50 p-3.5 rounded-2xl border border-amber-100 text-xs">
                <HelpCircle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <p className="text-amber-800 font-medium font-sans">
                  <strong>Sidharth's Tip:</strong> {activeQuest.hint}
                </p>
              </div>
            )}
          </motion.div>
        ) : (
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-center py-8 space-y-6"
          >
            <div className="w-20 h-20 bg-rose-100 rounded-full flex items-center justify-center text-4xl mx-auto shadow-md border-2 border-rose-300">
              🎉🏆
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-black text-slate-800 font-sans">हिंदी भाषा के विजेता!</h3>
              <p className="text-sm text-slate-600 font-sans max-w-sm mx-auto">
                Excellent! You solved the Hindi Swar puzzles flawlessly! You scored <strong>{score}</strong> out of <strong>60 points</strong>!
              </p>
            </div>
            <button
              onClick={handleRestart}
              className="bg-rose-500 hover:bg-rose-600 text-white font-black px-6 py-3 rounded-2xl border-b-4 border-rose-700 active:scale-95 transition-all font-sans text-sm cursor-pointer"
              id="hindi-restart-btn"
            >
              Play Hindi Again! 🏆
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
