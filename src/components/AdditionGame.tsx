import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Star, RefreshCw, Sparkles } from "lucide-react";

interface AdditionGameProps {
  onScoreUpdate: (score: number) => void;
}

export default function AdditionGame({ onScoreUpdate }: AdditionGameProps) {
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);

  // Math State
  const [num1, setNum1] = useState(4);
  const [num2, setNum2] = useState(3);
  const [operation, setOperation] = useState<"+" | "-">("+");
  const [answerOptions, setAnswerOptions] = useState<number[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  
  // Track popped/crossed-out balloons for subtraction
  const [poppedBalloons, setPoppedBalloons] = useState<number[]>([]);

  const [feedback, setFeedback] = useState("Let's add the colorful balloons!");
  const [showSparkles, setShowSparkles] = useState(false);

  // Generate a new addition or subtraction question
  const generateQuestion = () => {
    const op = Math.random() > 0.5 ? "+" : "-";
    setOperation(op);
    setSelectedAnswer(null);
    setIsCorrect(null);
    setPoppedBalloons([]);

    let n1 = 0;
    let n2 = 0;
    let correctAns = 0;

    if (op === "+") {
      n1 = Math.floor(Math.random() * 6) + 1; // 1 to 6
      n2 = Math.floor(Math.random() * 4) + 1; // 1 to 4
      correctAns = n1 + n2;
      setFeedback("Count both groups of balloons to find the total sum!");
    } else {
      n1 = Math.floor(Math.random() * 6) + 4; // 4 to 10
      n2 = Math.floor(Math.random() * (n1 - 1)) + 1; // n2 is less than n1
      correctAns = n1 - n2;
      setFeedback(`Pop exactly ${n2} balloons to see how many are left!`);
    }

    setNum1(n1);
    setNum2(n2);

    // Generate options
    const options = [correctAns];
    while (options.length < 4) {
      const option = Math.floor(Math.random() * 10) + 1;
      if (!options.includes(option)) {
        options.push(option);
      }
    }
    setAnswerOptions(options.sort(() => Math.random() - 0.5));
  };

  useEffect(() => {
    generateQuestion();
  }, []);

  const handleBalloonClick = (index: number) => {
    if (operation !== "-") return; // Only pop in subtraction mode
    if (poppedBalloons.includes(index)) {
      // Unpop
      setPoppedBalloons(prev => prev.filter(i => i !== index));
    } else {
      // Pop
      setPoppedBalloons(prev => [...prev, index]);
    }
  };

  const handleAnswerSelect = (option: number) => {
    if (isCorrect !== null) return;
    setSelectedAnswer(option);
    
    const correctAns = operation === "+" ? num1 + num2 : num1 - num2;
    if (option === correctAns) {
      setIsCorrect(true);
      setScore(prev => {
        const newScore = prev + 10;
        onScoreUpdate(newScore);
        return newScore;
      });
      setStreak(prev => prev + 1);
      setFeedback(
        operation === "+" 
          ? `Hoo-hoo! Brilliant! ${num1} + ${num2} is exactly ${correctAns}! 🎈`
          : `Awesome! You popped ${num2} balloons, leaving exactly ${correctAns}! Splendid! 🎉`
      );
      setShowSparkles(true);
      setTimeout(() => setShowSparkles(false), 1500);
    } else {
      setIsCorrect(false);
      setStreak(0);
      setFeedback(
        operation === "+"
          ? `Let's count them again! Touch and count each balloon to find the sum.`
          : `Let's try popping exactly ${num2} balloons first and count what is left!`
      );
    }
  };

  return (
    <div className="bg-white rounded-3xl border-4 border-sky-200 p-6 shadow-xl relative overflow-hidden" id="addition-game-container">
      {/* Confetti or sparkles effect */}
      <AnimatePresence>
        {showSparkles && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-sky-500/10 pointer-events-none flex items-center justify-center z-10"
          >
            <div className="text-center">
              <Sparkles className="w-20 h-20 text-sky-500 animate-bounce mx-auto" />
              <p className="text-sky-700 font-bold text-2xl mt-2 animate-pulse font-sans">Superb! +10 Points</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b-2 border-sky-100 pb-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-sky-800 flex items-center gap-2 font-sans">
            <span className="text-3xl">🎈</span> Balloon Pop Math
          </h2>
          <p className="text-sm text-gray-500 font-sans">ICSE Mathematics • Single Digit Addition & Subtraction</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="bg-sky-100 px-4 py-2 rounded-full font-bold text-sky-900 text-sm flex items-center gap-1 font-sans">
            <Star className="w-4 h-4 fill-sky-500 text-sky-500" />
            <span>Score: {score}</span>
          </div>
          {streak > 0 && (
            <div className="bg-pink-100 px-3 py-1 rounded-full font-bold text-pink-700 text-xs animate-bounce font-sans">
              🔥 Streak: {streak}
            </div>
          )}
        </div>
      </div>

      {/* Equation Panel */}
      <div className="flex items-center justify-center gap-4 py-6 bg-sky-50/50 rounded-2xl border border-sky-100 mb-6">
        <div className="text-5xl font-extrabold text-sky-900 font-sans">{num1}</div>
        <div className="text-4xl font-bold text-sky-500 font-sans">{operation}</div>
        <div className="text-5xl font-extrabold text-sky-900 font-sans">{num2}</div>
        <div className="text-4xl font-bold text-sky-500 font-sans">=</div>
        <div className="w-16 h-16 rounded-2xl border-4 border-dashed border-sky-300 flex items-center justify-center text-4xl font-extrabold text-sky-900 bg-white shadow-inner font-sans">
          {selectedAnswer !== null ? selectedAnswer : "?"}
        </div>
      </div>

      {/* Visual Balloon Board */}
      <div className="bg-gradient-to-b from-sky-50 to-indigo-50 rounded-2xl p-6 min-h-[220px] relative flex flex-wrap items-center justify-center gap-8 border-2 border-sky-100">
        
        {operation === "+" ? (
          // Addition: Group 1 and Group 2
          <div className="flex flex-col sm:flex-row items-center gap-8">
            {/* Group 1 */}
            <div className="flex flex-wrap gap-2 justify-center max-w-[180px]">
              {Array.from({ length: num1 }).map((_, i) => (
                <motion.div
                  key={`g1-${i}`}
                  animate={{ y: [0, -4, 0] }}
                  transition={{ repeat: Infinity, duration: 2, delay: i * 0.2 }}
                  className="relative flex flex-col items-center"
                >
                  <div className="w-10 h-12 bg-pink-400 rounded-full shadow-md relative" style={{ borderRadius: "50% 50% 50% 50% / 40% 40% 60% 60%" }}>
                    <div className="absolute top-1 left-2 w-2.5 h-4 bg-white/40 rounded-full rotate-12" />
                  </div>
                  <div className="w-0.5 h-8 bg-gray-300/80 -mt-1" />
                </motion.div>
              ))}
            </div>

            {/* Plus Indicator */}
            <div className="text-2xl font-bold text-sky-400 font-sans">+</div>

            {/* Group 2 */}
            <div className="flex flex-wrap gap-2 justify-center max-w-[180px]">
              {Array.from({ length: num2 }).map((_, i) => (
                <motion.div
                  key={`g2-${i}`}
                  animate={{ y: [0, -4, 0] }}
                  transition={{ repeat: Infinity, duration: 2.2, delay: i * 0.15 }}
                  className="relative flex flex-col items-center"
                >
                  <div className="w-10 h-12 bg-amber-400 rounded-full shadow-md relative" style={{ borderRadius: "50% 50% 50% 50% / 40% 40% 60% 60%" }}>
                    <div className="absolute top-1 left-2 w-2.5 h-4 bg-white/40 rounded-full rotate-12" />
                  </div>
                  <div className="w-0.5 h-8 bg-gray-300/80 -mt-1" />
                </motion.div>
              ))}
            </div>
          </div>
        ) : (
          // Subtraction: Pop-able Balloons
          <div className="flex flex-wrap gap-4 justify-center max-w-[360px]">
            {Array.from({ length: num1 }).map((_, i) => {
              const isPopped = poppedBalloons.includes(i);
              return (
                <div
                  key={`sub-${i}`}
                  onClick={() => handleBalloonClick(i)}
                  className="relative flex flex-col items-center cursor-pointer select-none group"
                >
                  <AnimatePresence mode="wait">
                    {!isPopped ? (
                      <motion.div
                        key="active-balloon"
                        exit={{ scale: [1, 1.2, 0], opacity: [1, 0.8, 0] }}
                        transition={{ duration: 0.15 }}
                        className="w-10 h-12 bg-sky-400 hover:bg-sky-500 rounded-full shadow-md relative transition-transform group-hover:scale-105"
                        style={{ borderRadius: "50% 50% 50% 50% / 40% 40% 60% 60%" }}
                      >
                        <div className="absolute top-1 left-2 w-2.5 h-4 bg-white/40 rounded-full rotate-12" />
                      </motion.div>
                    ) : (
                      <motion.div
                        key="popped-balloon"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="w-10 h-12 flex items-center justify-center text-red-500 font-extrabold text-2xl -mt-1"
                      >
                        💥
                      </motion.div>
                    )}
                  </AnimatePresence>
                  <div className={`w-0.5 h-8 bg-gray-300/80 -mt-1 ${isPopped ? "opacity-30" : ""}`} />
                </div>
              );
            })}
          </div>
        )}

        {/* Dynamic Pop Counter Indicator for Subtraction */}
        {operation === "-" && (
          <div className="absolute bottom-3 left-3 bg-white/90 border border-sky-100 px-3 py-1 rounded-full text-xs font-bold text-sky-800 font-sans">
            Popped: {poppedBalloons.length} of {num2} needed
          </div>
        )}
      </div>

      {/* Informative text bar */}
      <div className="text-center py-2 px-4 rounded-xl bg-sky-50 border border-sky-100 text-sky-900 font-bold mb-6 font-sans">
        {feedback}
      </div>

      {/* Answer Options Grid */}
      <div className="grid grid-cols-4 gap-3 mb-6">
        {answerOptions.map((option) => {
          const isSelected = selectedAnswer === option;
          const correctAns = operation === "+" ? num1 + num2 : num1 - num2;
          const isThisCorrect = option === correctAns;

          let optionStyle = "bg-sky-100 hover:bg-sky-200 border-sky-300 text-sky-900";
          if (isCorrect !== null) {
            if (isThisCorrect) {
              optionStyle = "bg-green-500 text-white border-green-600 shadow-md shadow-green-500/25";
            } else if (isSelected) {
              optionStyle = "bg-red-500 text-white border-red-600 shadow-md shadow-red-500/25";
            } else {
              optionStyle = "bg-gray-100 text-gray-400 border-gray-200 pointer-events-none";
            }
          }

          return (
            <button
              key={option}
              disabled={isCorrect !== null}
              onClick={() => handleAnswerSelect(option)}
              className={`py-4 rounded-2xl font-bold text-2xl border-b-4 transition-all cursor-pointer ${optionStyle} font-sans`}
              id={`btn-addition-opt-${option}`}
            >
              {option}
            </button>
          );
        })}
      </div>

      {/* Reset/Next trigger */}
      {isCorrect !== null && (
        <div className="flex justify-center">
          <button
            onClick={generateQuestion}
            className="flex items-center gap-2 bg-emerald-500 text-white hover:bg-emerald-600 font-bold px-6 py-3 rounded-full shadow-md shadow-emerald-500/20 transition-all font-sans cursor-pointer"
            id="btn-addition-next"
          >
            <RefreshCw className="w-5 h-5" />
            <span>Play Again!</span>
          </button>
        </div>
      )}
    </div>
  );
}
