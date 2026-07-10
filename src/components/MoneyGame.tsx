import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Star, RefreshCw, Sparkles, ShoppingBag, Plus, Trash2 } from "lucide-react";

interface MoneyGameProps {
  onScoreUpdate: (score: number) => void;
}

interface SweetItem {
  name: string;
  emoji: string;
  price: number;
}

const SWEETS_DATABASE: SweetItem[] = [
  { name: "Sweet Ladoo", emoji: "🧆", price: 6 },
  { name: "Crispy Samosa", emoji: "📐", price: 12 },
  { name: "Syrupy Jalebi", emoji: "🌀", price: 8 },
  { name: "Cool Kulfi Ice Cream", emoji: "🍦", price: 15 },
  { name: "Kaju Katli Barfi", emoji: "💎", price: 18 },
  { name: "Delicious Gulab Jamun", emoji: "🟤", price: 10 },
  { name: "Yummy Rasgulla", emoji: "⚪", price: 7 },
  { name: "Crunchy Murukku", emoji: "🍩", price: 14 }
];

interface CurrencyOption {
  value: number;
  label: string;
  type: "coin" | "note";
  color: string;
  size: string;
}

const CURRENCY_LIST: CurrencyOption[] = [
  { value: 1, label: "₹1", type: "coin", color: "bg-zinc-200 border-zinc-400 text-zinc-700", size: "w-12 h-12" },
  { value: 2, label: "₹2", type: "coin", color: "bg-yellow-100 border-yellow-300 text-yellow-800", size: "w-14 h-14" },
  { value: 5, label: "₹5", type: "coin", color: "bg-amber-100 border-amber-300 text-amber-800", size: "w-16 h-16" },
  { value: 10, label: "₹10", type: "coin", color: "bg-yellow-200 border-yellow-400 text-amber-900", size: "w-16 h-16 border-double border-4" },
  { value: 10, label: "₹10 Note", type: "note", color: "bg-orange-100 border-orange-300 text-orange-900 w-28 h-14", size: "" },
  { value: 20, label: "₹20 Note", type: "note", color: "bg-emerald-100 border-emerald-300 text-emerald-900 w-32 h-14", size: "" }
];

export default function MoneyGame({ onScoreUpdate }: MoneyGameProps) {
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);

  const [activeSweet, setActiveSweet] = useState<SweetItem>(SWEETS_DATABASE[0]);
  const [selectedCoins, setSelectedCoins] = useState<CurrencyOption[]>([]);
  const [paymentStatus, setPaymentStatus] = useState<"pending" | "correct" | "incorrect">("pending");
  const [feedback, setFeedback] = useState("Tap the Indian coins and notes to pay!");
  const [showSparkles, setShowSparkles] = useState(false);

  const initNewCustomer = () => {
    const randomIndex = Math.floor(Math.random() * SWEETS_DATABASE.length);
    setActiveSweet(SWEETS_DATABASE[randomIndex]);
    setSelectedCoins([]);
    setPaymentStatus("pending");
    setFeedback("Tap coins or notes to add them to your payment tray!");
  };

  useEffect(() => {
    initNewCustomer();
  }, []);

  const totalPaid = selectedCoins.reduce((sum, item) => sum + item.value, 0);

  const handleAddCurrency = (item: CurrencyOption) => {
    if (paymentStatus === "correct") return;
    
    // Prevent exceeding sensible limit
    if (totalPaid + item.value > activeSweet.price + 10) {
      setFeedback("That's too much money! Try to pay the exact amount!");
      return;
    }

    setSelectedCoins(prev => [...prev, item]);
    setFeedback(`Current Tray: ₹${totalPaid + item.value}. Keep adding until you reach ₹${activeSweet.price}!`);
  };

  const handleClearTray = () => {
    if (paymentStatus === "correct") return;
    setSelectedCoins([]);
    setFeedback("Tray cleared! Let's start paying again.");
  };

  const handleCheckPayment = () => {
    if (totalPaid === activeSweet.price) {
      setPaymentStatus("correct");
      setScore(prev => {
        const newScore = prev + 15;
        onScoreUpdate(newScore);
        return newScore;
      });
      setStreak(prev => prev + 1);
      setFeedback(`Hoo-hoo! Perfect payment! You bought a tasty ${activeSweet.name} for ₹${activeSweet.price}! Yum-yum! 🍬`);
      setShowSparkles(true);
      setTimeout(() => setShowSparkles(false), 1500);
    } else {
      setPaymentStatus("incorrect");
      setStreak(0);
      if (totalPaid > activeSweet.price) {
        setFeedback(`Oh, that's ₹${totalPaid}, which is more than the price ₹${activeSweet.price}. Let's remove some coins!`);
      } else {
        setFeedback(`Oh, that's ₹${totalPaid}, but we need ₹${activeSweet.price}. Let's add more coins!`);
      }
    }
  };

  return (
    <div className="bg-white rounded-3xl border-4 border-emerald-200 p-6 shadow-xl relative overflow-hidden" id="money-game-container">
      {/* Sparkles celebration */}
      <AnimatePresence>
        {showSparkles && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-emerald-500/10 pointer-events-none flex items-center justify-center z-10"
          >
            <div className="text-center">
              <Sparkles className="w-20 h-20 text-emerald-500 animate-bounce mx-auto" />
              <p className="text-emerald-700 font-bold text-2xl mt-2 animate-pulse font-sans">Splendid Pay! +15 Points</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b-2 border-emerald-100 pb-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-emerald-800 flex items-center gap-2 font-sans">
            <span className="text-3xl">🪙</span> Gigi's Sweet Shop
          </h2>
          <p className="text-sm text-gray-500 font-sans">ICSE Mathematics • Identifying Coins & Making Small Payments</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="bg-emerald-100 px-4 py-2 rounded-full font-bold text-emerald-900 text-sm flex items-center gap-1 font-sans">
            <Star className="w-4 h-4 fill-emerald-500 text-emerald-500" />
            <span>Score: {score}</span>
          </div>
          {streak > 0 && (
            <div className="bg-teal-100 px-3 py-1 rounded-full font-bold text-teal-700 text-xs animate-bounce font-sans">
              🔥 Streak: {streak}
            </div>
          )}
        </div>
      </div>

      {/* Main Sweet Counter Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* Left Side: Shop Sweet Item Display */}
        <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl border-2 border-amber-100 p-6 flex flex-col items-center justify-center text-center relative shadow-inner">
          <div className="absolute top-2 left-2 bg-amber-500 text-white text-xs font-extrabold px-3 py-1 rounded-full uppercase tracking-wider font-sans">
            🛒 SWEET TO BUY
          </div>
          <div className="text-7xl mb-3 animate-pulse">{activeSweet.emoji}</div>
          <h3 className="text-xl font-bold text-amber-900 font-sans">{activeSweet.name}</h3>
          
          <div className="mt-4 bg-white/80 border-2 border-amber-300 px-6 py-2 rounded-2xl flex items-center gap-2 shadow-sm">
            <span className="text-gray-500 text-sm font-semibold font-sans">Price:</span>
            <span className="text-2xl font-black text-amber-800 font-sans">₹{activeSweet.price}</span>
          </div>
        </div>

        {/* Right Side: The Cashier Tray */}
        <div className="bg-emerald-50/50 rounded-2xl border-2 border-dashed border-emerald-200 p-5 flex flex-col justify-between">
          <div>
            <h4 className="text-xs font-bold text-emerald-800 uppercase tracking-wider mb-2 font-mono flex items-center gap-1">
              <ShoppingBag className="w-4 h-4" />
              <span>YOUR PAYMENT TRAY</span>
            </h4>
            
            {/* Placed Coins */}
            <div className="flex flex-wrap gap-2 p-3 bg-white/70 rounded-xl min-h-[90px] items-center justify-center border border-emerald-100">
              <AnimatePresence>
                {selectedCoins.length === 0 ? (
                  <p className="text-gray-400 text-sm font-sans italic">Your tray is empty. Tap coins/notes to pay.</p>
                ) : (
                  selectedCoins.map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ scale: 0, y: -20 }}
                      animate={{ scale: 1, y: 0 }}
                      exit={{ scale: 0 }}
                      className={`flex items-center justify-center font-bold text-sm shadow-sm rounded-full ${
                        item.type === "coin" 
                          ? `${item.color} w-11 h-11 border-2 text-xs` 
                          : `${item.color} w-20 h-10 border border-dashed rounded text-xs`
                      }`}
                    >
                      {item.label}
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between">
            <div className="text-sm font-bold text-emerald-950 font-sans">
              Total Tray Value: <span className="text-xl font-extrabold text-emerald-800">₹{totalPaid}</span>
            </div>
            {selectedCoins.length > 0 && paymentStatus !== "correct" && (
              <button
                onClick={handleClearTray}
                className="text-xs text-red-500 hover:text-red-700 font-bold flex items-center gap-1 bg-red-50 px-2 py-1.5 rounded-lg border border-red-100 cursor-pointer"
                id="btn-money-clear"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear Tray</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Feedback Bar */}
      <div className="text-center py-2.5 px-4 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-900 font-bold mb-6 font-sans">
        {feedback}
      </div>

      {/* Available Indian Coins & Notes Panel */}
      <div className="space-y-4 mb-6">
        <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider font-mono">Select Coins and Notes:</h4>
        
        {/* Coins Row */}
        <div className="flex flex-wrap items-center justify-center gap-4 bg-gray-50/50 p-4 rounded-2xl border border-gray-100">
          {CURRENCY_LIST.map((item, i) => (
            <motion.button
              whileTap={{ scale: 0.9 }}
              key={i}
              onClick={() => handleAddCurrency(item)}
              disabled={paymentStatus === "correct"}
              className={`flex items-center justify-center font-black cursor-pointer shadow hover:shadow-md transition-all active:ring-2 active:ring-emerald-300 ${
                item.type === "coin" 
                  ? `${item.color} ${item.size} rounded-full`
                  : `${item.color} rounded border-2 p-2 flex flex-col justify-center`
              }`}
              id={`btn-currency-${i}`}
            >
              <div className="text-center font-sans">
                <div>{item.label}</div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Payment Action Buttons */}
      <div className="flex justify-center gap-3">
        {paymentStatus !== "correct" ? (
          <button
            onClick={handleCheckPayment}
            disabled={selectedCoins.length === 0}
            className={`font-sans font-bold px-8 py-3.5 rounded-full shadow transition-all cursor-pointer ${
              selectedCoins.length === 0 
                ? "bg-gray-200 text-gray-400 cursor-not-allowed" 
                : "bg-emerald-500 text-white hover:bg-emerald-600 shadow-emerald-500/10"
            }`}
            id="btn-money-check"
          >
            Check Sweets Payment!
          </button>
        ) : (
          <button
            onClick={initNewCustomer}
            className="flex items-center gap-2 bg-emerald-500 text-white hover:bg-emerald-600 font-bold px-8 py-3.5 rounded-full shadow-md shadow-emerald-500/20 transition-all font-sans cursor-pointer"
            id="btn-money-next"
          >
            <RefreshCw className="w-5 h-5" />
            <span>Next Sweet Customer!</span>
          </button>
        )}
      </div>
    </div>
  );
}
