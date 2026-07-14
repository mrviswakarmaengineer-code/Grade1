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
  BookOpen,
  Volume2,
  VolumeX
} from "lucide-react";

// Import sound utilities
import { 
  playSuccessSound, 
  playFanfareSound, 
  playBubblePopSound, 
  getSoundEnabled, 
  setSoundEnabled 
} from "./lib/audio";

// Import custom game & learning components
import CountingGame from "./components/CountingGame";
import AdditionGame from "./components/AdditionGame";
import MoneyGame from "./components/MoneyGame";
import ShapesGame from "./components/ShapesGame";
import MeasurementTimeGame from "./components/MeasurementTimeGame";
import PatternsGame from "./components/PatternsGame";
import TablesGame from "./components/TablesGame";
import DataHandlingGame from "./components/DataHandlingGame";
import WorksheetGenerator from "./components/WorksheetGenerator";
import StreakPanel from "./components/StreakPanel";
import EvsSubject from "./components/EvsSubject";
import EnglishSubject from "./components/EnglishSubject";
import TeluguSubject from "./components/TeluguSubject";
import HindiSubject from "./components/HindiSubject";
import { StreakData } from "./types";

type ViewTab = "lessons" | "games" | "worksheets";
type GameTopic = "numbers" | "addition" | "subtraction" | "money" | "shapes" | "time" | "compare" | "patterns" | "tables" | "data";
type SubjectType = "MATHS" | "EVS" | "ENGLISH" | "TELUGU" | "HINDI";

export default function App() {
  const [activeSubject, setActiveSubject] = useState<SubjectType | null>(null);
  const [activeTab, setActiveTab] = useState<ViewTab>("lessons");
  const [activeGame, setActiveGame] = useState<GameTopic | null>(null);
  const [activeEvsTopic, setActiveEvsTopic] = useState<"plant" | "sink-float" | "food-sort" | "states-of-matter" | "senses" | "quiz" | null>(null);
  
  // High score tracking state
  const [cumulativeScore, setCumulativeScore] = useState(0);

  // Sound effects toggle state
  const [audioEnabled, setAudioEnabled] = useState(true);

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
    
    // Set audio toggle state
    setAudioEnabled(getSoundEnabled());
    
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
        // Play triumphant fanfare for Grade 1 children to celebrate!
        playFanfareSound();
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

  const toggleAudio = () => {
    const newValue = !audioEnabled;
    setAudioEnabled(newValue);
    setSoundEnabled(newValue);
    if (newValue) {
      // Play a quick cheerful test sound to confirm unmuting
      playSuccessSound();
    }
  };

  // Sound-like toggle or animation trigger on score update
  const handleScoreUpdate = (newScore: number) => {
    setCumulativeScore(prev => {
      const updated = prev + 10;
      localStorage.setItem("icse_math_cumulative_score", String(updated));
      return updated;
    });
    // Play delightful synthesized chime!
    playSuccessSound();
    handleProblemSolved(); // Reward daily consistency
  };

  const handleResetScoreOnly = () => {
    setCumulativeScore(0);
    localStorage.setItem("icse_math_cumulative_score", "0");
  };

  const gameModules = [
    { id: "numbers" as GameTopic, title: "Counting", emoji: "🌳", color: "bg-amber-100 hover:bg-amber-200 text-amber-900 border-amber-300" },
    { id: "addition" as GameTopic, title: "Addition", emoji: "➕", color: "bg-sky-100 hover:bg-sky-200 text-sky-900 border-sky-300" },
    { id: "subtraction" as GameTopic, title: "Subtraction", emoji: "➖", color: "bg-rose-100 hover:bg-rose-200 text-rose-900 border-rose-300" },
    { id: "money" as GameTopic, title: "Sweet Shop", emoji: "🪙", color: "bg-emerald-100 hover:bg-emerald-200 text-emerald-900 border-emerald-300" },
    { id: "shapes" as GameTopic, title: "Shapes", emoji: "🧩", color: "bg-purple-100 hover:bg-purple-200 text-purple-900 border-purple-300" },
    { id: "time" as GameTopic, title: "Clock", emoji: "⏰", color: "bg-rose-100 hover:bg-rose-200 text-rose-900 border-rose-300" },
    { id: "compare" as GameTopic, title: "Compare", emoji: "⚖️", color: "bg-indigo-100 hover:bg-indigo-200 text-indigo-900 border-indigo-300" },
    { id: "patterns" as GameTopic, title: "Patterns", emoji: "🪄", color: "bg-pink-100 hover:bg-pink-200 text-pink-900 border-pink-300" },
    { id: "tables" as GameTopic, title: "Tables 1-5", emoji: "🧁", color: "bg-amber-100 hover:bg-amber-200 text-amber-900 border-amber-300" },
    { id: "data" as GameTopic, title: "Data Zoo", emoji: "📊", color: "bg-emerald-100 hover:bg-emerald-200 text-emerald-900 border-emerald-300" }
  ];

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-gray-800 flex flex-col font-sans" id="app-root-container">
      {/* Decorative top-wave bar */}
      <div className="h-2 bg-gradient-to-r from-amber-400 via-sky-400 to-emerald-400" />

      {/* Primary Header */}
      {activeSubject === null && (
        <header className="bg-white border-b-2 border-gray-100 py-4 px-4 sm:px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Branding & Logo */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-amber-400 rounded-2xl flex items-center justify-center text-3xl shadow-sm border-b-4 border-amber-600">
              🦉
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
                <span>Sidharth's School</span>
                <span className="text-[10px] sm:text-xs bg-sky-100 text-sky-800 font-bold px-2 py-0.5 rounded-full border border-sky-300">Grade 1</span>
              </h1>
              <p className="text-[10px] sm:text-xs text-gray-500 font-medium">Interactive Mathematics Learning Suite</p>
            </div>
          </div>

          {/* Global Score Panel & Streaks */}
          <div className="flex flex-wrap items-center justify-center md:justify-end gap-2 sm:gap-3 w-full md:w-auto">
            {streakData.streakCount > 0 && (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="bg-orange-50 border border-orange-200 text-orange-700 px-3 py-1.5 sm:py-2 rounded-2xl flex items-center gap-1 sm:gap-1.5 text-[11px] sm:text-xs font-bold shadow-xs"
                id="header-streak-badge"
              >
                <Flame className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-orange-500 text-orange-500 animate-pulse" />
                <span>{streakData.streakCount} Day Streak!</span>
              </motion.div>
            )}

            {streakData.badgeEarned && (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: [1, 1.05, 1], opacity: 1 }}
                transition={{ repeat: Infinity, duration: 4, repeatType: "reverse" }}
                className="bg-amber-100 border border-amber-300 text-amber-900 px-3 py-1.5 sm:py-2 rounded-2xl flex items-center gap-1 sm:gap-1.5 text-[11px] sm:text-xs font-black shadow-xs"
                title="Unlocked Consistency Badge! 🏆"
                id="header-consistency-badge"
              >
                <span>🏅</span>
                <span>Consistency Champ</span>
              </motion.div>
            )}

            {/* Sound Toggler */}
            <button
              onClick={toggleAudio}
              className={`px-3 sm:px-4 py-2 sm:py-2.5 rounded-2xl flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-black border-b-4 transition-all cursor-pointer shadow-xs active:scale-95 ${
                audioEnabled
                  ? "bg-emerald-50 text-emerald-800 border-emerald-300 hover:bg-emerald-100"
                  : "bg-gray-100 text-gray-500 border-gray-300 hover:bg-gray-200"
              }`}
              title={audioEnabled ? "Mute Sounds" : "Unmute Sounds"}
              id="sound-toggler-btn"
            >
              {audioEnabled ? (
                <>
                  <Volume2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600 animate-pulse" />
                  <span className="inline">Sounds: ON</span>
                </>
              ) : (
                <>
                  <VolumeX className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-400" />
                  <span className="inline">Sounds: MUTED</span>
                </>
              )}
            </button>

            <motion.div 
              key={cumulativeScore}
              initial={{ scale: 0.8 }}
              animate={{ scale: [1, 1.15, 1] }}
              className="bg-amber-400 border-b-4 border-amber-600 px-4 sm:px-5 py-2 sm:py-2.5 rounded-2xl flex items-center gap-1.5 sm:gap-2 text-slate-950 font-black text-xs sm:text-sm shadow-sm"
            >
              <Trophy className="w-4 h-4 sm:w-5 sm:h-5 fill-yellow-600 text-yellow-600" />
              <span>Stars: {cumulativeScore}</span>
            </motion.div>
          </div>
        </header>
      )}

      {/* Main Content Dashboard */}
      <main className="flex-1 p-4 sm:p-6 md:p-12 max-w-7xl mx-auto w-full">
        {activeSubject === null ? (
          /* Home Screen: Shows only the beautiful subject selector cards */
          <div className="space-y-10 py-6 sm:py-10 max-w-5xl mx-auto" id="home-subject-selector">
            <div className="text-center space-y-3">
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="inline-block bg-amber-100 text-amber-800 font-extrabold px-4 py-1.5 rounded-full border border-amber-300 text-xs tracking-wider uppercase font-sans shadow-xs"
              >
                🎒 Grade 1 Learning Suite
              </motion.div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
                Welcome to <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 via-sky-500 to-emerald-500">Sidharth's School</span>!
              </h2>
              <p className="text-sm sm:text-base text-gray-500 max-w-lg mx-auto font-semibold font-sans">
                Choose a subject below to start your learning journey!
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 sm:gap-6 pt-4">
              {[
                { id: "MATHS", label: "MATHS", emoji: "📐", description: "Learn Counting, Addition, Shapes & Clock Reading", color: "from-amber-400 via-amber-500 to-amber-600", border: "border-amber-300 hover:border-amber-400", bgHover: "hover:bg-amber-50/40", shadow: "shadow-amber-200/50", badge: "Numbers & Logic" },
                { id: "EVS", label: "EVS", emoji: "🌿", description: "Discover Plants, Animals, Body Care & Habits", color: "from-emerald-400 via-emerald-500 to-emerald-600", border: "border-emerald-300 hover:border-emerald-400", bgHover: "hover:bg-emerald-50/40", shadow: "shadow-emerald-200/50", badge: "Our Environment" },
                { id: "ENGLISH", label: "ENGLISH", emoji: "📖", description: "Master Nouns, Rhymes, Vowels & Opposites", color: "from-sky-400 via-sky-500 to-sky-600", border: "border-sky-300 hover:border-sky-400", bgHover: "hover:bg-sky-50/40", shadow: "shadow-sky-200/50", badge: "Grammar & Words" },
                { id: "TELUGU", label: "TELUGU", emoji: "🌸", description: "Learn అచ్చులు, Words & Basic Vocabulary", color: "from-orange-400 via-orange-500 to-orange-600", border: "border-orange-300 hover:border-orange-400", bgHover: "hover:bg-orange-50/40", shadow: "shadow-orange-200/50", badge: "తెలుగు భాష" },
                { id: "HINDI", label: "HINDI", emoji: "🍎", description: "Practice स्वर (Vowels) & Easy Word Meanings", color: "from-rose-400 via-rose-500 to-rose-600", border: "border-rose-300 hover:border-rose-400", bgHover: "hover:bg-rose-50/40", shadow: "shadow-rose-200/50", badge: "हिंदी स्वर ज्ञान" },
              ].map((subj) => (
                <motion.button
                  key={subj.id}
                  whileHover={{ scale: 1.05, y: -4 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setActiveSubject(subj.id as SubjectType);
                    setActiveGame(null);
                  }}
                  className={`relative flex flex-col items-center text-center p-6 bg-white rounded-3xl border-4 border-b-8 ${subj.border} ${subj.bgHover} cursor-pointer transition-all ${subj.shadow} shadow-lg`}
                  id={`home-subject-card-${subj.id.toLowerCase()}`}
                >
                  <span className="absolute -top-3.5 px-3 py-1 bg-slate-900 text-white font-extrabold text-[9px] rounded-full uppercase tracking-wider font-mono shadow-xs border">
                    {subj.badge}
                  </span>

                  {/* Subject Badge/Emoji Icon */}
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${subj.color} flex items-center justify-center text-4xl text-white shadow-md border-b-4 border-black/10 mt-2 mb-4`}>
                    {subj.emoji}
                  </div>
                  
                  <h3 className="text-xl font-black tracking-tight text-slate-800 font-sans uppercase">
                    {subj.label}
                  </h3>
                  
                  <p className="text-xs text-gray-400 mt-2 font-bold leading-relaxed font-sans flex-1">
                    {subj.description}
                  </p>

                  <div className="mt-5 flex items-center gap-1.5 text-xs font-black text-slate-700 bg-slate-50 border border-slate-200/60 px-3 py-1.5 rounded-xl uppercase font-sans">
                    <span>Enter Subject</span>
                    <span>→</span>
                  </div>
                </motion.button>
              ))}
            </div>

            {/* Quick motivator badge from Sidharth */}
            <div className="bg-white border-2 border-slate-100 rounded-3xl p-5 shadow-sm text-center max-w-lg mx-auto flex items-center gap-4">
              <div className="text-4xl bg-amber-100 p-2.5 rounded-2xl border-2 border-amber-300">🦉</div>
              <p className="text-xs text-slate-600 font-sans font-semibold text-left leading-relaxed">
                <strong>Sidharth the Owl says:</strong> "Practice everyday, earn lovely high scores, and unlock consistency badges! Which subject would you like to explore first?"
              </p>
            </div>
          </div>
        ) : (
          /* Subject active view: Full width layout */
          <div className="w-full space-y-6">
            {/* Left/Main Column: Learning Tabs and Content Games */}
            <section className="w-full space-y-6">
              
              {/* Back Navigation Bar */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-white p-3.5 rounded-2xl border-2 border-gray-100 shadow-xs">
                <button
                  onClick={() => {
                    if (activeSubject === "MATHS" && activeGame !== null) {
                      setActiveGame(null);
                    } else if (activeSubject === "EVS" && activeEvsTopic !== null) {
                      setActiveEvsTopic(null);
                    } else {
                      setActiveSubject(null);
                      setActiveGame(null);
                      setActiveEvsTopic(null);
                    }
                  }}
                  className="flex items-center gap-2 px-4.5 py-2 rounded-xl text-xs font-black text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-200 border-b-4 active:scale-95 transition-all cursor-pointer font-sans"
                  id="btn-back-to-home"
                >
                  <span>←</span>
                  <span>{
                    activeSubject === "MATHS" && activeGame !== null 
                      ? "Back to Maths Topics" 
                      : activeSubject === "EVS" && activeEvsTopic !== null
                      ? "Back to Science Topics"
                      : "Back to Home Screen"
                  }</span>
                </button>
              </div>

              <AnimatePresence mode="wait">
                {activeSubject === "MATHS" && (
                  <motion.div
                    key="maths-subject-view"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="space-y-6"
                  >
                    {/* Unified Topics Menu (Only visible when no topic is selected yet) */}
                    {activeGame === null && (
                      <div className="space-y-3 bg-white p-5 rounded-3xl border-2 border-amber-100 shadow-xs">
                        <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest font-mono">Select a Maths Topic:</h3>
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-10 gap-2 sm:gap-3">
                          {gameModules.map((module) => {
                            const isActive = activeGame === module.id;
                            return (
                              <button
                                key={module.id}
                                onClick={() => {
                                  setActiveGame(module.id);
                                }}
                                className={`py-4 px-3 rounded-2xl font-black text-xs sm:text-sm md:text-base flex flex-col items-center justify-center gap-2 transition-all cursor-pointer text-center border-b-4 ${
                                  isActive
                                    ? "bg-slate-800 text-white border-slate-950 shadow-md scale-[1.03]"
                                    : `${module.color}`
                                }`}
                                id={`btn-select-game-${module.id}`}
                              >
                                <span className="text-2xl sm:text-3xl shrink-0">{module.emoji}</span>
                                <span className="leading-tight tracking-tight font-sans font-black">{module.title}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Topic Content Display */}
                    {activeGame !== null && (
                      <div className="pt-2">
                        <AnimatePresence mode="wait">
                          {activeGame === "numbers" && (
                            <motion.div
                              key="game-numbers"
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0 }}
                            >
                              <CountingGame onScoreUpdate={handleScoreUpdate} />
                            </motion.div>
                          )}

                          {activeGame === "addition" && (
                            <motion.div
                              key="game-addition"
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0 }}
                            >
                              <AdditionGame onScoreUpdate={handleScoreUpdate} mode="addition" />
                            </motion.div>
                          )}

                          {activeGame === "subtraction" && (
                            <motion.div
                              key="game-subtraction"
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0 }}
                            >
                              <AdditionGame onScoreUpdate={handleScoreUpdate} mode="subtraction" />
                            </motion.div>
                          )}

                        {activeGame === "money" && (
                          <motion.div
                            key="game-money"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                          >
                            <MoneyGame onScoreUpdate={handleScoreUpdate} />
                          </motion.div>
                        )}

                        {activeGame === "shapes" && (
                          <motion.div
                            key="game-shapes"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                          >
                            <ShapesGame onScoreUpdate={handleScoreUpdate} />
                          </motion.div>
                        )}

                        {activeGame === "time" && (
                          <motion.div
                            key="game-time"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                          >
                            <MeasurementTimeGame onScoreUpdate={handleScoreUpdate} initialMode="time" />
                          </motion.div>
                        )}

                        {activeGame === "compare" && (
                          <motion.div
                            key="game-compare"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                          >
                            <MeasurementTimeGame onScoreUpdate={handleScoreUpdate} initialMode="measurement" />
                          </motion.div>
                        )}

                        {activeGame === "patterns" && (
                          <motion.div
                            key="game-patterns"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                          >
                            <PatternsGame onScoreUpdate={handleScoreUpdate} />
                          </motion.div>
                        )}

                        {activeGame === "tables" && (
                          <motion.div
                            key="game-tables"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                          >
                            <TablesGame onScoreUpdate={handleScoreUpdate} />
                          </motion.div>
                        )}

                        {activeGame === "data" && (
                          <motion.div
                            key="game-data"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                          >
                            <DataHandlingGame onScoreUpdate={handleScoreUpdate} />
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  )}
                </motion.div>
              )}

                {activeSubject === "EVS" && (
                  <motion.div
                    key="evs-subject-view"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                  >
                    <EvsSubject 
                      onScoreUpdate={handleScoreUpdate} 
                      activeTopic={activeEvsTopic}
                      setActiveTopic={setActiveEvsTopic}
                    />
                  </motion.div>
                )}

                {activeSubject === "ENGLISH" && (
                  <motion.div
                    key="english-subject-view"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                  >
                    <EnglishSubject onScoreUpdate={handleScoreUpdate} />
                  </motion.div>
                )}

                {activeSubject === "TELUGU" && (
                  <motion.div
                    key="telugu-subject-view"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                  >
                    <TeluguSubject onScoreUpdate={handleScoreUpdate} />
                  </motion.div>
                )}

                {activeSubject === "HINDI" && (
                  <motion.div
                    key="hindi-subject-view"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                  >
                    <HindiSubject onScoreUpdate={handleScoreUpdate} />
                  </motion.div>
                )}
              </AnimatePresence>
            </section>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 py-6 text-center text-xs text-gray-400 font-sans mt-auto">
        <p>🦉 ICSE Grade 1 Active Mathematics Learning Suite • Supervised by Sidharth the Math Owl</p>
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
                  You logged in and solved math problems for <strong>3 consecutive days</strong>! Sidharth is super proud of your mathematical focus! Keep up this amazing streak!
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
