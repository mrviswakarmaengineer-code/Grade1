import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  BarChart3, 
  HelpCircle, 
  CheckCircle2, 
  XCircle, 
  RefreshCw, 
  Sparkles, 
  Volume2, 
  Trophy 
} from "lucide-react";

interface AnimalData {
  id: string;
  name: string;
  emoji: string;
  color: string;
  sound: string;
}

const ANIMALS: AnimalData[] = [
  { id: "lion", name: "Lion", emoji: "🦁", color: "bg-amber-100 border-amber-300 text-amber-900", sound: "Roar!" },
  { id: "monkey", name: "Monkey", emoji: "🐵", color: "bg-orange-100 border-orange-300 text-orange-900", sound: "Ooh-ooh!" },
  { id: "panda", name: "Panda", emoji: "🐼", color: "bg-slate-100 border-slate-300 text-slate-900", sound: "Squeak!" },
  { id: "frog", name: "Frog", emoji: "🐸", color: "bg-emerald-100 border-emerald-300 text-emerald-900", sound: "Ribbit!" },
];

interface Question {
  id: number;
  text: string;
  correctAnswer: string;
  options: string[];
  explanation: string;
}

interface DataHandlingGameProps {
  onScoreUpdate: (score: number) => void;
}

export default function DataHandlingGame({ onScoreUpdate }: DataHandlingGameProps) {
  // Counts of each animal in the zoo
  const [animalCounts, setAnimalCounts] = useState<Record<string, number>>({});
  const [scatteredAnimals, setScatteredAnimals] = useState<{ id: string; x: number; y: number; rotate: number; scale: number }[]>([]);
  
  // Game steps: "count" (filling the tally table) | "questions" (answering pictograph questions) | "completed"
  const [gameStep, setGameStep] = useState<"count" | "questions" | "completed">("count");
  
  // Table input states
  const [userCounts, setUserCounts] = useState<Record<string, string>>({
    lion: "",
    monkey: "",
    panda: "",
    frog: ""
  });
  const [tableSubmitted, setTableSubmitted] = useState(false);
  const [tableErrors, setTableErrors] = useState<Record<string, boolean>>({});
  
  // Question states
  const [questionsList, setQuestionsList] = useState<Question[]>([]);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswerCorrect, setIsAnswerCorrect] = useState<boolean | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [quizScore, setQuizScore] = useState(0);

  // Sparkles and sound helpers
  const [showSparkles, setShowSparkles] = useState(false);

  const speakText = (text: string) => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.95;
      utterance.pitch = 1.1; // Cute teacher voice
      window.speechSynthesis.speak(utterance);
    }
  };

  // Generate random zoo setup
  const initZoo = () => {
    // 1. Generate counts for each animal (between 2 and 6)
    const counts: Record<string, number> = {
      lion: Math.floor(Math.random() * 4) + 2,
      monkey: Math.floor(Math.random() * 4) + 2,
      panda: Math.floor(Math.random() * 4) + 2,
      frog: Math.floor(Math.random() * 4) + 2,
    };
    setAnimalCounts(counts);

    // 2. Build scattered list for the visual playground
    const list: { id: string; x: number; y: number; rotate: number; scale: number }[] = [];
    Object.entries(counts).forEach(([animalId, count]) => {
      for (let i = 0; i < count; i++) {
        list.push({
          id: animalId,
          // Random coordinates within a padded box
          x: Math.random() * 78 + 6, // 6% to 84%
          y: Math.random() * 64 + 8, // 8% to 72%
          rotate: Math.floor(Math.random() * 30) - 15, // -15 to 15 deg
          scale: 0.95 + Math.random() * 0.15 // minor scale variation
        });
      }
    });
    // Shuffle list so animals are mixed together
    setScatteredAnimals(list.sort(() => Math.random() - 0.5));
    
    // Reset states
    setUserCounts({ lion: "", monkey: "", panda: "", frog: "" });
    setTableSubmitted(false);
    setTableErrors({});
    setGameStep("count");
    setCurrentQuestionIdx(0);
    setSelectedOption(null);
    setIsAnswerCorrect(null);
    setShowExplanation(false);
    setQuizScore(0);
  };

  useEffect(() => {
    initZoo();
  }, []);

  // Set up questions once animal counts are decided
  useEffect(() => {
    if (Object.keys(animalCounts).length === 0) return;

    // Helper to find most, least, etc.
    const countsArray = Object.entries(animalCounts).map(([id, count]) => ({ id, count: Number(count) }));
    
    // Sort counts to find extremes safely
    countsArray.sort((a, b) => b.count - a.count);
    const maxCount = countsArray[0].count;
    const minCount = countsArray[countsArray.length - 1].count;
    
    const mostAnimals = countsArray.filter(x => x.count === maxCount).map(x => ANIMALS.find(a => a.id === x.id)?.name || "");
    const leastAnimals = countsArray.filter(x => x.count === minCount).map(x => ANIMALS.find(a => a.id === x.id)?.name || "");

    const qList: Question[] = [
      {
        id: 1,
        text: "Which animal is the MOST common in our zoo (highest count)?",
        correctAnswer: mostAnimals[0],
        options: ANIMALS.map(a => a.name),
        explanation: `Superb! The ${mostAnimals.join(" or ")} has the highest count of ${maxCount}! 🌟`
      },
      {
        id: 2,
        text: "Which animal has the LEAST number of count?",
        correctAnswer: leastAnimals[0],
        options: ANIMALS.map(a => a.name),
        explanation: `Spot on! The ${leastAnimals.join(" or ")} has the lowest count of ${minCount}! 🐸`
      },
      {
        id: 3,
        text: `How many Lions and Monkeys are there in total? (Lion count + Monkey count)`,
        correctAnswer: String(animalCounts.lion + animalCounts.monkey),
        options: [
          String(animalCounts.lion + animalCounts.monkey),
          String(animalCounts.lion + animalCounts.monkey + 2),
          String(Math.max(2, animalCounts.lion + animalCounts.monkey - 2))
        ].sort(() => Math.random() - 0.5),
        explanation: `Fantastic! There are ${animalCounts.lion} Lions and ${animalCounts.monkey} Monkeys, which makes ${animalCounts.lion} + ${animalCounts.monkey} = ${animalCounts.lion + animalCounts.monkey} animals in total! 🦁🐵`
      },
      {
        id: 4,
        text: `How many more Pandas are there than Frogs? (Hint: Subtract Frog count from Panda count)`,
        correctAnswer: String(Math.abs(animalCounts.panda - animalCounts.frog)),
        options: [
          String(Math.abs(animalCounts.panda - animalCounts.frog)),
          String(Math.abs(animalCounts.panda - animalCounts.frog) + 1),
          String(Math.abs(animalCounts.panda - animalCounts.frog) + 2)
        ].filter((v, i, a) => a.indexOf(v) === i).sort(() => Math.random() - 0.5), // unique options
        explanation: `Splendid! There are ${animalCounts.panda} Pandas and ${animalCounts.frog} Frogs. The difference is: ${Math.max(animalCounts.panda, animalCounts.frog)} - ${Math.min(animalCounts.panda, animalCounts.frog)} = ${Math.abs(animalCounts.panda - animalCounts.frog)}! 🐼🐸`
      }
    ];

    setQuestionsList(qList.sort(() => Math.random() - 0.5));
  }, [animalCounts]);

  const handleTableCountChange = (animalId: string, val: string) => {
    // Only allow numbers
    if (val === "" || /^[0-9]$/.test(val)) {
      setUserCounts(prev => ({ ...prev, [animalId]: val }));
      // Clear error immediately
      setTableErrors(prev => ({ ...prev, [animalId]: false }));
    }
  };

  const checkTableCounts = () => {
    const errors: Record<string, boolean> = {};
    let hasError = false;

    ANIMALS.forEach((a) => {
      const parsedVal = parseInt(userCounts[a.id]);
      if (parsedVal !== animalCounts[a.id]) {
        errors[a.id] = true;
        hasError = true;
      }
    });

    setTableErrors(errors);
    setTableSubmitted(true);

    if (!hasError) {
      setFeedback("Wonderful! You successfully sorted and counted all the animals! Let's solve some analytical questions now! 🐯🐼🐸");
      speakText("Wonderful! You counted all the animals correctly! Now let's solve some questions.");
      setShowSparkles(true);
      setTimeout(() => setShowSparkles(false), 1500);
      onScoreUpdate(20); // Award 20 stars for full table count completion
      setQuizScore(20);
      
      // Delay transition for smooth visual feedback
      setTimeout(() => {
        setGameStep("questions");
      }, 2000);
    } else {
      setFeedback("Oh, some counts don't match! Count the animals in the cage once more carefully. You can do it! 💪");
      speakText("Oh, some counts don't match. Count the animals once more carefully.");
    }
  };

  const handleQuestionSubmit = (opt: string) => {
    if (isAnswerCorrect !== null) return;
    setSelectedOption(opt);
    
    const activeQ = questionsList[currentQuestionIdx];
    if (opt === activeQ.correctAnswer) {
      setIsAnswerCorrect(true);
      setQuizScore(prev => prev + 10);
      onScoreUpdate(10); // Award 10 stars per correct question
      speakText("That is correct! " + activeQ.explanation);
    } else {
      setIsAnswerCorrect(false);
      speakText("Oh, let's learn why that is.");
    }
    setShowExplanation(true);
  };

  const handleNextQuestion = () => {
    if (currentQuestionIdx < questionsList.length - 1) {
      setCurrentQuestionIdx(prev => prev + 1);
      setSelectedOption(null);
      setIsAnswerCorrect(null);
      setShowExplanation(false);
    } else {
      setGameStep("completed");
      speakText("Congratulations! You are a Data Handling master! Excellent job!");
    }
  };

  const getEmojiClass = (animalId: string) => {
    switch (animalId) {
      case "lion": return "hover:scale-125 duration-300";
      case "monkey": return "hover:scale-125 duration-300";
      case "panda": return "hover:scale-125 duration-300";
      case "frog": return "hover:scale-125 duration-300 animate-bounce";
      default: return "";
    }
  };

  const [feedback, setFeedback] = useState("Count each animal in Sidharth's Zoo and enter the correct count in the table below!");

  return (
    <div className="bg-white rounded-3xl border-2 border-slate-100 p-5 md:p-8 space-y-6 shadow-sm" id="data-handling-container">
      {/* Game Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b pb-4">
        <div className="space-y-1">
          <span className="bg-emerald-100 text-emerald-800 border border-emerald-300 text-[10px] font-black uppercase px-2.5 py-1 rounded-full font-mono tracking-wider">
            ICSE Mathematics Topic
          </span>
          <h2 className="text-xl md:text-2xl font-black text-slate-800 flex items-center gap-2 font-sans">
            <BarChart3 className="w-6 h-6 text-emerald-600" />
            Data Handling: Sidharth's Zoo 🦁🐼
          </h2>
          <p className="text-xs text-slate-500 font-semibold font-sans">
            Represent pictures in tables, compare numbers, and find sums or differences!
          </p>
        </div>
        <div className="flex items-center gap-2 bg-amber-50 px-3 py-1.5 rounded-2xl border border-amber-200">
          <Trophy className="w-4 h-4 text-amber-500 fill-amber-500 animate-pulse" />
          <span className="text-xs font-black text-amber-900 font-sans">
            Score: +{quizScore} Stars
          </span>
        </div>
      </div>

      {/* Main Game Stage */}
      {gameStep !== "completed" ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Left Block: Zoo Playground (Always visible during gameplay) */}
          <div className="lg:col-span-7 flex flex-col space-y-4">
            <div className="flex justify-between items-center bg-emerald-50/50 border border-emerald-100/80 px-4 py-2.5 rounded-2xl">
              <span className="text-xs text-emerald-950 font-black flex items-center gap-1.5">
                <span>🌳🐾</span> The Zoo Enclosure
              </span>
              <button
                onClick={() => speakText("Count the lions, monkeys, pandas, and frogs in the enclosure.")}
                className="p-1 text-emerald-700 hover:text-emerald-900 transition-colors"
                title="Hear Instruction"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>

            {/* Zoo Sandbox */}
            <div className="relative w-full h-[320px] bg-gradient-to-b from-sky-100 to-emerald-50 rounded-3xl overflow-hidden border-2 border-emerald-200/60 shadow-inner">
              {/* Decorative Grass/Flowers */}
              <div className="absolute top-10 left-12 text-sm opacity-30 select-none">🌸</div>
              <div className="absolute top-48 right-16 text-sm opacity-30 select-none">🌸</div>
              <div className="absolute top-24 left-2/3 text-sm opacity-20 select-none">🌼</div>
              <div className="absolute bottom-12 left-1/4 text-sm opacity-25 select-none">🌿</div>
              <div className="absolute bottom-20 right-1/3 text-sm opacity-25 select-none">🌿</div>
              
              {/* Sun */}
              <div className="absolute top-4 right-4 text-3xl opacity-20 select-none">☀️</div>

              {/* Scattered Animals */}
              <div className="absolute inset-0">
                {scatteredAnimals.map((animal, idx) => {
                  const animType = ANIMALS.find(a => a.id === animal.id)!;
                  return (
                    <motion.button
                      key={idx}
                      onClick={() => {
                        speakText(animType.name + "! " + animType.sound);
                      }}
                      className={`absolute text-4xl p-1 select-none cursor-pointer transition-transform ${getEmojiClass(animal.id)}`}
                      style={{
                        left: `${animal.x}%`,
                        top: `${animal.y}%`,
                        transform: `rotate(${animal.rotate}deg)`,
                      }}
                      whileHover={{ scale: 1.25, rotate: 0 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      {animType.emoji}
                    </motion.button>
                  );
                })}
              </div>

              {/* Fencing Decoration at Bottom */}
              <div className="absolute bottom-0 left-0 right-0 h-4 bg-amber-800/80 border-t-2 border-amber-900 flex items-center justify-around opacity-40">
                {Array.from({ length: 15 }).map((_, i) => (
                  <div key={i} className="w-1.5 h-full bg-amber-950" />
                ))}
              </div>
            </div>
          </div>

          {/* Right Block: Interactive Form or Questions */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <AnimatePresence mode="wait">
              
              {/* STEP 1: COUNT AND FILL TABLE */}
              {gameStep === "count" && (
                <motion.div
                  key="step-count-table"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-4 flex flex-col h-full justify-between"
                >
                  <div className="space-y-3">
                    <div className="bg-amber-50 border border-amber-200/60 rounded-2xl p-4">
                      <p className="text-xs text-amber-900 leading-relaxed font-bold font-sans">
                        {feedback}
                      </p>
                    </div>

                    {/* Table Structure */}
                    <div className="border border-slate-200/80 rounded-2xl overflow-hidden bg-white shadow-xxs">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-slate-50 text-slate-500 text-[10px] uppercase font-black tracking-widest border-b">
                            <th className="py-3 px-4">Animal</th>
                            <th className="py-3 px-4 text-center">Picture</th>
                            <th className="py-3 px-4 text-right">How Many?</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {ANIMALS.map((animal) => {
                            const isErr = tableErrors[animal.id];
                            const isCorrect = tableSubmitted && !isErr;
                            return (
                              <tr key={animal.id} className="hover:bg-slate-50/50">
                                <td className="py-3.5 px-4 font-black text-sm text-slate-700 capitalize font-sans">
                                  {animal.name}
                                </td>
                                <td className="py-3.5 px-4 text-center text-2xl select-none">
                                  {animal.emoji}
                                </td>
                                <td className="py-3.5 px-4 text-right">
                                  <div className="flex items-center justify-end gap-1.5">
                                    {isCorrect && (
                                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                                    )}
                                    {isErr && (
                                      <XCircle className="w-4 h-4 text-rose-500 animate-pulse" />
                                    )}
                                    <input
                                      type="text"
                                      disabled={tableSubmitted && !hasErrorsInTable()}
                                      placeholder="0"
                                      value={userCounts[animal.id]}
                                      onChange={(e) => handleTableCountChange(animal.id, e.target.value)}
                                      className={`w-12 h-10 border-2 rounded-xl text-center font-black text-base outline-none transition-all ${
                                        isCorrect
                                          ? "border-emerald-300 bg-emerald-50/30 text-emerald-900"
                                          : isErr
                                          ? "border-rose-400 bg-rose-50 text-rose-800 animate-shake"
                                          : "border-slate-200 focus:border-emerald-400"
                                      }`}
                                      id={`input-data-count-${animal.id}`}
                                    />
                                  </div>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-4">
                    <button
                      onClick={checkTableCounts}
                      className="w-full py-4.5 bg-emerald-500 hover:bg-emerald-600 text-white font-black rounded-2xl border-b-4 border-emerald-700 active:scale-98 transition-transform cursor-pointer text-sm tracking-wide uppercase font-sans shadow-sm"
                      id="btn-submit-data-table"
                    >
                      Check My Counts! ✅
                    </button>
                  </div>
                </motion.div>
              )}

              {/* STEP 2: PICTOGRAPH QUIZ QUESTIONS */}
              {gameStep === "questions" && (
                <motion.div
                  key="step-pictograph-questions"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-4 flex flex-col h-full justify-between"
                >
                  <div className="space-y-4">
                    {/* Progress Indicator */}
                    <div className="flex justify-between items-center text-[10px] font-black text-emerald-700 uppercase tracking-widest font-mono">
                      <span>Question {currentQuestionIdx + 1} of {questionsList.length}</span>
                      <span>+10 Stars each</span>
                    </div>

                    {/* Question Prompt Card */}
                    <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200/60 text-center space-y-3 relative overflow-hidden shadow-xs">
                      <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-2xl mx-auto border shadow-xxs">
                        ❓
                      </div>
                      <p className="text-sm font-extrabold text-slate-800 leading-relaxed font-sans">
                        {questionsList[currentQuestionIdx].text}
                      </p>
                    </div>

                    {/* Options Grid */}
                    <div className="space-y-2.5">
                      {questionsList[currentQuestionIdx].options.map((option) => {
                        const isSelected = selectedOption === option;
                        const isCorrect = option === questionsList[currentQuestionIdx].correctAnswer;
                        
                        let btnStyle = "bg-white border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50";
                        if (selectedOption !== null) {
                          if (isCorrect) {
                            btnStyle = "bg-emerald-500 border-emerald-600 text-white font-black";
                          } else if (isSelected) {
                            btnStyle = "bg-rose-500 border-rose-600 text-white font-black";
                          } else {
                            btnStyle = "bg-slate-50 border-slate-200 text-slate-400 opacity-60";
                          }
                        }

                        return (
                          <button
                            key={option}
                            disabled={selectedOption !== null}
                            onClick={() => handleQuestionSubmit(option)}
                            className={`w-full py-3.5 px-4 rounded-xl border-2 border-b-4 text-left text-xs font-bold font-sans transition-all cursor-pointer ${btnStyle}`}
                            id={`btn-data-opt-${option}`}
                          >
                            {option}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Explanation and Next Button */}
                  {showExplanation && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      className="bg-emerald-50 border-2 border-emerald-100 p-4 rounded-2xl space-y-3 mt-4"
                    >
                      <div className="flex items-start gap-2 text-xs font-bold text-emerald-950 font-sans">
                        {isAnswerCorrect ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                        ) : (
                          <XCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                        )}
                        <p className="leading-relaxed">
                          {questionsList[currentQuestionIdx].explanation}
                        </p>
                      </div>
                      
                      <button
                        onClick={handleNextQuestion}
                        className="w-full bg-slate-800 hover:bg-slate-900 text-white font-black py-3 rounded-xl border-b-4 border-slate-950 transition-all text-xs tracking-wider uppercase font-mono cursor-pointer"
                        id="btn-next-data-q"
                      >
                        {currentQuestionIdx < questionsList.length - 1 ? "Next Question" : "Complete Topic!"}
                      </button>
                    </motion.div>
                  )}
                </motion.div>
              )}

            </AnimatePresence>
          </div>
        </div>
      ) : (
        /* GAME COMPLETED CELEBRATION BLOCK */
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-10 px-4 space-y-5 bg-gradient-to-b from-amber-50/50 to-white rounded-3xl border border-amber-100 max-w-xl mx-auto"
        >
          <div className="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center text-4xl mx-auto border-2 border-amber-300 shadow-md">
            🏆📊
          </div>
          <div className="space-y-2">
            <h3 className="text-xl md:text-2xl font-black text-slate-800 font-sans">
              Super Sidharth's Data Analyst! 🌟
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto font-sans leading-relaxed">
              Wonderful! You solved all the data handling puzzles, counted the animals correctly, and completed the comparisons! You are officially an ICSE Data Handling Master! 🐾🦁
            </p>
          </div>
          <button
            onClick={initZoo}
            className="flex items-center gap-2 mx-auto bg-amber-500 hover:bg-amber-600 text-white font-black px-6 py-3.5 rounded-2xl border-b-4 border-amber-700 text-sm cursor-pointer transition-transform hover:scale-103 shadow-sm"
            id="btn-restart-data-handling"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Generate New Zoo</span>
          </button>
        </motion.div>
      )}
    </div>
  );

  function hasErrorsInTable() {
    return Object.values(tableErrors).some(v => v);
  }
}
