import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Award, Heart, Trophy, HelpCircle, ArrowRight, CheckCircle, XCircle } from "lucide-react";
import { playSuccessSound } from "../lib/audio";

interface TeluguSubjectProps {
  onScoreUpdate: (score: number) => void;
}

interface TeluguAlphabetItem {
  letter: string;
  pronunciation: string;
  word: string;
  englishMeaning: string;
  emoji: string;
}

const TELUGU_VOWELS: TeluguAlphabetItem[] = [
  { letter: "అ", pronunciation: "A", word: "అమ్మ", englishMeaning: "Amma / Mother", emoji: "👩" },
  { letter: "ఆ", pronunciation: "Aa", word: "ఆవు", englishMeaning: "Aavu / Cow", emoji: "🐄" },
  { letter: "ఇ", pronunciation: "I", word: "ఇల్లు", englishMeaning: "Illu / House", emoji: "🏠" },
  { letter: "ఈ", pronunciation: "Ee", word: "ఈగ", englishMeaning: "Eega / Housefly", emoji: "🪰" },
  { letter: "ఉ", pronunciation: "U", word: "ఉడుత", englishMeaning: "Uduta / Squirrel", emoji: "🐿️" },
  { letter: "ఊ", pronunciation: "Uu", word: "ఊయల", englishMeaning: "Ooyala / Cradle-Swing", emoji: "🪁" },
];

interface TeluguQuestion {
  id: number;
  question: string;
  options: { text: string; isCorrect: boolean; emoji: string }[];
  explanation: string;
  hint: string;
}

const TELUGU_QUESTIONS: TeluguQuestion[] = [
  {
    id: 1,
    question: "Which picture starts with the Telugu vowel 'అ' (A for అమ్మ)?",
    options: [
      { text: "అమ్మ (Amma / Mother)", isCorrect: true, emoji: "👩" },
      { text: "ఆవు (Aavu / Cow)", isCorrect: false, emoji: "🐄" },
      { text: "ఇల్లు (Illu / House)", isCorrect: false, emoji: "🏠" }
    ],
    explanation: "Excellent! 'అ' stands for 'అమ్మ' (Amma), which means Mother! 👩❤️",
    hint: "It means Mother in Telugu!"
  },
  {
    id: 2,
    question: "Which picture starts with the Telugu vowel 'ఇ' (I for ఇల్లు)?",
    options: [
      { text: "ఆవు (Aavu / Cow)", isCorrect: false, emoji: "🐄" },
      { text: "ఇల్లు (Illu / House)", isCorrect: true, emoji: "🏠" },
      { text: "ఈగ (Eega / Fly)", isCorrect: false, emoji: "🪰" }
    ],
    explanation: "Fabulous! 'ఇ' stands for 'ఇల్లు' (Illu), which means House! 🏠",
    hint: "It is a place where we live with our family!"
  },
  {
    id: 3,
    question: "Match the animal 'ఆవు' (Aavu / Cow) with its starting letter:",
    options: [
      { text: "అ", isCorrect: false, emoji: "👩" },
      { text: "ఆ", isCorrect: true, emoji: "🐄" },
      { text: "ఉ", isCorrect: false, emoji: "🐿️" }
    ],
    explanation: "Great job! 'ఆ' stands for 'ఆవు' (Aavu), which means Cow! 🐄🌾",
    hint: "It's the long vowel 'Aa' sound!"
  },
  {
    id: 4,
    question: "What is the Telugu word for squirrel starting with 'ఉ'?",
    options: [
      { text: "ఉడుత (Uduta)", isCorrect: true, emoji: "🐿️" },
      { text: "ఈగ (Eega)", isCorrect: false, emoji: "🪰" },
      { text: "ఊయల (Ooyala)", isCorrect: false, emoji: "🪁" }
    ],
    explanation: "Super! 'ఉ' stands for 'ఉడుత' (Uduta), which means Squirrel! 🐿️🥜",
    hint: "Think of a small, striped animal that runs up trees!"
  }
];

export default function TeluguSubject({ onScoreUpdate }: TeluguSubjectProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOptIdx, setSelectedOptIdx] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [showExplanation, setShowExplanation] = useState(false);
  const [completed, setCompleted] = useState(false);

  const activeQuest = TELUGU_QUESTIONS[currentIdx];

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
    if (currentIdx < TELUGU_QUESTIONS.length - 1) {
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
    <div className="bg-white rounded-3xl border-4 border-amber-200 p-6 shadow-xl relative overflow-hidden" id="telugu-subject-container">
      {/* Decorative Telugu text background */}
      <div className="absolute top-2 right-4 opacity-10 select-none text-6xl font-extrabold text-amber-500 pointer-events-none">
        తెలుగు
      </div>

      <div className="flex items-center justify-between border-b-2 border-amber-50 pb-4 mb-5">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 bg-amber-500 rounded-xl flex items-center justify-center text-xl text-white shadow-xs font-bold">
            అ
          </div>
          <div>
            <h2 className="font-black text-xl text-slate-800 font-sans tracking-tight">Telugu Language (తెలుగు)</h2>
            <p className="text-xs text-amber-600 font-bold font-mono">Vowels & Pictures (అచ్చులు - పదాలు)</p>
          </div>
        </div>
        <div className="flex items-center gap-2 bg-amber-50 px-3 py-1.5 rounded-full border border-amber-100">
          <Trophy className="w-4 h-4 text-amber-600" />
          <span className="text-xs font-black text-amber-950 font-sans">Subject Score: {score}</span>
        </div>
      </div>

      {/* Vowels Grid for Reference */}
      <div className="bg-amber-50/50 p-4 rounded-2xl border border-amber-100 mb-6">
        <h3 className="text-xs font-black text-amber-800 uppercase tracking-wider font-mono mb-2.5">💡 Learn the Vowels (అచ్చులు):</h3>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
          {TELUGU_VOWELS.map((item) => (
            <div key={item.letter} className="bg-white p-2 rounded-xl text-center border border-amber-100 shadow-xs">
              <span className="block text-2xl font-black text-amber-950">{item.letter}</span>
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
            <div className="bg-amber-50/20 rounded-2xl border border-amber-100/50 p-5 space-y-2">
              <span className="text-xs text-gray-400 font-bold font-mono block">
                Quiz Question {currentIdx + 1} of {TELUGU_QUESTIONS.length}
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
                    optionStyle = "bg-amber-100 border-amber-400 text-amber-950 font-extrabold";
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
                    id={`telugu-opt-btn-${idx}`}
                  >
                    <span className="text-2xl bg-white p-2 rounded-xl shadow-xs border shrink-0">
                      {option.emoji}
                    </span>
                    <span className="flex-1 font-bold">{option.text}</span>
                    {isAnswered && isCorrect && (
                      <CheckCircle className="w-6 h-6 text-amber-600 shrink-0" />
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
                  className="bg-amber-50 border-2 border-amber-200 p-4 rounded-2xl space-y-3"
                >
                  <p className="text-sm font-semibold text-amber-950 font-sans leading-relaxed">
                    {activeQuest.explanation}
                  </p>
                  <button
                    onClick={handleNext}
                    className="flex items-center justify-center gap-2 w-full bg-amber-500 hover:bg-amber-600 text-white font-black py-3 rounded-xl border-b-4 border-amber-700 transition-all font-sans text-sm cursor-pointer"
                    id="telugu-next-btn"
                  >
                    <span>{currentIdx < TELUGU_QUESTIONS.length - 1 ? "Next Question" : "Complete Telugu Quiz"}</span>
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
            <div className="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center text-4xl mx-auto shadow-md border-2 border-amber-300">
              🎉🌸
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-black text-slate-800 font-sans">తెలుగు భాషా కోవిదుడు!</h3>
              <p className="text-sm text-slate-600 font-sans max-w-sm mx-auto">
                Excellent! You solved the Telugu language puzzles beautifully! You scored <strong>{score}</strong> out of <strong>60 points</strong>!
              </p>
            </div>
            <button
              onClick={handleRestart}
              className="bg-amber-500 hover:bg-amber-600 text-white font-black px-6 py-3 rounded-2xl border-b-4 border-amber-700 active:scale-95 transition-all font-sans text-sm cursor-pointer"
              id="telugu-restart-btn"
            >
              Play Telugu Again! 🌸
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
