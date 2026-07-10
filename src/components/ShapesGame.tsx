import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Star, RefreshCw, Sparkles, Shapes, Package, Grid } from "lucide-react";

interface ShapesGameProps {
  onScoreUpdate: (score: number) => void;
}

interface ShapeItem {
  name: string;
  type: "2D" | "3D";
  shapeName: "Circle" | "Triangle" | "Square" | "Rectangle" | "Sphere" | "Cone" | "Cylinder" | "Cube";
  realWorldExample: string;
  emoji: string;
  description: string;
}

const SHAPES_DATABASE: ShapeItem[] = [
  { name: "Football", type: "3D", shapeName: "Sphere", realWorldExample: "A bouncy football", emoji: "⚽", description: "It is round and can roll! It's a Sphere!" },
  { name: "Ice Cream Cone", type: "3D", shapeName: "Cone", realWorldExample: "A tasty waffle cone", emoji: "🍦", description: "It has a pointed tip and circular base. It's a Cone!" },
  { name: "Canned Soup", type: "3D", shapeName: "Cylinder", realWorldExample: "A cylinder-shaped soup can", emoji: "🥫", description: "It is flat on top and bottom, but round in the middle. It's a Cylinder!" },
  { name: "Playing Dice", type: "3D", shapeName: "Cube", realWorldExample: "A game rolling dice", emoji: "🎲", description: "All of its flat sides are equal squares. It's a Cube!" },
  { name: "Clock Face", type: "2D", shapeName: "Circle", realWorldExample: "A flat wall clock", emoji: "🕒", description: "It is perfectly round and flat. It's a Circle!" },
  { name: "Carrom Board", type: "2D", shapeName: "Square", realWorldExample: "A carrom board game", emoji: "🟫", description: "It is flat and has 4 equal sides. It's a Square!" },
  { name: "Pizza Slice", type: "2D", shapeName: "Triangle", realWorldExample: "A flat slice of cheese pizza", emoji: "🍕", description: "It is flat and has 3 corners. It's a Triangle!" },
  { name: "Postcard", type: "2D", shapeName: "Rectangle", realWorldExample: "A flat paper postcard", emoji: "✉️", description: "It has 4 sides, with opposite sides equal and flat. It's a Rectangle!" },
  { name: "Coin", type: "2D", shapeName: "Circle", realWorldExample: "A flat ₹10 coin", emoji: "🪙", description: "It is flat and perfectly round. It's a Circle!" },
  { name: "Brick", type: "3D", shapeName: "Cube", realWorldExample: "A solid building brick", emoji: "🧱", description: "It has solid, rectangular faces. In ICSE we call it a cuboid (solid block)!" },
  { name: "Party Hat", type: "3D", shapeName: "Cone", realWorldExample: "A birthday party hat", emoji: "🥳", description: "A pointed top with a circular base. It's a Cone!" },
  { name: "Hanger", type: "2D", shapeName: "Triangle", realWorldExample: "A triangular clothes hanger", emoji: "📐", description: "It is flat and has 3 sides. It's a Triangle!" },
  { name: "Laptop Screen", type: "2D", shapeName: "Rectangle", realWorldExample: "A flat rectangular computer screen", emoji: "💻", description: "It has 4 sides, with longer horizontal edges. It's a Rectangle!" },
  { name: "Orange Fruit", type: "3D", shapeName: "Sphere", realWorldExample: "A delicious juicy orange", emoji: "🍊", description: "It is perfectly round, spherical, and rollable. It's a Sphere!" },
  { name: "Drum", type: "3D", shapeName: "Cylinder", realWorldExample: "A musical dholak or drum", emoji: "🥁", description: "It is round in the middle and flat at both drum heads. It's a Cylinder!" }
];

export default function ShapesGame({ onScoreUpdate }: ShapesGameProps) {
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);

  const [activeItem, setActiveItem] = useState<ShapeItem>(SHAPES_DATABASE[0]);
  const [selectedDimension, setSelectedDimension] = useState<"2D" | "3D" | null>(null);
  const [selectedShape, setSelectedShape] = useState<string | null>(null);
  const [feedback, setFeedback] = useState("Is this toy a 2D (Flat) shape or a 3D (Solid) shape?");
  const [isDimensionCorrect, setIsDimensionCorrect] = useState<boolean | null>(null);
  const [isShapeCorrect, setIsShapeCorrect] = useState<boolean | null>(null);
  const [showSparkles, setShowSparkles] = useState(false);

  const initNewShape = () => {
    const randomIndex = Math.floor(Math.random() * SHAPES_DATABASE.length);
    setActiveItem(SHAPES_DATABASE[randomIndex]);
    setSelectedDimension(null);
    setSelectedShape(null);
    setIsDimensionCorrect(null);
    setIsShapeCorrect(null);
    setFeedback("Is this toy a 2D (Flat) shape or a 3D (Solid) shape?");
  };

  useEffect(() => {
    initNewShape();
  }, []);

  const handleDimensionSelect = (dim: "2D" | "3D") => {
    if (isDimensionCorrect !== null) return;
    setSelectedDimension(dim);
    
    if (dim === activeItem.type) {
      setIsDimensionCorrect(true);
      setFeedback(`Excellent! ${activeItem.realWorldExample} is indeed a ${dim} shape! Now, what is its mathematical name?`);
    } else {
      setIsDimensionCorrect(false);
      setFeedback(`Oh! ${activeItem.realWorldExample} is a ${activeItem.type} shape. Remember, 2D shapes are flat, while 3D shapes are solid. Let's name it!`);
    }
  };

  const handleShapeSelect = (shape: string) => {
    if (isShapeCorrect !== null) return;
    setSelectedShape(shape);

    if (shape === activeItem.shapeName) {
      setIsShapeCorrect(true);
      setScore(prev => {
        const bonus = isDimensionCorrect ? 15 : 5;
        const newScore = prev + bonus;
        onScoreUpdate(newScore);
        return newScore;
      });
      setStreak(prev => prev + 1);
      setFeedback(`Hoo-hoo! Superb! ${activeItem.description} 🌟`);
      setShowSparkles(true);
      setTimeout(() => setShowSparkles(false), 1500);
    } else {
      setIsShapeCorrect(false);
      setStreak(0);
      setFeedback(`Almost! The correct shape is actually a ${activeItem.shapeName}. ${activeItem.description}`);
    }
  };

  const shapes2DOptions = ["Circle", "Triangle", "Square", "Rectangle"];
  const shapes3DOptions = ["Sphere", "Cone", "Cylinder", "Cube"];
  const activeOptions = activeItem.type === "2D" ? shapes2DOptions : shapes3DOptions;

  return (
    <div className="bg-white rounded-3xl border-4 border-purple-200 p-6 shadow-xl relative overflow-hidden" id="shapes-game-container">
      {/* Celebration sparkles */}
      <AnimatePresence>
        {showSparkles && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-purple-500/10 pointer-events-none flex items-center justify-center z-10"
          >
            <div className="text-center">
              <Sparkles className="w-20 h-20 text-purple-500 animate-bounce mx-auto" />
              <p className="text-purple-700 font-bold text-2xl mt-2 animate-pulse font-sans">Brilliant! Shape Master</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b-2 border-purple-100 pb-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-purple-800 flex items-center gap-2 font-sans">
            <span className="text-3xl">🧩</span> Toy Shape Sorter
          </h2>
          <p className="text-sm text-gray-500 font-sans">ICSE Mathematics • Flat 2D Shapes & Solid 3D Shapes</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="bg-purple-100 px-4 py-2 rounded-full font-bold text-purple-900 text-sm flex items-center gap-1 font-sans">
            <Star className="w-4 h-4 fill-purple-500 text-purple-500" />
            <span>Score: {score}</span>
          </div>
          {streak > 0 && (
            <div className="bg-fuchsia-100 px-3 py-1 rounded-full font-bold text-fuchsia-700 text-xs animate-bounce font-sans">
              🔥 Streak: {streak}
            </div>
          )}
        </div>
      </div>

      {/* Main Display of Toy to Sort */}
      <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl border-2 border-purple-100 p-6 flex flex-col items-center justify-center text-center min-h-[180px] shadow-inner mb-6">
        <motion.div
          key={activeItem.name}
          initial={{ scale: 0.3, rotate: -20 }}
          animate={{ scale: 1, rotate: 0 }}
          className="text-8xl mb-3"
        >
          {activeItem.emoji}
        </motion.div>
        <h3 className="text-xl font-bold text-purple-950 font-sans">{activeItem.realWorldExample}</h3>
        <p className="text-xs text-purple-700 font-sans mt-1">Gigi found this toy in the attic!</p>
      </div>

      {/* Feedback Bar */}
      <div className="text-center py-2.5 px-4 rounded-xl bg-purple-50 border border-purple-100 text-purple-900 font-bold mb-6 font-sans">
        {feedback}
      </div>

      {/* Phase 1: Sort by Flat vs Solid Dimension */}
      <div className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          {/* 2D Flat button */}
          <button
            onClick={() => handleDimensionSelect("2D")}
            disabled={selectedDimension !== null}
            className={`py-4 rounded-2xl font-bold text-lg flex flex-col items-center gap-2 border-b-4 transition-all cursor-pointer ${
              selectedDimension === null
                ? "bg-amber-50 hover:bg-amber-100 border-amber-300 text-amber-900"
                : selectedDimension === "2D"
                  ? activeItem.type === "2D"
                    ? "bg-green-500 text-white border-green-600 shadow-md"
                    : "bg-red-500 text-white border-red-600 shadow-md"
                  : activeItem.type === "2D"
                    ? "bg-green-500/20 text-green-800 border-green-300 pointer-events-none"
                    : "bg-gray-100 text-gray-400 border-gray-200 pointer-events-none"
            }`}
            id="btn-sort-2D"
          >
            <Grid className="w-6 h-6 text-amber-600" />
            <span className="font-sans">2D (Flat Shape)</span>
            <span className="text-[10px] opacity-75 font-sans">Circle, Square, Triangle</span>
          </button>

          {/* 3D Solid button */}
          <button
            onClick={() => handleDimensionSelect("3D")}
            disabled={selectedDimension !== null}
            className={`py-4 rounded-2xl font-bold text-lg flex flex-col items-center gap-2 border-b-4 transition-all cursor-pointer ${
              selectedDimension === null
                ? "bg-indigo-50 hover:bg-indigo-100 border-indigo-300 text-indigo-900"
                : selectedDimension === "3D"
                  ? activeItem.type === "3D"
                    ? "bg-green-500 text-white border-green-600 shadow-md"
                    : "bg-red-500 text-white border-red-600 shadow-md"
                  : activeItem.type === "3D"
                    ? "bg-green-500/20 text-green-800 border-green-300 pointer-events-none"
                    : "bg-gray-100 text-gray-400 border-gray-200 pointer-events-none"
            }`}
            id="btn-sort-3D"
          >
            <Package className="w-6 h-6 text-indigo-600" />
            <span className="font-sans">3D (Solid Shape)</span>
            <span className="text-[10px] opacity-75 font-sans">Sphere, Cube, Cone, Cylinder</span>
          </button>
        </div>

        {/* Phase 2: Name the Specific Shape (Active once dimension is selected) */}
        {selectedDimension !== null && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-3 border-t-2 border-purple-100 pt-5"
          >
            <h4 className="text-sm font-bold text-gray-600 text-center font-sans">What shape name is this?</h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {activeOptions.map((shape) => {
                const isSelected = selectedShape === shape;
                const isThisCorrect = shape === activeItem.shapeName;

                let cardStyle = "bg-purple-50 hover:bg-purple-100 border-purple-200 text-purple-900";
                if (selectedShape !== null) {
                  if (isThisCorrect) {
                    cardStyle = "bg-green-500 text-white border-green-600 shadow-md";
                  } else if (isSelected) {
                    cardStyle = "bg-red-500 text-white border-red-600 shadow-md";
                  } else {
                    cardStyle = "bg-gray-100 text-gray-400 border-gray-200 pointer-events-none";
                  }
                }

                return (
                  <button
                    key={shape}
                    disabled={selectedShape !== null}
                    onClick={() => handleShapeSelect(shape)}
                    className={`py-3 rounded-xl font-bold border-b-4 transition-all cursor-pointer font-sans ${cardStyle}`}
                    id={`btn-shape-name-${shape}`}
                  >
                    {shape}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* Next Trigger */}
        {selectedShape !== null && (
          <div className="flex justify-center pt-2">
            <button
              onClick={initNewShape}
              className="flex items-center gap-2 bg-emerald-500 text-white hover:bg-emerald-600 font-bold px-8 py-3 rounded-full shadow-md shadow-emerald-500/20 transition-all font-sans cursor-pointer"
              id="btn-shapes-next"
            >
              <RefreshCw className="w-5 h-5" />
              <span>Next Toy!</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
