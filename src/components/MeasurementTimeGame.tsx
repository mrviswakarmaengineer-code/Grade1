import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Star, RefreshCw, Sparkles, Clock, Compass, ArrowRight } from "lucide-react";

interface MeasurementTimeGameProps {
  onScoreUpdate: (score: number) => void;
}

interface CompareQuestion {
  questionText: string;
  itemA: { name: string; emoji: string; weightValue: number; sizeValue: number };
  itemB: { name: string; emoji: string; weightValue: number; sizeValue: number };
  criteria: "heavier" | "lighter" | "longer" | "shorter";
  correctAnswer: "A" | "B";
  hint: string;
}

const COMPARISON_POOL: CompareQuestion[] = [
  {
    questionText: "Which animal is heavier?",
    itemA: { name: "Elephant", emoji: "🐘", weightValue: 100, sizeValue: 10 },
    itemB: { name: "Mouse", emoji: "🐭", weightValue: 1, sizeValue: 1 },
    criteria: "heavier",
    correctAnswer: "A",
    hint: "An elephant is big and weighs a lot!"
  },
  {
    questionText: "Which object is longer?",
    itemA: { name: "Yellow Pencil", emoji: "✏️", weightValue: 2, sizeValue: 8 },
    itemB: { name: "Red Crayon", emoji: "🖍️", weightValue: 1, sizeValue: 4 },
    criteria: "longer",
    correctAnswer: "A",
    hint: "The pencil stretches much further!"
  },
  {
    questionText: "Which vehicle is shorter?",
    itemA: { name: "Big Red Bus", emoji: "🚌", weightValue: 50, sizeValue: 12 },
    itemB: { name: "Little Car", emoji: "🚗", weightValue: 10, sizeValue: 5 },
    criteria: "shorter",
    correctAnswer: "B",
    hint: "A car is much smaller than a big school bus!"
  },
  {
    questionText: "Which item holds less water?",
    itemA: { name: "Huge Bucket", emoji: "🪣", weightValue: 5, sizeValue: 15 },
    itemB: { name: "Small Tea Cup", emoji: "☕", weightValue: 1, sizeValue: 2 },
    criteria: "shorter", // represents holding less capacity
    correctAnswer: "B",
    hint: "A tiny tea cup holds only a little sip!"
  },
  {
    questionText: "Which is lighter?",
    itemA: { name: "Feather", emoji: "🪶", weightValue: 1, sizeValue: 3 },
    itemB: { name: "Heavy Rock", emoji: "🪨", weightValue: 80, sizeValue: 5 },
    criteria: "lighter",
    correctAnswer: "A",
    hint: "A feather can float on the wind because it weighs almost nothing!"
  },
  {
    questionText: "Which vehicle is longer?",
    itemA: { name: "Super Train", emoji: "🚂", weightValue: 500, sizeValue: 40 },
    itemB: { name: "Auto Rickshaw", emoji: "🛺", weightValue: 15, sizeValue: 4 },
    criteria: "longer",
    correctAnswer: "A",
    hint: "A train has many coaches joined together, making it incredibly long!"
  },
  {
    questionText: "Which object is heavier?",
    itemA: { name: "Wooden Table", emoji: "🪑", weightValue: 30, sizeValue: 6 },
    itemB: { name: "Leaf", emoji: "🍃", weightValue: 1, sizeValue: 1 },
    criteria: "heavier",
    correctAnswer: "A",
    hint: "A solid wooden chair or table is heavy to lift, but a leaf is super light!"
  },
  {
    questionText: "Which item is shorter?",
    itemA: { name: "Tall Palm Tree", emoji: "🌴", weightValue: 120, sizeValue: 15 },
    itemB: { name: "Small Flower", emoji: "🌸", weightValue: 1, sizeValue: 2 },
    criteria: "shorter",
    correctAnswer: "B",
    hint: "A small garden flower grows close to the ground!"
  },
  {
    questionText: "Which is lighter?",
    itemA: { name: "School Bag full of Books", emoji: "🎒", weightValue: 25, sizeValue: 6 },
    itemB: { name: "Single Balloon", emoji: "🎈", weightValue: 1, sizeValue: 3 },
    criteria: "lighter",
    correctAnswer: "B",
    hint: "A gas balloon is so light it can float in the air!"
  }
];

export default function MeasurementTimeGame({ onScoreUpdate }: MeasurementTimeGameProps) {
  const [gameMode, setGameMode] = useState<"time" | "measurement">("time");
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);

  // Time Mode State
  const [clockHour, setClockHour] = useState(3);
  const [timeOptions, setTimeOptions] = useState<number[]>([]);
  const [selectedTime, setSelectedTime] = useState<number | null>(null);
  const [isTimeCorrect, setIsTimeCorrect] = useState<boolean | null>(null);

  // Measurement Mode State
  const [compareQuest, setCompareQuest] = useState<CompareQuestion>(COMPARISON_POOL[0]);
  const [selectedCompare, setSelectedCompare] = useState<"A" | "B" | null>(null);
  const [isCompareCorrect, setIsCompareCorrect] = useState<boolean | null>(null);

  const [feedback, setFeedback] = useState("Look at the clock! What hour is the small hand pointing to?");
  const [showSparkles, setShowSparkles] = useState(false);

  // Initialize Clock
  const initClockQuestion = () => {
    const randomHour = Math.floor(Math.random() * 12) + 1; // 1 to 12
    setClockHour(randomHour);
    setSelectedTime(null);
    setIsTimeCorrect(null);

    const options = [randomHour];
    while (options.length < 4) {
      const option = Math.floor(Math.random() * 12) + 1;
      if (!options.includes(option)) {
        options.push(option);
      }
    }
    setTimeOptions(options.sort(() => Math.random() - 0.5));
    setFeedback("Hoo-hoo! Check the clock hands! The short red hand shows the hour. What time is it?");
  };

  // Initialize Comparison
  const initCompareQuestion = () => {
    const randomIndex = Math.floor(Math.random() * COMPARISON_POOL.length);
    setCompareQuest(COMPARISON_POOL[randomIndex]);
    setSelectedCompare(null);
    setIsCompareCorrect(null);
    setFeedback(COMPARISON_POOL[randomIndex].questionText);
  };

  useEffect(() => {
    if (gameMode === "time") {
      initClockQuestion();
    } else {
      initCompareQuestion();
    }
  }, [gameMode]);

  const handleTimeSelect = (hour: number) => {
    if (isTimeCorrect !== null) return;
    setSelectedTime(hour);

    if (hour === clockHour) {
      setIsTimeCorrect(true);
      setScore(prev => {
        const newScore = prev + 10;
        onScoreUpdate(newScore);
        return newScore;
      });
      setStreak(prev => prev + 1);
      setFeedback(`Hoo-hoo! Outstanding! It is exactly ${clockHour} o'clock! ⏰`);
      setShowSparkles(true);
      setTimeout(() => setShowSparkles(false), 1500);
    } else {
      setIsTimeCorrect(false);
      setStreak(0);
      setFeedback(`Oh! Look at the short red hand. It is pointing at ${clockHour}. So it is ${clockHour} o'clock!`);
    }
  };

  const handleCompareSelect = (choice: "A" | "B") => {
    if (isCompareCorrect !== null) return;
    setSelectedCompare(choice);

    if (choice === compareQuest.correctAnswer) {
      setIsCompareCorrect(true);
      setScore(prev => {
        const newScore = prev + 10;
        onScoreUpdate(newScore);
        return newScore;
      });
      setStreak(prev => prev + 1);
      setFeedback(`Hoo-hoo! Splendid! You are correct. ${compareQuest.hint} 🌟`);
      setShowSparkles(true);
      setTimeout(() => setShowSparkles(false), 1500);
    } else {
      setIsCompareCorrect(false);
      setStreak(0);
      setFeedback(`Let's think. ${compareQuest.hint}`);
    }
  };

  // SVG Clock Hand Rotations
  const hourAngle = (clockHour * 30); // 360 / 12 = 30 deg per hour
  const minuteAngle = 0; // Always o'clock, so pointing to 12 (0 deg)

  return (
    <div className="bg-white rounded-3xl border-4 border-rose-200 p-6 shadow-xl relative overflow-hidden" id="measurements-game-container">
      {/* Celebration Sparkles */}
      <AnimatePresence>
        {showSparkles && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-rose-500/10 pointer-events-none flex items-center justify-center z-10"
          >
            <div className="text-center">
              <Sparkles className="w-20 h-20 text-rose-500 animate-bounce mx-auto" />
              <p className="text-rose-700 font-bold text-2xl mt-2 animate-pulse font-sans">Superb! Time Mastery</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b-2 border-rose-100 pb-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-rose-800 flex items-center gap-2 font-sans">
            <span className="text-3xl">⏰</span> Sunny's Day Tracker
          </h2>
          <p className="text-sm text-gray-500 font-sans">ICSE Mathematics • Reading Clocks & Comparing Sizes/Weights</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="bg-rose-100 px-4 py-2 rounded-full font-bold text-rose-900 text-sm flex items-center gap-1 font-sans">
            <Star className="w-4 h-4 fill-rose-500 text-rose-500" />
            <span>Score: {score}</span>
          </div>
          {streak > 0 && (
            <div className="bg-red-100 px-3 py-1 rounded-full font-bold text-red-700 text-xs animate-bounce font-sans">
              🔥 Streak: {streak}
            </div>
          )}
        </div>
      </div>

      {/* Mode selectors */}
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setGameMode("time")}
          className={`flex-1 py-3 px-4 rounded-2xl font-bold text-sm transition-all font-sans cursor-pointer ${
            gameMode === "time"
              ? "bg-rose-500 text-white shadow-md border-b-4 border-rose-700"
              : "bg-rose-50 text-rose-800 hover:bg-rose-100 border-b-4 border-transparent"
          }`}
          id="btn-mode-time"
        >
          ⏰ Tell the Time
        </button>
        <button
          onClick={() => setGameMode("measurement")}
          className={`flex-1 py-3 px-4 rounded-2xl font-bold text-sm transition-all font-sans cursor-pointer ${
            gameMode === "measurement"
              ? "bg-rose-500 text-white shadow-md border-b-4 border-rose-700"
              : "bg-rose-50 text-rose-800 hover:bg-rose-100 border-b-4 border-transparent"
          }`}
          id="btn-mode-measure"
        >
          ⚖️ Compare (Heavy / Long)
        </button>
      </div>

      {/* Game Content */}
      {gameMode === "time" ? (
        <div className="space-y-6">
          {/* Clock SVG Canvas */}
          <div className="bg-rose-50/50 rounded-2xl border border-rose-100 p-6 flex flex-col items-center justify-center min-h-[220px]">
            <div className="relative w-44 h-44 bg-white rounded-full border-8 border-rose-400 flex items-center justify-center shadow-lg">
              {/* Outer rim minute ticks */}
              <div className="absolute inset-2 border-2 border-rose-100 rounded-full" />
              
              {/* Clock Numbers */}
              {[12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((num, idx) => {
                const angle = (idx * 30) * (Math.PI / 180);
                const x = 58 * Math.sin(angle);
                const y = -58 * Math.cos(angle);
                return (
                  <span
                    key={num}
                    className="absolute text-sm font-black text-rose-900 font-sans"
                    style={{ transform: `translate(${x}px, ${y}px)` }}
                  >
                    {num}
                  </span>
                );
              })}

              {/* Center Pin */}
              <div className="absolute w-4 h-4 bg-rose-700 rounded-full z-20 shadow-sm" />

              {/* Minute Hand (pointing to 12) */}
              <div
                className="absolute w-1.5 h-16 bg-gray-700 origin-bottom bottom-[84px] rounded-full z-10"
                style={{ transform: `rotate(${minuteAngle}deg)` }}
              />

              {/* Hour Hand */}
              <motion.div
                animate={{ rotate: hourAngle }}
                transition={{ type: "spring", stiffness: 100 }}
                className="absolute w-2 h-11 bg-rose-600 origin-bottom bottom-[84px] rounded-full z-15"
                style={{ transform: `rotate(${hourAngle}deg)` }}
              />
            </div>
            
            <p className="text-xs text-rose-800/70 font-sans font-bold mt-4 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              <span>Tip: The short red hand is pointing to {clockHour}!</span>
            </p>
          </div>

          {/* Feedback bar */}
          <div className="text-center py-2 px-4 rounded-xl bg-rose-50 border border-rose-100 text-rose-900 font-bold font-sans">
            {feedback}
          </div>

          {/* Clock options */}
          <div className="grid grid-cols-4 gap-3">
            {timeOptions.map((hour) => {
              const isSelected = selectedTime === hour;
              const isThisCorrect = hour === clockHour;

              let btnStyle = "bg-rose-50 hover:bg-rose-100 border-rose-200 text-rose-950";
              if (isTimeCorrect !== null) {
                if (isThisCorrect) {
                  btnStyle = "bg-green-500 text-white border-green-600 shadow-md";
                } else if (isSelected) {
                  btnStyle = "bg-red-500 text-white border-red-600 shadow-md";
                } else {
                  btnStyle = "bg-gray-100 text-gray-400 border-gray-200 pointer-events-none";
                }
              }

              return (
                <button
                  key={hour}
                  disabled={isTimeCorrect !== null}
                  onClick={() => handleTimeSelect(hour)}
                  className={`py-4 rounded-2xl font-black text-xl border-b-4 transition-all cursor-pointer font-sans ${btnStyle}`}
                  id={`btn-time-opt-${hour}`}
                >
                  {hour}:00
                </button>
              );
            })}
          </div>

          {/* Next trigger */}
          {isTimeCorrect !== null && (
            <div className="flex justify-center">
              <button
                onClick={initClockQuestion}
                className="flex items-center gap-2 bg-emerald-500 text-white hover:bg-emerald-600 font-bold px-8 py-3.5 rounded-full shadow-md shadow-emerald-500/20 transition-all font-sans cursor-pointer"
                id="btn-time-next"
              >
                <RefreshCw className="w-5 h-5" />
                <span>Next Clock!</span>
              </button>
            </div>
          )}
        </div>
      ) : (
        // Measurement Comparison Mode
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            {/* Item A */}
            <motion.button
              whileHover={{ scale: isCompareCorrect === null ? 1.02 : 1 }}
              whileTap={{ scale: isCompareCorrect === null ? 0.98 : 1 }}
              onClick={() => handleCompareSelect("A")}
              disabled={isCompareCorrect !== null}
              className={`p-6 rounded-2xl border-2 cursor-pointer flex flex-col items-center justify-center text-center transition-all ${
                selectedCompare === null
                  ? "bg-amber-50 hover:bg-amber-100 border-amber-200"
                  : selectedCompare === "A"
                    ? compareQuest.correctAnswer === "A"
                      ? "bg-green-500 border-green-600 text-white shadow"
                      : "bg-red-500 border-red-600 text-white shadow"
                    : compareQuest.correctAnswer === "A"
                      ? "bg-green-100 border-green-300 text-green-950"
                      : "bg-gray-50 border-gray-100 text-gray-300"
              }`}
              id="btn-compare-A"
            >
              <div className="text-7xl mb-2">{compareQuest.itemA.emoji}</div>
              <h4 className="text-lg font-bold font-sans">{compareQuest.itemA.name}</h4>
            </motion.button>

            {/* Item B */}
            <motion.button
              whileHover={{ scale: isCompareCorrect === null ? 1.02 : 1 }}
              whileTap={{ scale: isCompareCorrect === null ? 0.98 : 1 }}
              onClick={() => handleCompareSelect("B")}
              disabled={isCompareCorrect !== null}
              className={`p-6 rounded-2xl border-2 cursor-pointer flex flex-col items-center justify-center text-center transition-all ${
                selectedCompare === null
                  ? "bg-sky-50 hover:bg-sky-100 border-sky-200"
                  : selectedCompare === "B"
                    ? compareQuest.correctAnswer === "B"
                      ? "bg-green-500 border-green-600 text-white shadow"
                      : "bg-red-500 border-red-600 text-white shadow"
                    : compareQuest.correctAnswer === "B"
                      ? "bg-green-100 border-green-300 text-green-950"
                      : "bg-gray-50 border-gray-100 text-gray-300"
              }`}
              id="btn-compare-B"
            >
              <div className="text-7xl mb-2">{compareQuest.itemB.emoji}</div>
              <h4 className="text-lg font-bold font-sans">{compareQuest.itemB.name}</h4>
            </motion.button>
          </div>

          {/* Feedback bar */}
          <div className="text-center py-2 px-4 rounded-xl bg-rose-50 border border-rose-100 text-rose-900 font-bold font-sans">
            {feedback}
          </div>

          {/* Next trigger */}
          {isCompareCorrect !== null && (
            <div className="flex justify-center">
              <button
                onClick={initCompareQuestion}
                className="flex items-center gap-2 bg-emerald-500 text-white hover:bg-emerald-600 font-bold px-8 py-3.5 rounded-full shadow-md shadow-emerald-500/20 transition-all font-sans cursor-pointer"
                id="btn-compare-next"
              >
                <RefreshCw className="w-5 h-5" />
                <span>Next Comparison!</span>
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
