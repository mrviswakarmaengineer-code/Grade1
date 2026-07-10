import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { CheckCircle2, AlertCircle, Sparkles, RefreshCw, Star, HelpCircle } from "lucide-react";

interface CountingGameProps {
  onScoreUpdate: (score: number) => void;
}

export default function CountingGame({ onScoreUpdate }: CountingGameProps) {
  const [gameMode, setGameMode] = useState<"counting" | "placeValue">("counting");
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);

  // Mode 1: Counting state
  const [mangoCount, setMangoCount] = useState(5);
  const [countingOptions, setCountingOptions] = useState<number[]>([]);
  const [countingSelected, setCountingSelected] = useState<number | null>(null);
  const [countingCorrect, setCountingCorrect] = useState<boolean | null>(null);

  // Mode 2: Place Value state
  const [tensCount, setTensCount] = useState(2);
  const [onesCount, setOnesCount] = useState(4);
  const [tensInput, setTensInput] = useState<string>("");
  const [onesInput, setOnesInput] = useState<string>("");
  const [totalInput, setTotalInput] = useState<string>("");
  const [placeValueCorrect, setPlaceValueCorrect] = useState<boolean | null>(null);

  // Feedback message
  const [feedback, setFeedback] = useState<string>("Count the yummy mangoes on the tree!");

  // Sound/Vibe effect (simple visual ripple/sparkle)
  const [showSparkles, setShowSparkles] = useState(false);

  // Initialize Counting Question
  const initCountingQuestion = () => {
    const count = Math.floor(Math.random() * 8) + 3; // 3 to 10 mangoes
    setMangoCount(count);
    setCountingSelected(null);
    setCountingCorrect(null);
    
    // Generate 4 unique options including the correct one
    const options = [count];
    while (options.length < 4) {
      const option = Math.floor(Math.random() * 10) + 1;
      if (!options.includes(option)) {
        options.push(option);
      }
    }
    setCountingOptions(options.sort(() => Math.random() - 0.5));
    setFeedback("Count the delicious mangoes on Gigi's mango tree!");
  };

  // Initialize Place Value Question
  const initPlaceValueQuestion = () => {
    const tens = Math.floor(Math.random() * 5) + 1; // 1 to 5 tens (10 to 50)
    const ones = Math.floor(Math.random() * 9);     // 0 to 9 ones
    setTensCount(tens);
    setOnesCount(ones);
    setTensInput("");
    setOnesInput("");
    setTotalInput("");
    setPlaceValueCorrect(null);
    setFeedback("Look at the stick bundles! 1 bundle = 10 sticks. Let's find how many Tens and Ones!");
  };

  useEffect(() => {
    if (gameMode === "counting") {
      initCountingQuestion();
    } else {
      initPlaceValueQuestion();
    }
  }, [gameMode]);

  // Handle Counting Answer
  const handleCountingSelect = (option: number) => {
    if (countingCorrect !== null) return; // Prevent double select
    setCountingSelected(option);
    
    if (option === mangoCount) {
      setCountingCorrect(true);
      setScore(prev => {
        const newScore = prev + 10;
        onScoreUpdate(newScore);
        return newScore;
      });
      setStreak(prev => prev + 1);
      setFeedback("Hoo-hoo! Splendid! That is exactly " + mangoCount + " mangoes! You got it! 🌟");
      setShowSparkles(true);
      setTimeout(() => setShowSparkles(false), 1500);
    } else {
      setCountingCorrect(false);
      setStreak(0);
      setFeedback("Oh! Let's count them again slowly, one-by-one. Click 'Try Another' to try a new tree!");
    }
  };

  // Handle Place Value Answer
  const handlePlaceValueSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const isTensOk = parseInt(tensInput) === tensCount;
    const isOnesOk = parseInt(onesInput) === onesCount;
    const isTotalOk = parseInt(totalInput) === (tensCount * 10 + onesCount);

    if (isTensOk && isOnesOk && isTotalOk) {
      setPlaceValueCorrect(true);
      setScore(prev => {
        const newScore = prev + 15;
        onScoreUpdate(newScore);
        return newScore;
      });
      setStreak(prev => prev + 1);
      setFeedback(`Hoo-hoo! Marvelous! ${tensCount} Tens and ${onesCount} Ones make ${tensCount * 10 + onesCount}! Superb math! 🌟`);
      setShowSparkles(true);
      setTimeout(() => setShowSparkles(false), 1500);
    } else {
      setPlaceValueCorrect(false);
      setStreak(0);
      setFeedback("Not quite right! Remember, each bundle is 1 Ten. Each single stick is 1 One. Give it another try!");
    }
  };

  return (
    <div className="bg-white rounded-3xl border-4 border-amber-200 p-6 shadow-xl relative overflow-hidden" id="counting-game-container">
      {/* Sparkle background element */}
      <AnimatePresence>
        {showSparkles && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-amber-500/10 pointer-events-none flex items-center justify-center z-10"
          >
            <div className="text-center">
              <Sparkles className="w-20 h-20 text-amber-500 animate-bounce mx-auto" />
              <p className="text-amber-700 font-bold text-2xl mt-2 animate-pulse font-sans">Awesome! +10 Points</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b-2 border-amber-100 pb-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-amber-800 flex items-center gap-2 font-sans">
            <span className="text-3xl">🌳</span> Numbers & Place Value
          </h2>
          <p className="text-sm text-gray-500 font-sans">ICSE Mathematics • Counting to 50 & Tens/Ones</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="bg-amber-100 px-4 py-2 rounded-full font-bold text-amber-900 text-sm flex items-center gap-1 font-sans">
            <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
            <span>Score: {score}</span>
          </div>
          {streak > 0 && (
            <div className="bg-orange-100 px-3 py-1 rounded-full font-bold text-orange-700 text-xs animate-bounce font-sans">
              🔥 Streak: {streak}
            </div>
          )}
        </div>
      </div>

      {/* Mode Selectors */}
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setGameMode("counting")}
          className={`flex-1 py-3 px-4 rounded-2xl font-bold text-sm transition-all font-sans cursor-pointer ${
            gameMode === "counting"
              ? "bg-amber-500 text-white shadow-md shadow-amber-500/30 border-b-4 border-amber-700"
              : "bg-amber-50 text-amber-800 hover:bg-amber-100 border-b-4 border-transparent"
          }`}
          id="btn-mode-counting"
        >
          🍎 Mango Picker (Counting)
        </button>
        <button
          onClick={() => setGameMode("placeValue")}
          className={`flex-1 py-3 px-4 rounded-2xl font-bold text-sm transition-all font-sans cursor-pointer ${
            gameMode === "placeValue"
              ? "bg-amber-500 text-white shadow-md shadow-amber-500/30 border-b-4 border-amber-700"
              : "bg-amber-50 text-amber-800 hover:bg-amber-100 border-b-4 border-transparent"
          }`}
          id="btn-mode-placevalue"
        >
          🥢 Stick Bundles (Tens & Ones)
        </button>
      </div>

      {/* Game Content */}
      {gameMode === "counting" ? (
        <div className="space-y-6">
          {/* Mango Tree Display */}
          <div className="relative bg-emerald-50 rounded-2xl border-2 border-emerald-100 p-6 flex items-center justify-center min-h-[220px]">
            {/* The Tree */}
            <div className="relative w-48 h-48 flex items-center justify-center">
              {/* Green foliage */}
              <div className="absolute w-40 h-40 bg-emerald-500 rounded-full top-2 shadow-inner" />
              <div className="absolute w-32 h-32 bg-emerald-600 rounded-full -left-2 top-6" />
              <div className="absolute w-32 h-32 bg-emerald-400 rounded-full -right-2 top-6" />
              
              {/* Trunk */}
              <div className="absolute w-8 h-20 bg-amber-800 bottom-0 rounded-b-lg" />
              <div className="absolute w-6 h-10 bg-amber-900 bottom-10 left-20 rotate-12" />

              {/* Mangoes */}
              <AnimatePresence>
                {Array.from({ length: mangoCount }).map((_, i) => {
                  // Pre-defined randomish spots to prevent overlapping clump
                  const spots = [
                    { t: "20%", l: "35%" },
                    { t: "30%", l: "20%" },
                    { t: "25%", l: "55%" },
                    { t: "45%", l: "15%" },
                    { t: "50%", l: "40%" },
                    { t: "40%", l: "65%" },
                    { t: "60%", l: "25%" },
                    { t: "60%", l: "55%" },
                    { t: "15%", l: "45%" },
                    { t: "45%", l: "30%" },
                  ];
                  const spot = spots[i % spots.length];
                  return (
                    <motion.div
                      key={i}
                      initial={{ scale: 0, rotate: -20 }}
                      animate={{ scale: 1, rotate: 10 }}
                      exit={{ scale: 0 }}
                      transition={{ delay: i * 0.08, type: "spring" }}
                      className="absolute w-7 h-9 bg-yellow-400 rounded-full flex items-center justify-center shadow-md cursor-pointer hover:scale-125 transition-transform"
                      style={{ top: spot.t, left: spot.l, borderRadius: "50% 30% 50% 50%" }}
                    >
                      {/* Leaf on mango */}
                      <div className="absolute -top-1 right-2 w-2 h-3 bg-green-700 rounded-full rotate-45" />
                      {/* Small shine */}
                      <div className="w-1.5 h-3 bg-white/40 rounded-full absolute top-1 left-1.5 rotate-12" />
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>

            {/* Gigi's encouragement box */}
            <div className="absolute bottom-3 right-3 bg-white/90 px-3 py-1 rounded-full border border-emerald-200 shadow-sm flex items-center gap-1.5 text-xs text-emerald-800 font-bold font-sans">
              <span>🦉 Gigi says:</span>
              <span className="animate-pulse">Tap the mangoes to count!</span>
            </div>
          </div>

          {/* Feedback message */}
          <div className="text-center py-2 px-4 rounded-xl bg-amber-50 border border-amber-100 text-amber-900 font-bold font-sans">
            {feedback}
          </div>

          {/* Counting Options Cards */}
          <div className="grid grid-cols-4 gap-3">
            {countingOptions.map((option) => {
              const isSelected = countingSelected === option;
              const isThisCorrect = option === mangoCount;
              
              let cardStyle = "bg-amber-100 hover:bg-amber-200 border-amber-300 text-amber-900";
              if (countingCorrect !== null) {
                if (isThisCorrect) {
                  cardStyle = "bg-green-500 text-white border-green-600 shadow-md shadow-green-500/30";
                } else if (isSelected) {
                  cardStyle = "bg-red-500 text-white border-red-600 shadow-md shadow-red-500/30";
                } else {
                  cardStyle = "bg-gray-100 text-gray-400 border-gray-200 pointer-events-none";
                }
              }

              return (
                <button
                  key={option}
                  onClick={() => handleCountingSelect(option)}
                  disabled={countingCorrect !== null}
                  className={`py-4 rounded-2xl font-bold text-2xl border-b-4 transition-all duration-150 cursor-pointer ${cardStyle} font-sans`}
                  id={`btn-counting-opt-${option}`}
                >
                  {option}
                </button>
              );
            })}
          </div>

          {/* Try another button */}
          {countingCorrect !== null && (
            <div className="flex justify-center">
              <button
                onClick={initCountingQuestion}
                className="flex items-center gap-2 bg-emerald-500 text-white hover:bg-emerald-600 font-bold px-6 py-3 rounded-full shadow-md shadow-emerald-500/20 transition-all font-sans cursor-pointer"
                id="btn-counting-next"
              >
                <RefreshCw className="w-5 h-5" />
                <span>Play Again!</span>
              </button>
            </div>
          )}
        </div>
      ) : (
        // Place value mode
        <div className="space-y-6">
          {/* Stick bundles and single sticks display */}
          <div className="bg-orange-50 rounded-2xl border-2 border-orange-100 p-6 flex flex-col md:flex-row items-center justify-around gap-6 min-h-[220px]">
            {/* Tens (Bundles) Column */}
            <div className="text-center space-y-3">
              <p className="text-xs font-bold text-orange-800 uppercase tracking-wider font-mono">Tens (Bundles of 10)</p>
              <div className="flex flex-wrap gap-4 justify-center max-w-[280px]">
                {tensCount === 0 ? (
                  <p className="text-sm text-gray-400 font-sans italic">None</p>
                ) : (
                  Array.from({ length: tensCount }).map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ scale: 0, rotate: -15 }}
                      animate={{ scale: 1, rotate: 0 }}
                      className="relative w-12 h-24 bg-amber-50 rounded-md border-2 border-amber-300 shadow-sm flex items-center justify-center p-1"
                    >
                      {/* Stick Lines */}
                      <div className="absolute inset-x-2 inset-y-1 flex justify-between">
                        {Array.from({ length: 8 }).map((_, k) => (
                          <div key={k} className="w-0.5 h-full bg-orange-700/80 rounded" />
                        ))}
                      </div>
                      {/* Ribbon / Tie around bundle */}
                      <div className="absolute w-full h-4 bg-red-500 border-y border-red-700 flex items-center justify-center shadow-sm">
                        <span className="text-[9px] text-white font-bold font-mono">10</span>
                      </div>
                    </motion.div>
                  ))
                )}
              </div>
            </div>

            {/* Separator */}
            <div className="hidden md:block w-0.5 h-24 bg-orange-200" />

            {/* Ones (Single Sticks) Column */}
            <div className="text-center space-y-3">
              <p className="text-xs font-bold text-orange-800 uppercase tracking-wider font-mono">Ones (Single Sticks)</p>
              <div className="flex flex-wrap gap-2 justify-center max-w-[200px]">
                {onesCount === 0 ? (
                  <p className="text-sm text-gray-400 font-sans italic">None</p>
                ) : (
                  Array.from({ length: onesCount }).map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ scale: 0, y: 10 }}
                      animate={{ scale: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="w-1.5 h-20 bg-orange-600 rounded shadow-sm border border-orange-800"
                    />
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Feedback message */}
          <div className="text-center py-2 px-4 rounded-xl bg-orange-50 border border-orange-100 text-orange-900 font-bold font-sans">
            {feedback}
          </div>

          {/* Place Value Input Form */}
          <form onSubmit={handlePlaceValueSubmit} className="bg-amber-50/50 p-4 rounded-2xl border border-amber-100 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
              {/* Tens Input */}
              <div className="flex items-center gap-2 bg-white p-3 rounded-xl border border-gray-200 shadow-sm">
                <label className="text-sm font-bold text-gray-700 font-sans">Tens:</label>
                <input
                  type="number"
                  min="0"
                  max="9"
                  required
                  disabled={placeValueCorrect === true}
                  value={tensInput}
                  onChange={(e) => setTensInput(e.target.value)}
                  className="w-full text-center border-b-2 border-amber-300 focus:border-amber-500 outline-none text-xl font-bold font-sans"
                  placeholder="?"
                />
              </div>

              {/* Ones Input */}
              <div className="flex items-center gap-2 bg-white p-3 rounded-xl border border-gray-200 shadow-sm">
                <label className="text-sm font-bold text-gray-700 font-sans">Ones:</label>
                <input
                  type="number"
                  min="0"
                  max="9"
                  required
                  disabled={placeValueCorrect === true}
                  value={onesInput}
                  onChange={(e) => setOnesInput(e.target.value)}
                  className="w-full text-center border-b-2 border-amber-300 focus:border-amber-500 outline-none text-xl font-bold font-sans"
                  placeholder="?"
                />
              </div>

              {/* Total Number Input */}
              <div className="flex items-center gap-2 bg-orange-100/50 p-3 rounded-xl border-2 border-orange-200 shadow-sm">
                <label className="text-sm font-bold text-orange-900 font-sans">Total:</label>
                <input
                  type="number"
                  min="0"
                  max="99"
                  required
                  disabled={placeValueCorrect === true}
                  value={totalInput}
                  onChange={(e) => setTotalInput(e.target.value)}
                  className="w-full text-center border-b-2 border-orange-400 focus:border-orange-500 outline-none text-xl font-extrabold text-orange-950 font-sans"
                  placeholder="?"
                />
              </div>
            </div>

            <div className="flex justify-center gap-3">
              {placeValueCorrect === null ? (
                <button
                  type="submit"
                  className="bg-amber-500 text-white hover:bg-amber-600 font-bold px-8 py-3 rounded-full shadow-md shadow-amber-500/20 transition-all font-sans cursor-pointer"
                  id="btn-placevalue-submit"
                >
                  Check My Answer!
                </button>
              ) : placeValueCorrect === true ? (
                <button
                  type="button"
                  onClick={initPlaceValueQuestion}
                  className="flex items-center gap-2 bg-emerald-500 text-white hover:bg-emerald-600 font-bold px-8 py-3 rounded-full shadow-md shadow-emerald-500/20 transition-all font-sans cursor-pointer"
                  id="btn-placevalue-next"
                >
                  <RefreshCw className="w-5 h-5" />
                  <span>Try Another Bundle!</span>
                </button>
              ) : (
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setTensInput("");
                      setOnesInput("");
                      setTotalInput("");
                      setPlaceValueCorrect(null);
                      setFeedback("Try counting again! You can do it!");
                    }}
                    className="bg-amber-100 text-amber-900 hover:bg-amber-200 font-bold px-6 py-3 rounded-full transition-all font-sans cursor-pointer"
                    id="btn-placevalue-retry"
                  >
                    Try Again
                  </button>
                  <button
                    type="button"
                    onClick={initPlaceValueQuestion}
                    className="bg-gray-100 text-gray-700 hover:bg-gray-200 font-bold px-6 py-3 rounded-full transition-all font-sans cursor-pointer"
                    id="btn-placevalue-skip"
                  >
                    Next Bundle
                  </button>
                </div>
              )}
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
