import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Sparkles, 
  Star, 
  Trophy, 
  GraduationCap, 
  Printer, 
  Gamepad2, 
  Heart,
  HelpCircle,
  MessageSquare,
  Flame,
  BookOpen
} from "lucide-react";

// Import custom game & learning components
import CountingGame from "./components/CountingGame";
import AdditionGame from "./components/AdditionGame";
import MoneyGame from "./components/MoneyGame";
import ShapesGame from "./components/ShapesGame";
import MeasurementTimeGame from "./components/MeasurementTimeGame";
import GigiCoach from "./components/GigiCoach";
import WorksheetGenerator from "./components/WorksheetGenerator";
import StreakPanel from "./components/StreakPanel";
import InteractiveLessons from "./components/InteractiveLessons";
import { StreakData } from "./types";

type ViewTab = "lessons" | "games" | "worksheets";
type GameTopic = "numbers" | "addition" | "money" | "shapes" | "time";

export default function App() {
  const [activeTab, setActiveTab] = useState<ViewTab>("lessons");
  const [activeGame, setActiveGame] = useState<GameTopic>("numbers");
  
  // High score tracking state
  const [cumulativeScore, setCumulativeScore] = useState(0);

  // Daily Streak tracking state
  const [streakData, setStreakData] = useState<StreakData>({
    streakCount: 0,
    lastSolvedDate: null,
    solvedToday: false,
    badgeEarned: false
  });

  // Badge unlock celebration modal visibility
  const [showBadgeUnlockModal, setShowBadgeUnlockModal] = useState(false);

  const getLocalDateString = (d: Date = new Date()) => {
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  // Check and sync streak & score on mount
  useEffect(() => {
    const todayStr = getLocalDateString();
    
    // Load persistent star score
    const storedScore = localStorage.getItem("icse_math_cumulative_score");
    if (storedScore) {
      setCumulativeScore(parseInt(storedScore));
    }
    
    // Load and validate persistent streak data
    const storedStreak = localStorage.getItem("icse_math_streak");
    if (storedStreak) {
      try {
        const parsed = JSON.parse(storedStreak);
        const { streakCount, lastSolvedDate, badgeEarned } = parsed;
        
        if (lastSolvedDate === todayStr) {
          setStreakData({
            streakCount,
            lastSolvedDate,
            solvedToday: true,
            badgeEarned
          });
        } else {
          const yesterday = new Date();
          yesterday.setDate(yesterday.getDate() - 1);
          const yesterdayStr = getLocalDateString(yesterday);
          
          if (lastSolvedDate === yesterdayStr) {
            setStreakData({
              streakCount,
              lastSolvedDate,
              solvedToday: false,
              badgeEarned
            });
          } else {
            // Missed a day: streak resets, but badge is preserved if previously unlocked
            setStreakData({
              streakCount: 0,
              lastSolvedDate,
              solvedToday: false,
              badgeEarned
            });
          }
        }
      } catch (e) {
        console.error("Error loading streak data", e);
      }
    }
  }, []);

  // Update streak whenever a math problem is answered correctly
  const handleProblemSolved = () => {
    const todayStr = getLocalDateString();
    
    setStreakData(prev => {
      // If already solved today, state remains active
      if (prev.lastSolvedDate === todayStr) {
        return {
          ...prev,
          solvedToday: true
        };
      }
      
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayStr = getLocalDateString(yesterday);
      
      let newStreak = prev.streakCount;
      if (prev.lastSolvedDate === yesterdayStr || prev.streakCount === 0) {
        newStreak += 1;
      } else {
        // Streak broken, restarting at 1 day
        newStreak = 1;
      }
      
      // Consistency badge is awarded for a streak of 3 or more days!
      const newlyEarnedBadge = !prev.badgeEarned && newStreak >= 3;
      const badgeEarned = prev.badgeEarned || newStreak >= 3;
      
      if (newlyEarnedBadge) {
        setShowBadgeUnlockModal(true);
      }
      
      const updated = {
        streakCount: newStreak,
        lastSolvedDate: todayStr,
        solvedToday: true,
        badgeEarned
      };
      
      localStorage.setItem("icse_math_streak", JSON.stringify(updated));
      return updated;
    });
  };

  // Sound-like toggle or animation trigger on score update
  const handleScoreUpdate = (newScore: number) => {
    setCumulativeScore(prev => {
      const updated = prev + 10;
      localStorage.setItem("icse_math_cumulative_score", String(updated));
      return updated;
    });
    handleProblemSolved(); // Reward daily consistency
  };

  const handleResetScoreOnly = () => {
    setCumulativeScore(0);
    localStorage.setItem("icse_math_cumulative_score", "0");
  };

  const gameModules = [
    { id: "numbers" as GameTopic, title: "Counting", emoji: "🌳", color: "bg-amber-100 hover:bg-amber-200 text-amber-900 border-amber-300" },
    { id: "addition" as GameTopic, title: "Addition", emoji: "🎈", color: "bg-sky-100 hover:bg-sky-200 text-sky-900 border-sky-300" },
    { id: "money" as GameTopic, title: "Sweet Shop", emoji: "🪙", color: "bg-emerald-100 hover:bg-emerald-200 text-emerald-900 border-emerald-300" },
    { id: "shapes" as GameTopic, title: "Shapes", emoji: "🧩", color: "bg-purple-100 hover:bg-purple-200 text-purple-900 border-purple-300" },
    { id: "time" as GameTopic, title: "Clock & Measures", emoji: "⏰", color: "bg-rose-100 hover:bg-rose-200 text-rose-900 border-rose-300" }
  ];

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-gray-800 flex flex-col font-sans" id="app-root-container">
      {/* Decorative top-wave bar */}
      <div className="h-2 bg-gradient-to-r from-amber-400 via-sky-400 to-emerald-400" />

      {/* Primary Header */}
      <header className="bg-white border-b-2 border-gray-100 py-4 px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Branding & Logo */}
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-amber-400 rounded-2xl flex items-center justify-center text-3xl shadow-sm border-b-4 border-amber-600">
            🦉
          </div>
          <div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
              <span>ICSE Math Club</span>
              <span className="text-xs bg-sky-100 text-sky-800 font-bold px-2.5 py-0.5 rounded-full border border-sky-300">Grade 1</span>
            </h1>
            <p className="text-xs text-gray-500 font-medium">Interactive Mathematics Learning Suite</p>
          </div>
        </div>

        {/* Global Score Panel & Streaks */}
        <div className="flex flex-wrap items-center gap-3">
          {streakData.streakCount > 0 && (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-orange-50 border border-orange-200 text-orange-700 px-3.5 py-2 rounded-2xl flex items-center gap-1.5 text-xs font-bold shadow-xs"
              id="header-streak-badge"
            >
              <Flame className="w-4 h-4 fill-orange-500 text-orange-500 animate-pulse" />
              <span>{streakData.streakCount} Day Streak!</span>
            </motion.div>
          )}

          {streakData.badgeEarned && (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: [1, 1.05, 1], opacity: 1 }}
              transition={{ repeat: Infinity, duration: 4, repeatType: "reverse" }}
              className="bg-amber-100 border border-amber-300 text-amber-900 px-3.5 py-2 rounded-2xl flex items-center gap-1.5 text-xs font-black shadow-xs"
              title="Unlocked Consistency Badge! 🏆"
              id="header-consistency-badge"
            >
              <span>🏅</span>
              <span>Consistency Champ</span>
            </motion.div>
          )}

          <motion.div 
            key={cumulativeScore}
            initial={{ scale: 0.8 }}
            animate={{ scale: [1, 1.15, 1] }}
            className="bg-amber-400 border-b-4 border-amber-600 px-5 py-2.5 rounded-2xl flex items-center gap-2 text-slate-950 font-black text-sm shadow-sm"
          >
            <Trophy className="w-5 h-5 fill-yellow-600 text-yellow-600" />
            <span>My Star Points: {cumulativeScore}</span>
          </motion.div>
        </div>
      </header>

      {/* Main Content Dashboard */}
      <main className="flex-1 p-6 md:p-12 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left/Main Column: Learning Tabs and Content Games */}
        <section className="col-span-1 lg:col-span-8 space-y-6">
          
          {/* Main Navigation Tabs */}
          <div className="flex gap-2 bg-white p-1.5 rounded-2xl border-2 border-gray-100 shadow-xs">
            <button
              onClick={() => setActiveTab("lessons")}
              className={`flex-1 py-3 px-4 rounded-xl font-black text-sm flex items-center justify-center gap-2 transition-all cursor-pointer ${
                activeTab === "lessons"
                  ? "bg-slate-800 text-white shadow-md shadow-slate-950/25"
                  : "text-slate-600 hover:bg-slate-50"
              }`}
              id="tab-btn-lessons"
            >
              <BookOpen className="w-5 h-5 text-amber-400" />
              <span>Interactive School Book</span>
            </button>
            <button
              onClick={() => setActiveTab("games")}
              className={`flex-1 py-3 px-4 rounded-xl font-black text-sm flex items-center justify-center gap-2 transition-all cursor-pointer ${
                activeTab === "games"
                  ? "bg-slate-800 text-white shadow-md shadow-slate-950/25"
                  : "text-slate-600 hover:bg-slate-50"
              }`}
              id="tab-btn-games"
            >
              <Gamepad2 className="w-5 h-5 text-rose-400" />
              <span>Math Playgrounds</span>
            </button>
            <button
              onClick={() => setActiveTab("worksheets")}
              className={`flex-1 py-3 px-4 rounded-xl font-black text-sm flex items-center justify-center gap-2 transition-all cursor-pointer ${
                activeTab === "worksheets"
                  ? "bg-slate-800 text-white shadow-md shadow-slate-950/25"
                  : "text-slate-600 hover:bg-slate-50"
              }`}
              id="tab-btn-worksheets"
            >
              <Printer className="w-5 h-5 text-sky-400" />
              <span>Worksheet Printer</span>
            </button>
          </div>

          <AnimatePresence mode="wait">
            {activeTab === "lessons" && (
              <motion.div
                key="lessons-view"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                <InteractiveLessons onScoreUpdate={handleScoreUpdate} />
              </motion.div>
            )}

            {activeTab === "games" && (
              <motion.div
                key="games-view"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                {/* Math Playground: Sub-Module Selection */}
                <div className="space-y-2">
                  <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest font-mono">Select a Math Adventure:</h3>
                  <div className="flex flex-wrap gap-2.5">
                    {gameModules.map((module) => {
                      const isActive = activeGame === module.id;
                      return (
                        <button
                          key={module.id}
                          onClick={() => setActiveGame(module.id)}
                          className={`flex items-center gap-2 py-3 px-4 rounded-2xl font-bold text-sm border-b-4 transition-all cursor-pointer ${
                            isActive
                              ? "bg-slate-800 text-white border-slate-950 shadow-md shadow-slate-950/20"
                              : `${module.color}`
                          }`}
                          id={`btn-select-game-${module.id}`}
                        >
                          <span className="text-lg">{module.emoji}</span>
                          <span>{module.title}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Render Selected Math Game Module */}
                <div className="pt-2">
                  <AnimatePresence mode="wait">
                    {activeGame === "numbers" && (
                      <motion.div
                        key="game-numbers"
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                      >
                        <CountingGame onScoreUpdate={handleScoreUpdate} />
                      </motion.div>
                    )}

                    {activeGame === "addition" && (
                      <motion.div
                        key="game-addition"
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                      >
                        <AdditionGame onScoreUpdate={handleScoreUpdate} />
                      </motion.div>
                    )}

                    {activeGame === "money" && (
                      <motion.div
                        key="game-money"
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                      >
                        <MoneyGame onScoreUpdate={handleScoreUpdate} />
                      </motion.div>
                    )}

                    {activeGame === "shapes" && (
                      <motion.div
                        key="game-shapes"
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                      >
                        <ShapesGame onScoreUpdate={handleScoreUpdate} />
                      </motion.div>
                    )}

                    {activeGame === "time" && (
                      <motion.div
                        key="game-time"
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                      >
                        <MeasurementTimeGame onScoreUpdate={handleScoreUpdate} />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            )}

            {activeTab === "worksheets" && (
              // Worksheet Generator Tab
              <motion.div
                key="worksheets-view"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                <WorksheetGenerator />
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* Right Sidebar: AI Math Coach Gigi and Streaks */}
        <aside className="col-span-1 lg:col-span-4 space-y-6">
          <GigiCoach />
          
          <StreakPanel 
            streakData={streakData} 
            setStreakData={setStreakData} 
            resetScore={handleResetScoreOnly}
            triggerUnlockModal={() => setShowBadgeUnlockModal(true)}
          />
          
          {/* ICSE Quick Facts card */}
          <div className="bg-white border-2 border-gray-100 p-5 rounded-3xl shadow-sm space-y-3">
            <h4 className="font-bold text-slate-800 text-sm flex items-center gap-1.5 font-sans">
              <GraduationCap className="w-4 h-4 text-emerald-500" />
              <span>Grade 1 ICSE Curriculum</span>
            </h4>
            <ul className="text-xs text-gray-500 space-y-2 list-disc pl-4 font-sans leading-relaxed">
              <li>Visual concrete objects representation (tens/ones sticks).</li>
              <li>Dual-digit numbering without complex carry regrouping.</li>
              <li>Indian currency valuation and coinage (₹1, ₹2, ₹5, ₹10).</li>
              <li>Basic 2D flat geometric shapes and 3D solid figures.</li>
              <li>Analog clock reading aligned directly to whole hours.</li>
            </ul>
          </div>
        </aside>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 py-6 text-center text-xs text-gray-400 font-sans mt-auto">
        <p>🦉 ICSE Grade 1 Active Mathematics Learning Suite • Supervised by Gigi the Math Owl</p>
        <p className="mt-1 opacity-75">All resources align with the Council for the Indian School Certificate Examinations (CISCE) guidelines.</p>
      </footer>

      {/* Badge Unlock Celebration Modal */}
      <AnimatePresence>
        {showBadgeUnlockModal && (
          <div className="fixed inset-0 bg-slate-950/75 flex items-center justify-center p-4 z-50 overflow-y-auto backdrop-blur-xs" id="badge-unlock-modal">
            <motion.div
              initial={{ scale: 0.85, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.85, opacity: 0, y: 30 }}
              className="bg-white max-w-md w-full rounded-3xl border-4 border-amber-400 p-6 text-center space-y-6 shadow-2xl relative overflow-hidden"
            >
              {/* Confetti or sparkles graphics overlay */}
              <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30 select-none text-2xl">
                <div className="absolute top-4 left-6 animate-bounce">✨</div>
                <div className="absolute top-10 right-8 animate-ping">🎈</div>
                <div className="absolute bottom-12 left-10 animate-pulse">🎉</div>
                <div className="absolute bottom-6 right-6 animate-bounce">⭐</div>
              </div>

              {/* Big Badge Animation */}
              <div className="relative inline-block my-2">
                <motion.div
                  animate={{ 
                    scale: [1, 1.1, 1],
                    rotate: [0, 5, -5, 0]
                  }}
                  transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                  className="w-24 h-24 bg-gradient-to-b from-yellow-300 via-amber-400 to-amber-500 rounded-full flex items-center justify-center text-5xl shadow-xl border-2 border-yellow-200 mx-auto"
                >
                  🏅
                </motion.div>
                {/* Tiny crown / sparkle above badge */}
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 text-2xl animate-pulse">👑</span>
              </div>

              <div className="space-y-2">
                <h3 className="text-2xl font-black text-amber-950 font-sans tracking-tight">
                  Hoo-Hoo! Fantastic! 🦉🏆
                </h3>
                <h4 className="text-lg font-extrabold text-amber-600 font-sans uppercase tracking-wider">
                  Consistency Badge Earned!
                </h4>
                <p className="text-sm text-slate-600 leading-relaxed font-sans font-medium px-4">
                  You logged in and solved math problems for <strong>3 consecutive days</strong>! Gigi is super proud of your mathematical focus! Keep up this amazing streak!
                </p>
              </div>

              {/* Reward stats summary */}
              <div className="bg-amber-50/50 rounded-2xl p-4 border border-amber-100 grid grid-cols-2 gap-3 text-xs font-bold font-sans text-amber-950">
                <div className="text-center border-r border-amber-100">
                  <p className="text-gray-400 uppercase text-[10px] tracking-wider mb-0.5">Consecutive Practice</p>
                  <p className="text-lg text-amber-800">3 Days 🔥</p>
                </div>
                <div className="text-center">
                  <p className="text-gray-400 uppercase text-[10px] tracking-wider mb-0.5">Owl Coach Approved</p>
                  <p className="text-lg text-emerald-600">Yes! 🦉</p>
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={() => setShowBadgeUnlockModal(false)}
                className="w-full bg-amber-500 hover:bg-amber-600 active:scale-95 text-white font-black py-3.5 px-6 rounded-2xl shadow-md border-b-4 border-amber-700 hover:border-amber-800 transition-all cursor-pointer font-sans text-sm tracking-wide"
                id="btn-close-badge-unlock"
              >
                Wonderful! Let's Keep Learning! ✨
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
