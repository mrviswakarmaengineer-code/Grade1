import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Star, RefreshCw, Sparkles, Clock, Compass, ArrowRight } from "lucide-react";

interface MeasurementTimeGameProps {
  onScoreUpdate: (score: number) => void;
  initialMode?: "time" | "measurement";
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

export default function MeasurementTimeGame({ onScoreUpdate, initialMode = "time" }: MeasurementTimeGameProps) {
  const [gameMode, setGameMode] = useState<"time" | "measurement">(initialMode);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);

  // Sync gameMode with initialMode prop when it changes
  useEffect(() => {
    setGameMode(initialMode);
  }, [initialMode]);

  // Time Mode State
  const [timeLevel, setTimeLevel] = useState<"hours" | "minutes" | "both">("hours");
  const [clockHour, setClockHour] = useState(3);
  const [clockMinute, setClockMinute] = useState(0);
  const [timeOptions, setTimeOptions] = useState<string[]>([]);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [isTimeCorrect, setIsTimeCorrect] = useState<boolean | null>(null);

  // Measurement Mode State
  const [compareQuest, setCompareQuest] = useState<CompareQuestion>(COMPARISON_POOL[0]);
  const [selectedCompare, setSelectedCompare] = useState<"A" | "B" | null>(null);
  const [isCompareCorrect, setIsCompareCorrect] = useState<boolean | null>(null);

  const [feedback, setFeedback] = useState("Welcome to clock learning! Let's start with hours first!");
  const [showSparkles, setShowSparkles] = useState(false);

  // Helpers
  const formatTimeLabel = (hr: number, min: number) => {
    const minStr = min.toString().padStart(2, "0");
    return `${hr}:${minStr}`;
  };

  const getFriendlyText = (hr: number, min: number) => {
    if (min === 0) return `${hr} o'clock`;
    if (min === 15) return `Quarter past ${hr}`;
    if (min === 30) return `Half past ${hr}`;
    if (min === 45) return `Quarter to ${hr === 12 ? 1 : hr + 1}`;
    return `${min} minutes past ${hr}`;
  };

  // Initialize Clock
  const initClockQuestion = (level = timeLevel) => {
    setSelectedTime(null);
    setIsTimeCorrect(null);

    const randomHour = Math.floor(Math.random() * 12) + 1; // 1 to 12
    let randomMinute = 0;
    const minutesPool = [0, 15, 30, 45];

    if (level === "hours") {
      randomMinute = 0;
    } else {
      randomMinute = minutesPool[Math.floor(Math.random() * minutesPool.length)];
    }

    setClockHour(randomHour);
    setClockMinute(randomMinute);

    if (level === "hours") {
      // Options are only hour choices ending in :00
      const correctLabel = `${randomHour}:00`;
      const options = [correctLabel];
      while (options.length < 4) {
        const h = Math.floor(Math.random() * 12) + 1;
        const label = `${h}:00`;
        if (!options.includes(label)) {
          options.push(label);
        }
      }
      setTimeOptions(options.sort(() => Math.random() - 0.5));
      setFeedback("🕒 Step 1: Learn Hours! Look at the short red hour hand. What hour does it point to?");
    } else if (level === "minutes") {
      // Options are minutes only: :00, :15, :30, :45
      const options = [":00", ":15", ":30", ":45"];
      setTimeOptions(options); // Always show all four choices for minutes
      
      let positionGuide = "";
      if (randomMinute === 0) positionGuide = "pointing straight up at 12";
      if (randomMinute === 15) positionGuide = "pointing right at 3";
      if (randomMinute === 30) positionGuide = "pointing down at 6";
      if (randomMinute === 45) positionGuide = "pointing left at 9";

      setFeedback(`⏱️ Step 2: Learn Minutes! The long black minute hand is ${positionGuide}. How many minutes is that?`);
    } else {
      // Level 3: Both Together
      const correctLabel = formatTimeLabel(randomHour, randomMinute);
      const options = [correctLabel];
      while (options.length < 4) {
        const h = Math.floor(Math.random() * 12) + 1;
        const m = minutesPool[Math.floor(Math.random() * minutesPool.length)];
        const label = formatTimeLabel(h, m);
        if (!options.includes(label)) {
          options.push(label);
        }
      }
      setTimeOptions(options.sort(() => Math.random() - 0.5));
      setFeedback("⏰ Step 3: Both Together! Read the short red hand for hours, then the long black hand for minutes!");
    }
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
      initClockQuestion(timeLevel);
    } else {
      initCompareQuestion();
    }
  }, [gameMode, timeLevel]);

  const handleTimeSelect = (timeStr: string) => {
    if (isTimeCorrect !== null) return;
    setSelectedTime(timeStr);

    let isCorrect = false;
    if (timeLevel === "hours") {
      isCorrect = timeStr === `${clockHour}:00`;
    } else if (timeLevel === "minutes") {
      isCorrect = timeStr === `:${clockMinute.toString().padStart(2, "0")}`;
    } else {
      isCorrect = timeStr === formatTimeLabel(clockHour, clockMinute);
    }

    if (isCorrect) {
      setIsTimeCorrect(true);
      setScore(prev => prev + 10);
      onScoreUpdate(score + 10);
      setStreak(prev => prev + 1);

      if (timeLevel === "hours") {
        setFeedback(`Hoo-hoo! Perfect! The short red hour hand points at ${clockHour}, so it is ${clockHour} o'clock! 🕒`);
      } else if (timeLevel === "minutes") {
        let minDescription = "";
        if (clockMinute === 0) minDescription = "00 minutes (o'clock)";
        if (clockMinute === 15) minDescription = "15 minutes (Quarter past)";
        if (clockMinute === 30) minDescription = "30 minutes (Half past)";
        if (clockMinute === 45) minDescription = "45 minutes (Quarter to)";
        setFeedback(`Superb! The long black hand shows ${minDescription}! ⏱️`);
      } else {
        setFeedback(`Hoo-hoo! Outstanding! It is exactly ${getFriendlyText(clockHour, clockMinute)}! ⏰`);
      }
      setShowSparkles(true);
      setTimeout(() => setShowSparkles(false), 1500);
    } else {
      setIsTimeCorrect(false);
      setStreak(0);
      
      if (timeLevel === "hours") {
        setFeedback(`Oh! Look closely. The short red hour hand is pointing at ${clockHour}. So it is ${clockHour}:00!`);
      } else if (timeLevel === "minutes") {
        let guide = "";
        if (clockMinute === 0) guide = "pointing at 12, which is :00";
        if (clockMinute === 15) guide = "pointing at 3, which is :15";
        if (clockMinute === 30) guide = "pointing at 6, which is :30";
        if (clockMinute === 45) guide = "pointing at 9, which is :45";
        setFeedback(`Not quite! The long black minute hand is ${guide}!`);
      } else {
        setFeedback(`Oh! Look closely. The red hour hand is past ${clockHour}, and the black minute hand shows ${clockMinute} min. It is ${formatTimeLabel(clockHour, clockMinute)}!`);
      }
    }
  };

  const handleCompareSelect = (choice: "A" | "B") => {
    if (isCompareCorrect !== null) return;
    setSelectedCompare(choice);

    if (choice === compareQuest.correctAnswer) {
      setIsCompareCorrect(true);
      setScore(prev => prev + 10);
      onScoreUpdate(score + 10);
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
  const hourAngle = (clockHour * 30) + (clockMinute * 0.5); // 360 / 12 = 30 deg per hour, plus slightly offset by minutes
  const minuteAngle = clockMinute * 6; // 360 / 60 = 6 deg per minute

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

      {/* Header with only Score and Streak */}
      <div className="flex items-center justify-end gap-3 border-b border-rose-100 pb-3 mb-4">
        <div className="bg-rose-100 px-4 py-1.5 rounded-full font-bold text-rose-900 text-sm flex items-center gap-1 font-sans">
          <Star className="w-4 h-4 fill-rose-500 text-rose-500" />
          <span>Score: {score}</span>
        </div>
        {streak > 0 && (
          <div className="bg-red-100 px-3 py-1 rounded-full font-bold text-red-700 text-xs animate-bounce font-sans">
            🔥 Streak: {streak}
          </div>
        )}
      </div>

      {/* Game Content */}
      {gameMode === "time" ? (
        <div className="space-y-6">
          {/* Level Selector with playful design */}
          <div className="bg-amber-50/50 p-2 sm:p-3 rounded-2xl border border-amber-100 flex flex-col sm:flex-row items-center justify-between gap-3">
            <span className="text-xs font-black text-amber-800 uppercase tracking-widest font-mono pl-1">🎓 Learning Progression:</span>
            <div className="grid grid-cols-3 gap-1.5 w-full sm:w-auto">
              <button
                onClick={() => setTimeLevel("hours")}
                className={`py-2 px-3 rounded-xl font-bold text-xs transition-all cursor-pointer text-center border-b-2 ${
                  timeLevel === "hours"
                    ? "bg-amber-500 text-white border-amber-700 shadow-xs font-black"
                    : "bg-white text-amber-800 border-amber-200 hover:bg-amber-100/30"
                }`}
                id="btn-level-hours"
              >
                🕒 1. Hours Only
              </button>
              <button
                onClick={() => setTimeLevel("minutes")}
                className={`py-2 px-3 rounded-xl font-bold text-xs transition-all cursor-pointer text-center border-b-2 ${
                  timeLevel === "minutes"
                    ? "bg-amber-500 text-white border-amber-700 shadow-xs font-black"
                    : "bg-white text-amber-800 border-amber-200 hover:bg-amber-100/30"
                }`}
                id="btn-level-minutes"
              >
                ⏱️ 2. Minutes Only
              </button>
              <button
                onClick={() => setTimeLevel("both")}
                className={`py-2 px-3 rounded-xl font-bold text-xs transition-all cursor-pointer text-center border-b-2 ${
                  timeLevel === "both"
                    ? "bg-amber-500 text-white border-amber-700 shadow-xs font-black"
                    : "bg-white text-amber-800 border-amber-200 hover:bg-amber-100/30"
                }`}
                id="btn-level-both"
              >
                ⏰ 3. Both Together
              </button>
            </div>
          </div>

          {/* Clock SVG Canvas */}
          <div className="bg-rose-50/50 rounded-3xl border border-rose-100 p-8 flex flex-col items-center justify-center min-h-[300px]">
            <div className="relative w-64 h-64 sm:w-72 sm:h-72 flex items-center justify-center">
              <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-xl select-none">
                {/* Clock shadow effect */}
                <circle cx="100" cy="100" r="92" fill="#ffe4e6" />
                
                {/* Clock outer rim */}
                <circle cx="100" cy="100" r="90" fill="#ffffff" stroke="#fb7185" strokeWidth="6" />
                
                {/* Clock inner ring */}
                <circle cx="100" cy="100" r="78" fill="none" stroke="#fecdd3" strokeWidth="2" strokeDasharray="3,3" />

                {/* Clock Hour Ticks */}
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => {
                  const angle = (i * 30) * (Math.PI / 180);
                  const isMain = i % 3 === 0;
                  const length = isMain ? 10 : 6;
                  const x1 = 100 + (78 - length) * Math.sin(angle);
                  const y1 = 100 - (78 - length) * Math.cos(angle);
                  const x2 = 100 + 78 * Math.sin(angle);
                  const y2 = 100 - 78 * Math.cos(angle);
                  return (
                    <line
                      key={i}
                      x1={x1}
                      y1={y1}
                      x2={x2}
                      y2={y2}
                      stroke={isMain ? "#e11d48" : "#fda4af"}
                      strokeWidth={isMain ? "3.5" : "2"}
                      strokeLinecap="round"
                    />
                  );
                })}

                {/* Clock Numbers */}
                {[12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((num, idx) => {
                  const angle = (idx * 30) * (Math.PI / 180);
                  const isMain = num % 3 === 0;
                  const radius = 62;
                  const x = 100 + radius * Math.sin(angle);
                  const y = 100 - radius * Math.cos(angle);
                  
                  return (
                    <text
                      key={num}
                      x={x}
                      y={y + 1} /* slight offset to align baseline */
                      textAnchor="middle"
                      dominantBaseline="central"
                      className={`font-sans font-black select-none ${
                        isMain ? "text-[21px] fill-rose-950" : "text-[16px] fill-rose-900"
                      }`}
                    >
                      {num}
                    </text>
                  );
                })}

                {/* Center Pin glow */}
                <circle cx="100" cy="100" r="10" fill="#f43f5e" opacity="0.15" />

                {/* Hands */}
                {/* Minute Hand (long, black/slate) wrapped in a natively rotated group to prevent alignment shift */}
                <g
                  transform={`rotate(${minuteAngle}, 100, 100)`}
                  className={`transition-opacity duration-300 ${timeLevel === "hours" ? "opacity-15" : "opacity-100"}`}
                  style={{ transition: "transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)" }}
                >
                  <line
                    x1="100"
                    y1="100"
                    x2="100"
                    y2="34"
                    stroke="#1e293b"
                    strokeWidth={timeLevel === "minutes" ? "6" : "4.5"}
                    strokeLinecap="round"
                  />
                </g>

                {/* Hour Hand (short, red) wrapped in a natively rotated group to prevent alignment shift */}
                <g
                  transform={`rotate(${hourAngle}, 100, 100)`}
                  className={`transition-opacity duration-300 ${timeLevel === "minutes" ? "opacity-20" : "opacity-100"}`}
                  style={{ transition: "transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)" }}
                >
                  <line
                    x1="100"
                    y1="100"
                    x2="100"
                    y2="52"
                    stroke="#e11d48"
                    strokeWidth={timeLevel === "hours" ? "8" : "5.5"}
                    strokeLinecap="round"
                  />
                </g>

                {/* Center Pin Cap */}
                <circle cx="100" cy="100" r="7" fill="#be123c" stroke="#ffffff" strokeWidth="2.5" />
                <circle cx="100" cy="100" r="2" fill="#ffffff" />
              </svg>
            </div>
            
            <p className="text-xs text-rose-800/70 font-sans font-semibold mt-4 flex items-center justify-center text-center gap-1.5 bg-rose-100/50 py-1.5 px-4 rounded-full max-w-sm">
              <Clock className="w-3.5 h-3.5 text-rose-600 animate-pulse shrink-0" />
              <span>
                {timeLevel === "hours" && "Focus on the short red hand! It points to the hour."}
                {timeLevel === "minutes" && "Focus on the long black hand! It points to the minutes."}
                {timeLevel === "both" && `Red hand is the hour (${clockHour}). Black hand is the minutes (${clockMinute} min)!`}
              </span>
            </p>
          </div>

          {/* Feedback bar */}
          <div className="text-center py-2 px-4 rounded-xl bg-rose-50 border border-rose-100 text-rose-900 font-bold font-sans animate-fade-in">
            {feedback}
          </div>

          {/* Clock options */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {timeOptions.map((timeStr) => {
              const isSelected = selectedTime === timeStr;
              let isThisCorrect = false;
              if (timeLevel === "hours") {
                isThisCorrect = timeStr === `${clockHour}:00`;
              } else if (timeLevel === "minutes") {
                isThisCorrect = timeStr === `:${clockMinute.toString().padStart(2, "0")}`;
              } else {
                isThisCorrect = timeStr === formatTimeLabel(clockHour, clockMinute);
              }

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
                  key={timeStr}
                  disabled={isTimeCorrect !== null}
                  onClick={() => handleTimeSelect(timeStr)}
                  className={`py-3.5 rounded-2xl font-black text-lg sm:text-xl border-b-4 transition-all cursor-pointer font-sans ${btnStyle}`}
                  id={`btn-time-opt-${timeStr.replace(":", "-")}`}
                >
                  {timeStr}
                </button>
              );
            })}
          </div>

          {/* Next trigger */}
          {isTimeCorrect !== null && (
            <div className="flex justify-center">
              <button
                onClick={() => initClockQuestion(timeLevel)}
                className="flex items-center gap-2 bg-emerald-500 text-white hover:bg-emerald-600 font-bold px-8 py-3.5 rounded-full shadow-md shadow-emerald-500/20 transition-all font-sans cursor-pointer"
                id="btn-time-next"
              >
                <RefreshCw className="w-5 h-5" />
                <span>Next Question!</span>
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
