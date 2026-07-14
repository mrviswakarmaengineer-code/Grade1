import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  BookOpen, 
  Clock, 
  HelpCircle, 
  Sparkles, 
  Check, 
  X, 
  ArrowRight, 
  ArrowLeft, 
  Volume2, 
  Award, 
  Coins, 
  Layers, 
  Grid 
} from "lucide-react";

interface InteractiveLessonsProps {
  onScoreUpdate: (score: number) => void;
  initialLesson?: "spellings" | "clock";
  hideSelector?: boolean;
}

// Number Spelling Database
const NUMBER_SPELLINGS: { [key: number]: string } = {
  1: "One", 2: "Two", 3: "Three", 4: "Four", 5: "Five", 
  6: "Six", 7: "Seven", 8: "Eight", 9: "Nine", 10: "Ten",
  11: "Eleven", 12: "Twelve", 13: "Thirteen", 14: "Fourteen", 15: "Fifteen",
  16: "Sixteen", 17: "Seventeen", 18: "Eighteen", 19: "Nineteen", 20: "Twenty",
  21: "Twenty-One", 22: "Twenty-Two", 23: "Twenty-Three", 24: "Twenty-Four", 25: "Twenty-Five",
  26: "Twenty-Six", 27: "Twenty-Seven", 28: "Twenty-Eight", 29: "Twenty-Nine", 30: "Thirty",
  31: "Thirty-One", 32: "Thirty-Two", 33: "Thirty-Three", 34: "Thirty-Four", 35: "Thirty-Five",
  36: "Thirty-Six", 37: "Thirty-Seven", 38: "Thirty-Eight", 39: "Thirty-Nine", 40: "Forty",
  41: "Forty-One", 42: "Forty-Two", 43: "Forty-Three", 44: "Forty-Four", 45: "Forty-Five",
  46: "Forty-Six", 47: "Forty-Seven", 48: "Forty-Eight", 49: "Forty-Nine", 50: "Fifty"
};

// Spelling common pitfalls for children to practice
const SPELLING_QUIZ_ITEMS = [
  { num: 14, correct: "Fourteen", wrong: ["Forteen", "Fourtin", "Fourtene"] },
  { num: 40, correct: "Forty", wrong: ["Fourty", "Fortey", "Fourtey"] },
  { num: 12, correct: "Twelve", wrong: ["Twelv", "Twelph", "Twelove"] },
  { num: 15, correct: "Fifteen", wrong: ["Fiveteen", "Fiftin", "Fivetene"] },
  { num: 20, correct: "Twenty", wrong: ["Twente", "Twinty", "Twentee"] },
  { num: 30, correct: "Thirty", wrong: ["Thirtey", "Thirtie", "Thirtee"] },
  { num: 8, correct: "Eight", wrong: ["Eigt", "Aight", "Eigth"] },
  { num: 9, correct: "Nine", wrong: ["Nien", "Nyn", "Ninee"] }
];

// Clock measures daily schedule data
const CLOCK_ROUTINES = [
  { hour: 6, routine: "Waking Up", desc: "Aarav wakes up, brushes his teeth, and drinks warm milk! 🥛" },
  { hour: 8, routine: "Going to School", desc: "Meera puts on her uniform and boards the school bus! 🚌" },
  { hour: 10, routine: "Math Class", desc: "Sidharth teaches Tens and Ones sticks using the black board! 📐" },
  { hour: 1, routine: "Yummy Lunchbox", desc: "Time to eat tasty chapati and potato subji with friends! 🍱" },
  { hour: 3, routine: "Home Time", desc: "Ring-ring! School ends! Let's read a fun comic story! 📖" },
  { hour: 5, routine: "Cricket Playtime", desc: "Aarav and Kabir hit a boundary in the colony park! 🏏" },
  { hour: 6, routine: "Study & Homework", desc: "Time to practice writing number spellings from 1 to 50! ✏️" },
  { hour: 8, routine: "Family Dinner", desc: "Sitting together with Mum and Dad to eat delicious dal and rice! 🍛" },
  { hour: 9, routine: "Cozy Bedtime", desc: "Sidharth says: 'Off to sleep, my clever little mathematician!' 😴" }
];

export default function InteractiveLessons({ onScoreUpdate, initialLesson = "spellings", hideSelector = false }: InteractiveLessonsProps) {
  const [activeLesson, setActiveLesson] = useState<"spellings" | "clock">(initialLesson);

  React.useEffect(() => {
    setActiveLesson(initialLesson);
  }, [initialLesson]);

  // Spellings Lesson state
  const [selectedNum, setSelectedNum] = useState<number>(1);
  const [spellingQuizIndex, setSpellingQuizIndex] = useState(0);
  const [selectedSpellingAnswer, setSelectedSpellingAnswer] = useState<string | null>(null);
  const [isSpellingCorrect, setIsSpellingCorrect] = useState<boolean | null>(null);
  const [spellingQuizOptions, setSpellingQuizOptions] = useState<string[]>([]);

  // Clock Lesson state
  const [lessonHour, setLessonHour] = useState<number>(8); // Slider hour (1 to 12)
  const [lessonMinute, setLessonMinute] = useState<number>(0); // Slider minute (0 to 55)
  const [quizHour, setQuizHour] = useState<number>(4);
  const [quizMinute, setQuizMinute] = useState<number>(0);
  const [quizOptions, setQuizOptions] = useState<string[]>([]);
  const [quizTimeSelected, setQuizTimeSelected] = useState<string | null>(null);
  const [isClockQuizCorrect, setIsClockQuizCorrect] = useState<boolean | null>(null);

  // Helper to format time as dynamic options
  const formatTimeOption = (hr: number, min: number) => {
    const minStr = min.toString().padStart(2, "0");
    if (min === 0) return `${hr}:00 (${hr} o'clock)`;
    if (min === 15) return `${hr}:15 (Quarter past ${hr})`;
    if (min === 30) return `${hr}:30 (Half past ${hr})`;
    if (min === 45) return `${hr}:45 (Quarter to ${hr === 12 ? 1 : hr + 1})`;
    return `${hr}:${minStr}`;
  };

  const getFriendlyTimeText = (hr: number, min: number) => {
    if (min === 0) return `${hr} o'clock`;
    if (min === 15) return `Quarter past ${hr}`;
    if (min === 30) return `Half past ${hr}`;
    if (min === 45) return `Quarter to ${hr === 12 ? 1 : hr + 1}`;
    return `${min} minutes past ${hr}`;
  };

  // Initialize Spelling Quiz Question
  const initSpellingQuestion = (index: number) => {
    const question = SPELLING_QUIZ_ITEMS[index];
    const opts = [question.correct, ...question.wrong];
    setSpellingQuizOptions(opts.sort(() => Math.random() - 0.5));
    setSelectedSpellingAnswer(null);
    setIsSpellingCorrect(null);
  };

  React.useEffect(() => {
    initSpellingQuestion(spellingQuizIndex);
  }, [spellingQuizIndex]);

  // Initial Clock Quiz generation
  React.useEffect(() => {
    generateClockQuiz(4, 0);
  }, []);

  // Handle spelling select
  const handleSpellingSubmit = (answer: string) => {
    if (isSpellingCorrect !== null) return;
    setSelectedSpellingAnswer(answer);
    const item = SPELLING_QUIZ_ITEMS[spellingQuizIndex];
    if (answer === item.correct) {
      setIsSpellingCorrect(true);
      onScoreUpdate(10);
    } else {
      setIsSpellingCorrect(false);
    }
  };

  // Next spelling quiz item
  const handleNextSpelling = () => {
    const nextIndex = (spellingQuizIndex + 1) % SPELLING_QUIZ_ITEMS.length;
    setSpellingQuizIndex(nextIndex);
  };

  // Clock Slider interactive details finder
  const currentRoutine = CLOCK_ROUTINES.find(r => r.hour === lessonHour) || {
    routine: "Math Learning Time",
    desc: "Sidharth is practicing counting and writing with you! 🦉"
  };

  // Check clock quiz
  const handleClockQuizSubmit = (ans: string) => {
    if (isClockQuizCorrect !== null) return;
    setQuizTimeSelected(ans);
    const correctLabel = formatTimeOption(quizHour, quizMinute);
    if (ans === correctLabel) {
      setIsClockQuizCorrect(true);
      onScoreUpdate(10);
    } else {
      setIsClockQuizCorrect(false);
    }
  };

  const generateClockQuiz = (targetHour?: number, targetMinute?: number) => {
    const nextHour = targetHour !== undefined ? targetHour : Math.floor(Math.random() * 12) + 1;
    const minutesPool = [0, 15, 30, 45];
    const nextMinute = targetMinute !== undefined ? targetMinute : minutesPool[Math.floor(Math.random() * minutesPool.length)];
    setQuizHour(nextHour);
    setQuizMinute(nextMinute);
    setQuizTimeSelected(null);
    setIsClockQuizCorrect(null);

    const correctLabel = formatTimeOption(nextHour, nextMinute);
    const options = [correctLabel];
    while (options.length < 3) {
      const h = Math.floor(Math.random() * 12) + 1;
      const m = minutesPool[Math.floor(Math.random() * minutesPool.length)];
      const opt = formatTimeOption(h, m);
      if (!options.includes(opt)) {
        options.push(opt);
      }
    }
    setQuizOptions(options.sort(() => Math.random() - 0.5));
  };

  return (
    <div className="bg-white rounded-3xl border-4 border-slate-200 p-6 shadow-xl space-y-6" id="interactive-lessons-container">
      {/* Lesson Navigation Selector */}
      {!hideSelector && (
        <div className="flex flex-col sm:flex-row gap-2 bg-slate-100 p-1.5 sm:p-1 rounded-2xl">
          <button
            onClick={() => setActiveLesson("spellings")}
            className={`flex-1 py-2.5 sm:py-3 px-3 sm:px-4 rounded-xl font-black text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer text-center ${
              activeLesson === "spellings"
                ? "bg-amber-400 text-amber-950 shadow-sm"
                : "text-slate-600 hover:bg-slate-200/50"
            }`}
            id="btn-lesson-spellings"
          >
            <span>✏️</span>
            <span>Number Spellings (1-50)</span>
          </button>
          <button
            onClick={() => setActiveLesson("clock")}
            className={`flex-1 py-2.5 sm:py-3 px-3 sm:px-4 rounded-xl font-black text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer text-center ${
              activeLesson === "clock"
                ? "bg-rose-400 text-rose-950 shadow-sm"
                : "text-slate-600 hover:bg-slate-200/50"
            }`}
            id="btn-lesson-clock"
          >
            <span>⏰</span>
            <span>Clock Reading (O'clock)</span>
          </button>
        </div>
      )}

      {activeLesson === "spellings" ? (
        // Number names and spellings layout
        <div className="space-y-6">
          {/* Section 1: Dynamic Number Board */}
          <div className="bg-gradient-to-br from-amber-50 to-yellow-50 rounded-2xl border-2 border-amber-200 p-5">
            <div className="flex items-center gap-2 text-amber-900 font-extrabold text-sm uppercase tracking-wider font-mono mb-3">
              <BookOpen className="w-4 h-4" />
              <span>Topic: Number Names (ICSE Grade 1)</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
              {/* Slider / Picker Panel */}
              <div className="md:col-span-5 text-center bg-white p-4 rounded-xl border border-amber-200 shadow-xs space-y-3">
                <span className="text-xs text-gray-400 font-bold font-sans">Tap digits to choose a number:</span>
                <div className="flex justify-center items-center gap-4">
                  <button 
                    disabled={selectedNum <= 1}
                    onClick={() => setSelectedNum(prev => prev - 1)}
                    className="w-10 h-10 rounded-full border bg-amber-50 text-amber-900 hover:bg-amber-100 font-bold disabled:opacity-40 cursor-pointer"
                  >
                    -
                  </button>
                  <span className="text-4xl font-black text-amber-950 font-sans min-w-[60px]">{selectedNum}</span>
                  <button 
                    disabled={selectedNum >= 50}
                    onClick={() => setSelectedNum(prev => prev + 1)}
                    className="w-10 h-10 rounded-full border bg-amber-50 text-amber-900 hover:bg-amber-100 font-bold disabled:opacity-40 cursor-pointer"
                  >
                    +
                  </button>
                </div>
                <input
                  type="range"
                  min="1"
                  max="50"
                  value={selectedNum}
                  onChange={(e) => setSelectedNum(parseInt(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
              </div>

              {/* Dynamic Presentation */}
              <div className="md:col-span-7 bg-white p-4 rounded-xl border border-amber-200 shadow-xs text-center md:text-left space-y-2 relative overflow-hidden min-h-[140px] flex flex-col justify-center">
                <div className="absolute right-2 bottom-2 text-5xl opacity-10">✏️</div>
                <p className="text-xs text-gray-400 font-bold uppercase tracking-wider font-mono">We write it as:</p>
                <motion.h3 
                  key={selectedNum}
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="text-3xl font-black text-amber-950 font-sans tracking-tight"
                >
                  {NUMBER_SPELLINGS[selectedNum]}
                </motion.h3>
                {/* Ten/Ones Visual Split representation */}
                <div className="flex items-center justify-center md:justify-start gap-1.5 pt-1.5 text-xs text-amber-900/80 font-bold">
                  <span className="bg-amber-100 px-2 py-0.5 rounded border border-amber-200">{Math.floor(selectedNum / 10)} Tens</span>
                  <span>+</span>
                  <span className="bg-orange-100 px-2 py-0.5 rounded border border-orange-200">{selectedNum % 10} Ones</span>
                </div>
              </div>
            </div>
          </div>

          {/* Quick interactive lookup board to satisfy "Need more examples" */}
          <div>
            <h4 className="text-xs font-black text-gray-400 uppercase tracking-wider mb-2 font-mono">Tap any number to view spelling:</h4>
            <div className="grid grid-cols-10 gap-1.5 bg-gray-50 p-3 rounded-2xl border border-gray-200">
              {Array.from({ length: 50 }).map((_, i) => {
                const num = i + 1;
                const isPicked = selectedNum === num;
                return (
                  <button
                    key={num}
                    onClick={() => setSelectedNum(num)}
                    className={`py-1.5 px-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      isPicked 
                        ? "bg-amber-500 text-white shadow-xs" 
                        : "bg-white hover:bg-amber-50 text-slate-800 border border-slate-200"
                    }`}
                  >
                    {num}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Spelling Trainer Game Panel */}
          <div className="bg-slate-50 rounded-2xl border border-slate-200 p-5 space-y-4">
            <div className="flex items-center gap-1.5 text-slate-800 font-extrabold text-sm">
              <Award className="w-4 h-4 text-amber-500" />
              <span>Play Spelling Match Quiz!</span>
            </div>

            <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-4">
              <div className="text-center">
                <span className="text-xs text-gray-400 font-bold font-sans">Find the correct spelling for:</span>
                <h3 className="text-4xl font-black text-slate-900 font-sans my-1">{SPELLING_QUIZ_ITEMS[spellingQuizIndex].num}</h3>
              </div>

              {/* Feedback messages */}
              {isSpellingCorrect !== null && (
                <div className={`p-2.5 rounded-xl text-xs font-bold text-center ${
                  isSpellingCorrect ? "bg-green-50 text-green-800" : "bg-red-50 text-red-800"
                }`}>
                  {isSpellingCorrect 
                    ? "Hoo-hoo! Brilliant! That is the perfect spelling! 🎉 +10 Points" 
                    : `Oops! Remember, ${SPELLING_QUIZ_ITEMS[spellingQuizIndex].num} is spelled '${SPELLING_QUIZ_ITEMS[spellingQuizIndex].correct}'.`}
                </div>
              )}

              {/* Options */}
              <div className="grid grid-cols-2 gap-2.5">
                {spellingQuizOptions.map((opt) => {
                  const isThisSelected = selectedSpellingAnswer === opt;
                  const isCorrectAnswer = opt === SPELLING_QUIZ_ITEMS[spellingQuizIndex].correct;

                  let btnStyle = "bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-300";
                  if (selectedSpellingAnswer !== null) {
                    if (isCorrectAnswer) {
                      btnStyle = "bg-green-500 text-white border-green-600";
                    } else if (isThisSelected) {
                      btnStyle = "bg-red-500 text-white border-red-600";
                    } else {
                      btnStyle = "bg-gray-100 text-gray-400 border-gray-200 pointer-events-none";
                    }
                  }

                  return (
                    <button
                      key={opt}
                      onClick={() => handleSpellingSubmit(opt)}
                      disabled={selectedSpellingAnswer !== null}
                      className={`py-2.5 rounded-xl font-bold text-sm border-b-4 transition-all cursor-pointer font-sans ${btnStyle}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {selectedSpellingAnswer !== null && (
                <div className="flex justify-center pt-2">
                  <button
                    onClick={handleNextSpelling}
                    className="bg-slate-800 hover:bg-slate-900 text-white font-bold py-2 px-5 rounded-lg text-xs flex items-center gap-1 cursor-pointer"
                  >
                    <span>Next Word</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        // Clock Reading lesson layout
        <div className="space-y-6">
          {/* Section 1: Dial teaching slider */}
          <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-2xl border-2 border-rose-200 p-5 space-y-4">
            <div className="flex items-center gap-2 text-rose-900 font-extrabold text-sm uppercase tracking-wider font-mono">
              <Clock className="w-4 h-4" />
              <span>Interactive Dial: Teach Me the Hands</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              {/* Teaching clock */}
              <div className="md:col-span-5 flex flex-col items-center">
                <div className="relative w-40 h-40 bg-white rounded-full border-4 border-rose-400 flex items-center justify-center shadow-md">
                  {/* Clock numbers */}
                  {[12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((num, idx) => {
                    const angle = (idx * 30) * (Math.PI / 180);
                    const x = 52 * Math.sin(angle);
                    const y = -52 * Math.cos(angle);
                    return (
                      <span
                        key={num}
                        className="absolute text-[10px] font-black text-rose-950 font-sans"
                        style={{ transform: `translate(${x}px, ${y}px)` }}
                      >
                        {num}
                      </span>
                    );
                  })}
                  {/* Center pin */}
                  <div className="absolute w-3.5 h-3.5 bg-rose-700 rounded-full z-20 shadow-xs" />
                  {/* Big minute hand pointing dynamically */}
                  <div 
                    className="absolute w-1 h-14 bg-slate-700 origin-bottom bottom-[80px] rounded-full z-10 transition-transform duration-300"
                    style={{ transform: `rotate(${lessonMinute * 6}deg)` }}
                  />
                  {/* Small hour hand rotating */}
                  <div
                    className="absolute w-1.5 h-9 bg-rose-600 origin-bottom bottom-[80px] rounded-full z-15 transition-transform duration-300"
                    style={{ transform: `rotate(${(lessonHour * 30) + (lessonMinute * 0.5)}deg)` }}
                  />
                </div>
              </div>

              {/* Sliders and Descriptions */}
              <div className="md:col-span-7 bg-white p-4 rounded-xl border border-rose-200 shadow-xs space-y-4">
                <div className="space-y-3">
                  {/* Hour Slider */}
                  <div className="space-y-1">
                    <div className="flex justify-between items-center">
                      <label className="text-xs text-rose-800 font-bold uppercase tracking-wider font-mono">
                        🔴 Short Hour Hand:
                      </label>
                      <span className="text-sm font-black text-rose-950 font-sans">{lessonHour} o'clock</span>
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="12"
                      value={lessonHour}
                      onChange={(e) => setLessonHour(parseInt(e.target.value))}
                      className="w-full accent-rose-500 cursor-pointer"
                    />
                  </div>

                  {/* Minute Slider */}
                  <div className="space-y-1">
                    <div className="flex justify-between items-center">
                      <label className="text-xs text-slate-800 font-bold uppercase tracking-wider font-mono">
                        ⚫ Long Minute Hand:
                      </label>
                      <span className="text-sm font-black text-slate-900 font-sans">{lessonMinute} min</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="55"
                      step="5"
                      value={lessonMinute}
                      onChange={(e) => setLessonMinute(parseInt(e.target.value))}
                      className="w-full accent-slate-600 cursor-pointer"
                    />
                  </div>
                </div>

                {/* Combined display text */}
                <div className="bg-rose-50 border border-rose-100 p-2.5 rounded-lg text-center font-bold text-xs text-rose-950">
                  🕒 Time: {lessonHour}:{lessonMinute.toString().padStart(2, "0")} ({getFriendlyTimeText(lessonHour, lessonMinute)})
                </div>

                {/* Lesson context card (Indian school routine context) */}
                <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 space-y-1">
                  <span className="text-[10px] bg-rose-200 text-rose-800 font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                    {currentRoutine.routine}
                  </span>
                  <p className="text-xs text-rose-950 leading-relaxed font-semibold">
                    {currentRoutine.desc}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: Quick Hour Reading Challenge */}
          <div className="bg-slate-50 rounded-2xl border border-slate-200 p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-slate-800 font-extrabold text-sm">
                <Sparkles className="w-4 h-4 text-rose-500" />
                <span>Play Clock Quiz Challenge!</span>
              </div>
              {isClockQuizCorrect !== null && (
                <button
                  onClick={() => generateClockQuiz()}
                  className="text-xs text-rose-600 font-bold flex items-center gap-0.5 hover:underline"
                >
                  Next Clock
                </button>
              )}
            </div>

            <div className="bg-white p-4 rounded-xl border border-slate-200 grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
              {/* Question Clock Canvas */}
              <div className="flex flex-col items-center justify-center p-3 bg-slate-50 rounded-xl border">
                <div className="relative w-32 h-32 bg-white rounded-full border-4 border-slate-400 flex items-center justify-center">
                  {[12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((num, idx) => {
                    const angle = (idx * 30) * (Math.PI / 180);
                    const x = 40 * Math.sin(angle);
                    const y = -40 * Math.cos(angle);
                    return (
                      <span
                        key={num}
                        className="absolute text-[9px] font-black text-gray-700 font-sans"
                        style={{ transform: `translate(${x}px, ${y}px)` }}
                      >
                        {num}
                      </span>
                    );
                  })}
                  <div className="absolute w-2 h-2 bg-slate-800 rounded-full z-20" />
                  {/* Big minute hand pointing to dynamic quiz minute */}
                  <div 
                    className="absolute w-0.5 h-11 bg-slate-500 origin-bottom bottom-[64px] rounded-full z-10"
                    style={{ transform: `rotate(${quizMinute * 6}deg)` }}
                  />
                  {/* Small hour hand pointing to quiz hour */}
                  <div
                    className="absolute w-1 h-8 bg-rose-500 origin-bottom bottom-[64px] rounded-full z-15"
                    style={{ transform: `rotate(${(quizHour * 30) + (quizMinute * 0.5)}deg)` }}
                  />
                </div>
                <span className="text-[10px] text-gray-400 font-bold mt-2 font-mono">What time is showing?</span>
              </div>

              {/* Multiple Choice Answers */}
              <div className="space-y-2">
                {isClockQuizCorrect !== null && (
                  <div className={`p-2.5 rounded-xl text-xs font-bold text-center mb-1 ${
                    isClockQuizCorrect ? "bg-green-50 text-green-800" : "bg-red-50 text-red-800"
                  }`}>
                    {isClockQuizCorrect 
                      ? "Splendid! Correct time! 🎉 +10 Points" 
                      : `Oops! The correct time is ${formatTimeOption(quizHour, quizMinute)}.`}
                  </div>
                )}

                <div className="grid grid-cols-1 gap-2">
                  {quizOptions.map((label, idx) => {
                    const isPicked = quizTimeSelected === label;
                    const isCorrectOption = label === formatTimeOption(quizHour, quizMinute);

                    let optionStyle = "bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-800";
                    if (quizTimeSelected !== null) {
                      if (isCorrectOption) {
                        optionStyle = "bg-green-500 text-white border-green-600";
                      } else if (isPicked) {
                        optionStyle = "bg-red-500 text-white border-red-600";
                      } else {
                        optionStyle = "bg-gray-100 text-gray-400 border-gray-200 pointer-events-none";
                      }
                    }

                    return (
                      <button
                        key={idx}
                        disabled={quizTimeSelected !== null}
                        onClick={() => handleClockQuizSubmit(label)}
                        className={`py-2 px-3 text-left rounded-xl border font-bold text-xs font-sans transition-all cursor-pointer ${optionStyle}`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
