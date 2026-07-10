import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Flame, 
  Award, 
  CheckCircle2, 
  Circle, 
  HelpCircle, 
  Wrench, 
  RotateCcw, 
  TrendingUp,
  Calendar,
  Sparkles,
  Lock
} from "lucide-react";
import { StreakData } from "../types";

interface StreakPanelProps {
  streakData: StreakData;
  setStreakData: React.Dispatch<React.SetStateAction<StreakData>>;
  resetScore: () => void;
  triggerUnlockModal: () => void;
}

export default function StreakPanel({ 
  streakData, 
  setStreakData, 
  resetScore,
  triggerUnlockModal 
}: StreakPanelProps) {
  const [showSandbox, setShowSandbox] = useState(false);

  const getLocalDateString = (d: Date = new Date()) => {
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  // Sandbox simulation actions
  const simulateDay = (dayNum: number) => {
    const todayStr = getLocalDateString();
    const wasBadgeEarned = streakData.badgeEarned;
    const isNowEarned = wasBadgeEarned || dayNum >= 3;

    const updated: StreakData = {
      streakCount: dayNum,
      lastSolvedDate: todayStr,
      solvedToday: true,
      badgeEarned: isNowEarned
    };

    localStorage.setItem("icse_math_streak", JSON.stringify(updated));
    setStreakData(updated);

    if (isNowEarned && !wasBadgeEarned) {
      triggerUnlockModal();
    }
  };

  const simulateBreakStreak = () => {
    // Set last solved date to 2 days ago to simulate a missed day
    const missedDate = new Date();
    missedDate.setDate(missedDate.getDate() - 2);
    const missedStr = getLocalDateString(missedDate);

    const updated: StreakData = {
      streakCount: 0,
      lastSolvedDate: missedStr,
      solvedToday: false,
      badgeEarned: streakData.badgeEarned // user keeps the earned badge permanently once unlocked
    };

    localStorage.setItem("icse_math_streak", JSON.stringify(updated));
    setStreakData(updated);
  };

  const handleResetAll = () => {
    const updated: StreakData = {
      streakCount: 0,
      lastSolvedDate: null,
      solvedToday: false,
      badgeEarned: false
    };
    localStorage.setItem("icse_math_streak", JSON.stringify(updated));
    localStorage.setItem("icse_math_cumulative_score", "0");
    setStreakData(updated);
    resetScore();
  };

  return (
    <div className="bg-white border-2 border-gray-100 rounded-3xl p-5 shadow-sm space-y-5" id="streak-panel-card">
      {/* Title Header */}
      <div className="flex items-center justify-between border-b border-gray-100 pb-3">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 bg-orange-100 rounded-xl flex items-center justify-center text-orange-600">
            <Flame className="w-5 h-5 fill-orange-500 text-orange-500 animate-pulse" />
          </div>
          <div>
            <h4 className="font-bold text-slate-800 text-sm font-sans">Daily Streak Tracker</h4>
            <p className="text-[11px] text-gray-400 font-medium font-sans">Solve math daily to win badges!</p>
          </div>
        </div>
        
        {/* Streak Count Badge */}
        <div className="bg-orange-50 border border-orange-200 px-3 py-1 rounded-full flex items-center gap-1">
          <Flame className="w-4 h-4 fill-orange-500 text-orange-500" />
          <span className="text-xs font-black text-orange-700 font-sans">{streakData.streakCount} Day{streakData.streakCount !== 1 ? 's' : ''}</span>
        </div>
      </div>

      {/* Visual Progress Banner */}
      <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-100 rounded-2xl p-4 text-center relative overflow-hidden">
        {/* Decorative ambient star in background */}
        <div className="absolute right-2 top-2 text-amber-200/40 text-3xl select-none pointer-events-none">⭐</div>
        
        <p className="text-xs font-bold text-amber-800 font-sans uppercase tracking-wider mb-1">Current Streak</p>
        <div className="flex items-center justify-center gap-1.5 my-1">
          <span className="text-4xl font-black text-amber-950 font-sans">{streakData.streakCount}</span>
          <span className="text-xl">🔥</span>
        </div>
        
        <p className="text-xs text-amber-900/70 font-sans font-semibold mt-1">
          {streakData.solvedToday 
            ? "Wonderful! You kept your streak safe for today! 🎉" 
            : "Solve at least 1 math problem today to secure your streak! 🦉"}
        </p>
      </div>

      {/* Daily Checklist */}
      <div className="space-y-2.5">
        <h5 className="text-[11px] font-black text-gray-400 uppercase tracking-widest font-mono">Today's Goals:</h5>
        
        {/* Step 1: Logged In */}
        <div className="flex items-center justify-between p-2.5 bg-gray-50/50 rounded-xl border border-gray-100 text-xs font-sans">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-500 fill-emerald-100" />
            <span className="font-bold text-slate-700">Log in to Math Club</span>
          </div>
          <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full">DONE ✅</span>
        </div>

        {/* Step 2: Solve 1 Math Problem */}
        <div className={`flex items-center justify-between p-2.5 rounded-xl border text-xs font-sans transition-all ${
          streakData.solvedToday 
            ? "bg-emerald-50/40 border-emerald-100" 
            : "bg-amber-50/30 border-amber-100/50"
        }`}>
          <div className="flex items-center gap-2">
            {streakData.solvedToday ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-500 fill-emerald-100" />
            ) : (
              <Circle className="w-4 h-4 text-amber-500" />
            )}
            <span className={`font-bold ${streakData.solvedToday ? "text-slate-700 line-through opacity-70" : "text-slate-800"}`}>
              Solve 1 math problem today
            </span>
          </div>
          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
            streakData.solvedToday 
              ? "bg-emerald-100 text-emerald-800" 
              : "bg-amber-100 text-amber-800"
          }`}>
            {streakData.solvedToday ? "SOLVED! 🏆" : "PENDING ⏰"}
          </span>
        </div>
      </div>

      {/* Consistency Badge Section */}
      <div className="border-t border-gray-100 pt-4 space-y-3">
        <div className="flex items-center gap-1.5">
          <Award className="w-4 h-4 text-amber-500" />
          <h5 className="text-xs font-black text-slate-800 uppercase tracking-wider font-sans">My Consistency Badges</h5>
        </div>

        {/* The Awarded Badge */}
        <div className={`p-3.5 rounded-2xl border flex items-center gap-3 transition-all ${
          streakData.badgeEarned 
            ? "bg-gradient-to-br from-amber-50 to-yellow-50 border-amber-300 shadow-sm" 
            : "bg-gray-50/50 border-gray-200/70"
        }`}>
          {/* Badge Icon (Gold Sphere / Shield) */}
          <div className="relative shrink-0">
            <motion.div
              animate={streakData.badgeEarned ? { 
                scale: [1, 1.05, 1],
                rotate: [0, 2, -2, 0]
              } : {}}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className={`w-14 h-14 rounded-full flex items-center justify-center text-3xl shadow-md border-2 ${
                streakData.badgeEarned 
                  ? "bg-gradient-to-b from-yellow-300 via-amber-400 to-amber-500 border-yellow-200" 
                  : "bg-gray-200 border-gray-300 grayscale opacity-40"
              }`}
            >
              🏅
              {/* Star sparkles inside badge */}
              {streakData.badgeEarned && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <Sparkles className="w-10 h-10 text-white/50 animate-pulse" />
                </div>
              )}
            </motion.div>
            
            {/* Lock Overlay if locked */}
            {!streakData.badgeEarned && (
              <div className="absolute -bottom-1 -right-1 bg-gray-400 border border-white text-white p-1 rounded-full shadow-xs">
                <Lock className="w-2.5 h-2.5" />
              </div>
            )}
          </div>

          {/* Badge Info */}
          <div className="space-y-0.5">
            <div className="flex items-center gap-1">
              <span className={`font-black text-xs font-sans ${
                streakData.badgeEarned ? "text-amber-950" : "text-gray-500"
              }`}>
                Consistency Badge
              </span>
              {streakData.badgeEarned && (
                <span className="bg-amber-500 text-white text-[9px] font-bold px-1.5 py-0.2 rounded-full uppercase tracking-wider">UNLOCKED</span>
              )}
            </div>
            <p className="text-[11px] text-gray-500 leading-normal font-sans font-medium">
              {streakData.badgeEarned 
                ? "Excellent job! You are recognized as a daily mathematics champ! 🏆" 
                : "Earned by keeping a math practice streak of 3 consecutive days."}
            </p>
            
            {/* Quick streak progress indicator for badge */}
            {!streakData.badgeEarned && (
              <div className="mt-1.5 space-y-1">
                <div className="flex justify-between text-[10px] font-bold text-gray-400 font-mono">
                  <span>Streak Progress</span>
                  <span>{Math.min(3, streakData.streakCount)} / 3 Days</span>
                </div>
                <div className="h-1.5 w-full bg-gray-200 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-amber-400 rounded-full transition-all duration-500"
                    style={{ width: `${Math.min(100, (streakData.streakCount / 3) * 100)}%` }}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Collapsible Sandbox Control */}
      <div className="border-t border-gray-100 pt-3">
        <button
          onClick={() => setShowSandbox(!showSandbox)}
          className="w-full flex items-center justify-between text-[11px] font-black uppercase text-slate-400 tracking-wider font-mono hover:text-slate-600 cursor-pointer p-1"
          id="btn-sandbox-toggle"
        >
          <span className="flex items-center gap-1">
            <Wrench className="w-3.5 h-3.5" />
            <span>Sandbox Simulator</span>
          </span>
          <span>{showSandbox ? "[-]" : "[+]"}</span>
        </button>

        <AnimatePresence>
          {showSandbox && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden space-y-2 pt-2.5"
            >
              <p className="text-[10px] text-slate-500 font-medium leading-relaxed font-sans italic bg-slate-50 p-2 rounded-lg border border-slate-100">
                💡 Standard streaks are earned by practice across real dates. Use these buttons to simulate consecutive days immediately for verification.
              </p>
              
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  onClick={() => simulateDay(1)}
                  className="bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 font-bold py-1.5 px-2 rounded-lg text-[10px] cursor-pointer transition-colors text-left flex items-center gap-1"
                  id="sandbox-btn-day1"
                >
                  <span>🌱</span> Day 1 (1-Day Streak)
                </button>
                <button
                  onClick={() => simulateDay(2)}
                  className="bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 font-bold py-1.5 px-2 rounded-lg text-[10px] cursor-pointer transition-colors text-left flex items-center gap-1"
                  id="sandbox-btn-day2"
                >
                  <span>🌿</span> Day 2 (2-Day Streak)
                </button>
                <button
                  onClick={() => simulateDay(3)}
                  className="bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-900 font-bold py-1.5 px-2 rounded-lg text-[10px] cursor-pointer transition-colors text-left flex items-center gap-1 col-span-2"
                  id="sandbox-btn-day3"
                >
                  <span>🏆</span> Day 3 (Earns Consistency Badge!)
                </button>
                <button
                  onClick={simulateBreakStreak}
                  className="bg-rose-50 hover:bg-rose-100 border border-rose-100 text-rose-800 font-bold py-1.5 px-2 rounded-lg text-[10px] cursor-pointer transition-colors text-left flex items-center gap-1"
                  id="sandbox-btn-break"
                >
                  <span>⏰</span> Missed Yesterday (Break)
                </button>
                <button
                  onClick={handleResetAll}
                  className="bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold py-1.5 px-2 rounded-lg text-[10px] cursor-pointer transition-colors text-left flex items-center gap-1"
                  id="sandbox-btn-reset"
                >
                  <RotateCcw className="w-3 h-3 text-gray-500" />
                  Reset Stats
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
