import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, Sparkles, MessageCircle, RefreshCw, HelpCircle, User, BrainCircuit } from "lucide-react";
import { ChatMessage } from "../types";

const SUGGESTED_QUESTIONS = [
  "Why is 10 bigger than 5?",
  "Help me with 6 + 3!",
  "Tell me a story about Indian Rupees!",
  "How do I count Tens and Ones?",
  "What is the difference between a circle and a sphere?"
];

export default function GigiCoach() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "model",
      text: "Hoo-hoo! Hello there, little math champion! 🦉 I am Sidharth, your friendly math coach! Ask me any question, or tap one of the colorful buttons below, and we can solve it together!",
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // Auto-scroll to bottom of chat
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: Math.random().toString(),
      role: "user",
      text: textToSend,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputValue("");
    setLoading(true);

    try {
      // Map chat history to send to server. Limit history to last 6 messages.
      const historyPayload = messages.slice(-6).map(m => ({
        role: m.role,
        text: m.text
      }));

      const res = await fetch("/api/coach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: textToSend,
          history: historyPayload
        })
      });

      const data = await res.json();
      
      if (res.ok) {
        const gigiMsg: ChatMessage = {
          id: Math.random().toString(),
          role: "model",
          text: data.text,
          timestamp: new Date()
        };
        setMessages(prev => [...prev, gigiMsg]);
      } else {
        throw new Error(data.error || "Sidharth is taking a little rest.");
      }
    } catch (err: any) {
      const errorMsg: ChatMessage = {
        id: Math.random().toString(),
        role: "model",
        text: "Hoo-hoo! My math feathers got a bit tangled. Can you ask me that again? " + err.message,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  const handleResetChat = () => {
    setMessages([
      {
        id: "welcome",
        role: "model",
        text: "Hoo-hoo! Fresh start! What math adventure shall we go on today, my clever friend? Ask me anything!",
        timestamp: new Date()
      }
    ]);
  };

  return (
    <div className="bg-gradient-to-b from-amber-50 to-orange-50 rounded-3xl border-4 border-amber-300 shadow-xl overflow-hidden flex flex-col h-[520px]" id="sidharth-coach-container">
      {/* Sidharth Header */}
      <div className="bg-amber-400 p-4 border-b-4 border-amber-500 flex items-center justify-between shadow-md">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-3xl shadow-md animate-bounce border-2 border-amber-300">
            🦉
          </div>
          <div>
            <h3 className="font-black text-amber-950 font-sans flex items-center gap-1.5">
              <span>Sidharth the Math Owl</span>
              <span className="bg-amber-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">AI Coach</span>
            </h3>
            <p className="text-xs text-amber-900/80 font-bold font-sans">Always ready to guide, never spoils the answer! 🌟</p>
          </div>
        </div>
        
        <button
          onClick={handleResetChat}
          className="p-2 bg-amber-500 hover:bg-amber-600 rounded-full text-white shadow-sm border border-amber-600 cursor-pointer transition-colors"
          title="Reset Conversation"
          id="btn-sidharth-reset"
        >
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>

      {/* Message Screen */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => {
          const isUser = msg.role === "user";
          return (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className={`flex gap-2.5 max-w-[85%] ${isUser ? "ml-auto flex-row-reverse" : "mr-auto"}`}
            >
              {/* Avatar indicator */}
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm shadow-sm border shrink-0 ${
                isUser ? "bg-amber-100 border-amber-300 text-amber-800" : "bg-white border-amber-200 text-amber-600"
              }`}>
                {isUser ? <User className="w-4 h-4" /> : "🦉"}
              </div>

              {/* Message bubble */}
              <div className={`p-3.5 rounded-2xl shadow-sm border leading-relaxed font-sans text-sm ${
                isUser 
                  ? "bg-amber-500 text-white border-amber-600 rounded-tr-none" 
                  : "bg-white text-gray-800 border-amber-100 rounded-tl-none font-medium"
              }`}>
                {msg.text}
              </div>
            </motion.div>
          );
        })}

        {/* Loading Bubble */}
        {loading && (
          <div className="flex gap-2.5 max-w-[80%] mr-auto">
            <div className="w-8 h-8 rounded-full bg-white border border-amber-200 flex items-center justify-center text-sm shadow-sm">
              🦉
            </div>
            <div className="p-3.5 rounded-2xl bg-white text-gray-500 border border-amber-100 rounded-tl-none font-sans text-sm flex items-center gap-2">
              <span className="animate-bounce">●</span>
              <span className="animate-bounce [animation-delay:0.2s]">●</span>
              <span className="animate-bounce [animation-delay:0.4s]">●</span>
              <span className="text-xs font-semibold text-amber-600 italic font-sans">Sidharth is checking his scroll...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Bottom Suggested Prompts Row */}
      {messages.length === 1 && (
        <div className="px-4 py-2 bg-amber-50/80 border-t border-amber-200/50">
          <p className="text-[10px] font-black uppercase text-amber-800/60 tracking-wider mb-1.5 flex items-center gap-1 font-mono">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Tap to Ask Sidharth:</span>
          </p>
          <div className="flex flex-wrap gap-1.5 max-h-[85px] overflow-y-auto pb-1">
            {SUGGESTED_QUESTIONS.map((question, i) => (
              <button
                key={i}
                onClick={() => handleSendMessage(question)}
                disabled={loading}
                className="text-[11px] font-bold text-amber-900 bg-white hover:bg-amber-100 border border-amber-200 px-2.5 py-1.5 rounded-full transition-all cursor-pointer whitespace-nowrap shadow-xs font-sans"
                id={`btn-sidharth-prompt-${i}`}
              >
                {question}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Form Input Footer */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage(inputValue);
        }}
        className="p-3 bg-white border-t border-amber-100 flex gap-2 items-center"
      >
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          disabled={loading}
          placeholder="Type your question for Coach Sidharth here..."
          className="flex-1 border border-gray-200 focus:border-amber-400 focus:ring-1 focus:ring-amber-400 outline-none rounded-xl px-4 py-2.5 text-sm font-sans"
        />
        <button
          type="submit"
          disabled={!inputValue.trim() || loading}
          className={`p-2.5 rounded-xl text-white shadow flex items-center justify-center cursor-pointer transition-all ${
            inputValue.trim() && !loading
              ? "bg-amber-500 hover:bg-amber-600 active:scale-95"
              : "bg-gray-200 text-gray-400 cursor-not-allowed shadow-none"
          }`}
          id="btn-sidharth-send"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
