import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Star, 
  RefreshCw, 
  Sparkles, 
  Shapes, 
  Package, 
  Grid, 
  Volume2, 
  BookOpen, 
  Gamepad2, 
  HelpCircle, 
  Check, 
  ArrowRight,
  Info,
  Play,
  Timer,
  Trophy
} from "lucide-react";

interface ShapesGameProps {
  onScoreUpdate: (score: number) => void;
}

interface ShapeItem {
  name: string;
  type: "2D" | "3D";
  shapeName: "Circle" | "Triangle" | "Square" | "Rectangle" | "Sphere" | "Cone" | "Cylinder" | "Cube" | "Cuboid";
  realWorldExample: string;
  emoji: string;
  description: string;
}

const SHAPES_DATABASE: ShapeItem[] = [
  { name: "Football", type: "3D", shapeName: "Sphere", realWorldExample: "A bouncy football", emoji: "⚽", description: "It is perfectly round like a ball and can roll! It's a Sphere!" },
  { name: "Ice Cream Cone", type: "3D", shapeName: "Cone", realWorldExample: "A tasty waffle cone", emoji: "🍦", description: "It has a pointed tip and a circular bottom face. It's a Cone!" },
  { name: "Canned Soup", type: "3D", shapeName: "Cylinder", realWorldExample: "A cylinder-shaped soup can", emoji: "🥫", description: "It is flat on top and bottom, but round in the middle. It's a Cylinder!" },
  { name: "Playing Dice", type: "3D", shapeName: "Cube", realWorldExample: "A game rolling dice", emoji: "🎲", description: "All 6 of its flat faces are equal squares. It's a Cube!" },
  { name: "Clock Face", type: "2D", shapeName: "Circle", realWorldExample: "A flat wall clock", emoji: "🕒", description: "It is perfectly round and completely flat. It's a Circle!" },
  { name: "Carrom Board", type: "2D", shapeName: "Square", realWorldExample: "A carrom board game", emoji: "🟫", description: "It is flat and has 4 straight equal sides. It's a Square!" },
  { name: "Pizza Slice", type: "2D", shapeName: "Triangle", realWorldExample: "A flat slice of cheese pizza", emoji: "🍕", description: "It is flat and has 3 straight sides and 3 corners. It's a Triangle!" },
  { name: "Postcard", type: "2D", shapeName: "Rectangle", realWorldExample: "A flat paper postcard", emoji: "✉️", description: "It is flat with 4 corners and opposite sides equal. It's a Rectangle!" },
  { name: "Coin", type: "2D", shapeName: "Circle", realWorldExample: "A flat ₹10 coin", emoji: "🪙", description: "It is flat and perfectly round. It's a Circle!" },
  { name: "Brick", type: "3D", shapeName: "Cuboid", realWorldExample: "A solid building brick", emoji: "🧱", description: "It is a solid box with flat rectangular faces. It's a Cuboid!" },
  { name: "Party Hat", type: "3D", shapeName: "Cone", realWorldExample: "A birthday party hat", emoji: "🥳", description: "A pointed top with a flat circular base. It's a Cone!" },
  { name: "Hanger", type: "2D", shapeName: "Triangle", realWorldExample: "A triangular clothes hanger", emoji: "📐", description: "It is flat and has 3 sides and 3 corners. It's a Triangle!" },
  { name: "Laptop Screen", type: "2D", shapeName: "Rectangle", realWorldExample: "A flat rectangular computer screen", emoji: "💻", description: "It has 4 sides and 4 corners, with longer horizontal edges. It's a Rectangle!" },
  { name: "Orange Fruit", type: "3D", shapeName: "Sphere", realWorldExample: "A delicious juicy orange", emoji: "🍊", description: "It is round, spherical, has 0 corners, and can roll! It's a Sphere!" },
  { name: "Drum", type: "3D", shapeName: "Cylinder", realWorldExample: "A musical dholak or drum", emoji: "🥁", description: "It is round in the middle and flat at both top and bottom. It's a Cylinder!" },
  { name: "Pencil Box", type: "3D", shapeName: "Cuboid", realWorldExample: "A solid plastic pencil box", emoji: "✏️", description: "It has 6 flat rectangular faces, 8 corners, and 12 straight edges. It's a Cuboid!" },
  { name: "Rubik's Cube", type: "3D", shapeName: "Cube", realWorldExample: "A colorful Rubik's cube", emoji: "🧩", description: "All 6 faces are perfect equal squares. It's a Cube!" },
  { name: "Signboard", type: "2D", shapeName: "Triangle", realWorldExample: "A triangular road signboard", emoji: "⚠️", description: "It is flat and has 3 straight sides. It's a Triangle!" },
  { name: "Hand Towel", type: "2D", shapeName: "Square", realWorldExample: "A small square hand towel", emoji: "⏹️", description: "It is flat and has 4 straight equal sides. It's a Square!" }
];

interface ReferenceShape {
  name: string;
  type: "2D" | "3D";
  emoji: string;
  properties: string[];
  description: string;
  actionWord: string; // Roll, Slide, or Both
  examples: string[];
}

const REFERENCE_SHAPES: ReferenceShape[] = [
  {
    name: "Circle",
    type: "2D",
    emoji: "🔴",
    properties: [
      "Flat shape",
      "0 corners (vertices)",
      "1 curved edge",
      "Perfectly round"
    ],
    description: "A circle is perfectly round and completely flat. It has no straight edges or corners!",
    actionWord: "Flat Shape",
    examples: ["Coin 🪙", "Wall Clock 🕒", "Wheel 🎡"]
  },
  {
    name: "Triangle",
    type: "2D",
    emoji: "🔺",
    properties: [
      "Flat shape",
      "3 corners (vertices)",
      "3 straight sides"
    ],
    description: "A triangle is a flat shape with three straight sides and three sharp corners!",
    actionWord: "Flat Shape",
    examples: ["Pizza Slice 🍕", "Hanger 📐", "Road Sign ⚠️"]
  },
  {
    name: "Square",
    type: "2D",
    emoji: "🟩",
    properties: [
      "Flat shape",
      "4 corners (vertices)",
      "4 straight sides",
      "All 4 sides are exactly equal"
    ],
    description: "A square is flat and has four corners. All of its four sides are exactly the same size!",
    actionWord: "Flat Shape",
    examples: ["Carrom Board 🟫", "Hand Towel ⏹️", "Window Pane 🪟"]
  },
  {
    name: "Rectangle",
    type: "2D",
    emoji: "🟦",
    properties: [
      "Flat shape",
      "4 corners (vertices)",
      "4 straight sides",
      "Opposite sides are equal"
    ],
    description: "A rectangle is flat and has four corners. It has two long sides and two short sides!",
    actionWord: "Flat Shape",
    examples: ["Postcard ✉️", "Laptop Screen 💻", "Blackboard 🖨️"]
  },
  {
    name: "Sphere",
    type: "3D",
    emoji: "⚽",
    properties: [
      "Solid shape like a ball",
      "0 flat faces",
      "0 corners (vertices)",
      "1 fully curved surface"
    ],
    description: "A sphere is round like a ball. It has no flat sides or corners, so it can roll very easily!",
    actionWord: "Can Roll 🟢",
    examples: ["Football ⚽", "Juicy Orange 🍊", "Marble 🔮"]
  },
  {
    name: "Cube",
    type: "3D",
    emoji: "🎲",
    properties: [
      "Solid box shape",
      "6 flat faces",
      "All faces are equal squares",
      "8 corners & 12 edges"
    ],
    description: "A cube is a solid box. All of its flat faces are equal squares, so it can slide but cannot roll!",
    actionWord: "Can Slide 🟦",
    examples: ["Playing Dice 🎲", "Rubik's Cube 🧩", "Ice Cube 🧊"]
  },
  {
    name: "Cuboid",
    type: "3D",
    emoji: "🧱",
    properties: [
      "Solid block shape",
      "6 flat faces",
      "Faces are rectangles",
      "8 corners & 12 edges"
    ],
    description: "A cuboid is a solid block or box. Unlike a cube, its faces are rectangles (longer on one side)!",
    actionWord: "Can Slide 🟫",
    examples: ["Brick 🧱", "Pencil Box ✏️", "Storybook 📖"]
  },
  {
    name: "Cylinder",
    type: "3D",
    emoji: "🥫",
    properties: [
      "Solid drum shape",
      "2 flat circular faces",
      "1 curved surface",
      "0 corners (vertices)"
    ],
    description: "A cylinder is shaped like a drum. It is flat on top and bottom, so it can roll on its side and slide on its ends!",
    actionWord: "Can Roll & Slide 🌀",
    examples: ["Soup Can 🥫", "Musical Drum 🥁", "Battery 🔋"]
  },
  {
    name: "Cone",
    type: "3D",
    emoji: "🍦",
    properties: [
      "Solid party hat shape",
      "1 flat circular face",
      "1 pointed tip (vertex/apex)",
      "1 curved surface"
    ],
    description: "A cone has a circular flat bottom and goes up to a single pointed tip at the top, just like a party hat!",
    actionWord: "Can Roll & Slide 🍦",
    examples: ["Ice Cream Cone 🍦", "Party Hat 🥳", "Traffic Cone 🚧"]
  }
];

export default function ShapesGame({ onScoreUpdate }: ShapesGameProps) {
  // Modes: "explorer" (to learn first) | "play" (sorting game) | "arcade" (balloon pop)
  const [activeTab, setActiveTab] = useState<"explorer" | "play" | "arcade">("explorer");

  // Game Score & Stats
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);

  // Shape Explorer States
  const [selectedRefShape, setSelectedRefShape] = useState<ReferenceShape>(REFERENCE_SHAPES[0]);

  // Toy Shape Sorter Game States
  const [activeItem, setActiveItem] = useState<ShapeItem>(SHAPES_DATABASE[0]);
  const [selectedDimension, setSelectedDimension] = useState<"2D" | "3D" | null>(null);
  const [selectedShape, setSelectedShape] = useState<string | null>(null);
  const [feedback, setFeedback] = useState("Is this toy a 2D (Flat) shape or a 3D (Solid) shape?");
  const [isDimensionCorrect, setIsDimensionCorrect] = useState<boolean | null>(null);
  const [isShapeCorrect, setIsShapeCorrect] = useState<boolean | null>(null);
  const [showSparkles, setShowSparkles] = useState(false);

  // --- Balloon Pop Arcade Mode States ---
  const BALLOON_COLORS = [
    "bg-rose-400/90 border-rose-500 hover:bg-rose-500 text-white",
    "bg-sky-400/90 border-sky-500 hover:bg-sky-500 text-white",
    "bg-emerald-400/90 border-emerald-500 hover:bg-emerald-500 text-white",
    "bg-amber-400/90 border-amber-500 hover:bg-amber-500 text-slate-900",
    "bg-fuchsia-400/90 border-fuchsia-500 hover:bg-fuchsia-500 text-white",
    "bg-violet-400/90 border-violet-500 hover:bg-violet-500 text-white",
    "bg-orange-400/90 border-orange-500 hover:bg-orange-500 text-white"
  ];

  const ARCADE_TARGETS = [
    {
      text: "2D (Flat Shapes) only",
      speech: "Pop only the flat two-D shapes!",
      checker: (item: ShapeItem) => item.type === "2D"
    },
    {
      text: "3D (Solid Shapes) only",
      speech: "Pop only the solid three-D shapes!",
      checker: (item: ShapeItem) => item.type === "3D"
    },
    {
      text: "Spheres only (Round like balls)",
      speech: "Pop only the Spheres!",
      checker: (item: ShapeItem) => item.shapeName === "Sphere"
    },
    {
      text: "Cylinders only (Drum shapes)",
      speech: "Pop only the Cylinders!",
      checker: (item: ShapeItem) => item.shapeName === "Cylinder"
    },
    {
      text: "Cones only (Party hats)",
      speech: "Pop only the Cones!",
      checker: (item: ShapeItem) => item.shapeName === "Cone"
    },
    {
      text: "Cubes & Cuboids (Box shapes)",
      speech: "Pop only the Cubes and Cuboids!",
      checker: (item: ShapeItem) => item.shapeName === "Cube" || item.shapeName === "Cuboid"
    }
  ];

  interface ArcadeBalloon {
    id: number;
    item: ShapeItem;
    x: number;
    y: number;
    speedX: number;
    speedY: number;
    color: string;
    isPopped: boolean;
  }

  const [arcadeState, setArcadeState] = useState<"lobby" | "playing" | "gameover">("lobby");
  const [arcadeScore, setArcadeScore] = useState(0);
  const [arcadeHighScore, setArcadeHighScore] = useState(() => {
    const saved = localStorage.getItem("shapes_high_score");
    return saved ? parseInt(saved, 10) : 0;
  });
  const [arcadeTimeLeft, setArcadeTimeLeft] = useState(30);
  const [balloons, setBalloons] = useState<ArcadeBalloon[]>([]);
  const [arcadeTarget, setArcadeTarget] = useState<typeof ARCADE_TARGETS[0] | null>(null);
  const [poppedFloatingText, setPoppedFloatingText] = useState<{ id: number; text: string; x: number; y: number }[]>([]);

  // TTS Helper Voice
  const speakText = (text: string) => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.95;
      utterance.pitch = 1.1; // Cute friendly teacher tone
      window.speechSynthesis.speak(utterance);
    }
  };

  const generateRandomBalloon = (id: number): ArcadeBalloon => {
    const randomItem = SHAPES_DATABASE[Math.floor(Math.random() * SHAPES_DATABASE.length)];
    const angle = Math.random() * Math.PI * 2;
    const speed = 0.6 + Math.random() * 0.9;
    return {
      id,
      item: randomItem,
      x: 10 + Math.random() * 80,
      y: 10 + Math.random() * 80,
      speedX: Math.cos(angle) * speed,
      speedY: Math.sin(angle) * speed,
      color: BALLOON_COLORS[Math.floor(Math.random() * BALLOON_COLORS.length)],
      isPopped: false
    };
  };

  const startArcadeGame = () => {
    setArcadeState("playing");
    setArcadeScore(0);
    setArcadeTimeLeft(30);
    const target = ARCADE_TARGETS[Math.floor(Math.random() * ARCADE_TARGETS.length)];
    setArcadeTarget(target);
    const initialBalloons = Array.from({ length: 8 }, (_, i) => generateRandomBalloon(i));
    setBalloons(initialBalloons);
    setPoppedFloatingText([]);
    speakText(`Ready? Set? Pop! Target is: ${target.speech}`);
  };

  const handlePopBalloon = (balloon: ArcadeBalloon) => {
    if (balloon.isPopped || arcadeState !== "playing") return;

    // Mark popped
    setBalloons(prev => prev.map(b => b.id === balloon.id ? { ...b, isPopped: true } : b));

    const isCorrect = arcadeTarget ? arcadeTarget.checker(balloon.item) : false;
    const popSpeech = isCorrect ? "Pop! Yes!" : `Oops! That is a ${balloon.item.shapeName}.`;
    speakText(popSpeech);

    const floatId = Date.now();
    setPoppedFloatingText(prev => [
      ...prev,
      {
        id: floatId,
        text: isCorrect ? "+10 ✨" : "-5 ❌",
        x: balloon.x,
        y: balloon.y
      }
    ]);

    setTimeout(() => {
      setPoppedFloatingText(prev => prev.filter(t => t.id !== floatId));
    }, 1000);

    if (isCorrect) {
      setArcadeScore(prev => prev + 10);
      setScore(prev => prev + 10);
      onScoreUpdate(10);
    } else {
      setArcadeScore(prev => Math.max(0, prev - 5));
    }

    // Respawn immediately
    setBalloons(prev => prev.map(b => b.id === balloon.id ? generateRandomBalloon(balloon.id) : b));
  };

  const handleArcadeGameOver = () => {
    setArcadeState("gameover");
    speakText("Time is up! Let's see your final score!");
  };

  // Physics animation tick
  useEffect(() => {
    if (activeTab !== "arcade" || arcadeState !== "playing") return;

    let animId: number;
    const tick = () => {
      setBalloons(prevBalloons => {
        return prevBalloons.map(b => {
          if (b.isPopped) return b;
          let newX = b.x + b.speedX;
          let newY = b.y + b.speedY;
          let newSpeedX = b.speedX;
          let newSpeedY = b.speedY;

          if (newX <= 5) {
            newX = 5;
            newSpeedX = Math.abs(b.speedX);
          } else if (newX >= 95) {
            newX = 95;
            newSpeedX = -Math.abs(b.speedX);
          }

          if (newY <= 5) {
            newY = 5;
            newSpeedY = Math.abs(b.speedY);
          } else if (newY >= 95) {
            newY = 95;
            newSpeedY = -Math.abs(b.speedY);
          }

          return {
            ...b,
            x: newX,
            y: newY,
            speedX: newSpeedX,
            speedY: newSpeedY
          };
        });
      });
      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animId);
  }, [activeTab, arcadeState]);

  // Timer countdown
  useEffect(() => {
    if (activeTab !== "arcade" || arcadeState !== "playing") return;

    const interval = setInterval(() => {
      setArcadeTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          setArcadeState("gameover");
          
          setArcadeHighScore(currentHigh => {
            if (arcadeScore > currentHigh) {
              localStorage.setItem("shapes_high_score", arcadeScore.toString());
              return arcadeScore;
            }
            return currentHigh;
          });
          speakText(`Fantastic job! You scored ${arcadeScore} points!`);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [activeTab, arcadeState, arcadeScore]);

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

  // Announce current explorer shape on change
  useEffect(() => {
    if (activeTab === "explorer") {
      speakText(`${selectedRefShape.name}. This is a ${selectedRefShape.type} shape. ${selectedRefShape.description}`);
    }
  }, [selectedRefShape, activeTab]);

  const handleDimensionSelect = (dim: "2D" | "3D") => {
    if (isDimensionCorrect !== null) return;
    setSelectedDimension(dim);
    
    if (dim === activeItem.type) {
      setIsDimensionCorrect(true);
      const speech = `Excellent! ${activeItem.realWorldExample} is indeed a ${dim} shape! Now, what is its mathematical shape name?`;
      setFeedback(speech);
      speakText(speech);
    } else {
      setIsDimensionCorrect(false);
      const speech = `Oh! Let's remember! ${activeItem.realWorldExample} is a ${activeItem.type} shape. 2D shapes are flat, while 3D shapes are solid. Let's name its shape!`;
      setFeedback(speech);
      speakText(speech);
    }
  };

  const handleShapeSelect = (shape: string) => {
    if (isShapeCorrect !== null) return;
    setSelectedShape(shape);

    if (shape === activeItem.shapeName) {
      setIsShapeCorrect(true);
      const bonus = isDimensionCorrect ? 15 : 5;
      setScore(prev => prev + bonus);
      onScoreUpdate(bonus);
      setStreak(prev => prev + 1);
      
      const speech = `Wow! Correct! ${activeItem.description}`;
      setFeedback(speech);
      speakText(speech);
      
      setShowSparkles(true);
      setTimeout(() => setShowSparkles(false), 1500);
    } else {
      setIsShapeCorrect(false);
      setStreak(0);
      const speech = `Almost! The correct shape is actually a ${activeItem.shapeName}. ${activeItem.description}`;
      setFeedback(speech);
      speakText(speech);
    }
  };

  const shapes2DOptions = ["Circle", "Triangle", "Square", "Rectangle"];
  const shapes3DOptions = ["Sphere", "Cone", "Cylinder", "Cube", "Cuboid"];
  const activeOptions = activeItem.type === "2D" ? shapes2DOptions : shapes3DOptions;

  return (
    <div className="bg-white rounded-3xl border-4 border-purple-200 p-5 md:p-8 shadow-xl relative overflow-hidden" id="shapes-game-container">
      {/* Celebration Sparkles */}
      <AnimatePresence>
        {showSparkles && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-purple-500/10 pointer-events-none flex items-center justify-center z-20"
          >
            <div className="text-center p-6 bg-white/95 border-4 border-purple-300 rounded-3xl shadow-xl max-w-xs animate-bounce">
              <Sparkles className="w-16 h-16 text-yellow-500 mx-auto" />
              <p className="text-purple-950 font-black text-xl mt-3 font-sans">Super! +15 Stars</p>
              <p className="text-xs text-purple-700 font-bold font-sans">You are a Shapes Genius!</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b-2 border-purple-100 pb-5 mb-6">
        <div>
          <span className="bg-purple-100 text-purple-800 border border-purple-300 text-[10px] font-black uppercase px-2.5 py-1 rounded-full font-mono tracking-wider">
            ICSE Maths Grade 1
          </span>
          <h2 className="text-2xl font-black text-purple-950 flex items-center gap-2 font-sans mt-1">
            <Shapes className="w-6 h-6 text-purple-600 animate-spin-slow" />
            Fun with Shapes 📐⚽
          </h2>
          <p className="text-xs text-slate-500 font-bold font-sans">
            Learn and master flat 2D shapes and solid 3D shapes with Sidharth's Toy collection!
          </p>
        </div>

        {/* Stats */}
        <div className="flex items-center gap-2.5 self-start md:self-auto">
          <div className="bg-purple-50 border border-purple-200 px-4 py-2 rounded-2xl font-black text-purple-950 text-xs flex items-center gap-1.5 font-sans shadow-xxs">
            <Star className="w-4 h-4 fill-purple-500 text-purple-500" />
            <span>Score: +{score} Stars</span>
          </div>
          {streak > 0 && (
            <div className="bg-fuchsia-100 border border-fuchsia-300 px-3 py-2 rounded-2xl font-black text-fuchsia-800 text-xs animate-pulse font-sans">
              🔥 Combo: {streak}
            </div>
          )}
        </div>
      </div>

      {/* Navigation Modes */}
      <div className="grid grid-cols-3 gap-2.5 mb-6 bg-purple-50/50 p-1.5 rounded-2xl border border-purple-100">
        <button
          onClick={() => {
            setActiveTab("explorer");
            speakText("Welcome to Shape Explorer! Click on any shape card to learn its flat or solid properties.");
          }}
          className={`flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-black tracking-wide uppercase transition-all cursor-pointer ${
            activeTab === "explorer"
              ? "bg-purple-600 text-white shadow-md"
              : "text-purple-900 hover:bg-purple-100/50"
          }`}
          id="tab-shape-explorer"
        >
          <BookOpen className="w-4 h-4" />
          <span className="hidden sm:inline">📖 Shape Explorer</span>
          <span className="inline sm:hidden">📖 Explorer</span>
        </button>
        <button
          onClick={() => {
            setActiveTab("play");
            speakText("Let's play Toy Shape Sorter! Look at Sidharth's toys and sort them into 2D or 3D boxes.");
          }}
          className={`flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-black tracking-wide uppercase transition-all cursor-pointer ${
            activeTab === "play"
              ? "bg-purple-600 text-white shadow-md"
              : "text-purple-900 hover:bg-purple-100/50"
          }`}
          id="tab-shapes-sorter"
        >
          <Gamepad2 className="w-4 h-4" />
          <span className="hidden sm:inline">🎮 Toy Sorter Game</span>
          <span className="inline sm:hidden">🎮 Toy Sorter</span>
        </button>
        <button
          onClick={() => {
            setActiveTab("arcade");
            startArcadeGame();
          }}
          className={`flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-black tracking-wide uppercase transition-all cursor-pointer ${
            activeTab === "arcade"
              ? "bg-purple-600 text-white shadow-md"
              : "text-purple-900 hover:bg-purple-100/50"
          }`}
          id="tab-shapes-arcade"
        >
          <Sparkles className="w-4 h-4" />
          <span className="hidden sm:inline">🎈 Balloon Pop Arcade</span>
          <span className="inline sm:hidden">🎈 Pop Arcade</span>
        </button>
      </div>

      <AnimatePresence mode="wait">
        {/* MODE 1: SHAPE EXPLORER */}
        {activeTab === "explorer" && (
          <motion.div
            key="explorer-panel"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
          >
            {/* Left Selection Grid */}
            <div className="lg:col-span-5 space-y-4">
              <div className="bg-purple-50/80 border border-purple-100 rounded-2xl p-3.5">
                <h3 className="text-xs font-black text-purple-950 uppercase tracking-wider font-sans mb-1">
                  1. Choose a Shape
                </h3>
                <p className="text-[10px] text-purple-800 font-semibold font-sans">
                  Click on any card to see its unique ICSE features and properties.
                </p>
              </div>

              {/* Shapes grid */}
              <div className="grid grid-cols-3 gap-2.5">
                {REFERENCE_SHAPES.map((shape) => {
                  const isSelected = selectedRefShape.name === shape.name;
                  return (
                    <button
                      key={shape.name}
                      onClick={() => setSelectedRefShape(shape)}
                      className={`flex flex-col items-center justify-center p-3 rounded-xl border-2 transition-all cursor-pointer ${
                        isSelected
                          ? "bg-purple-600 border-purple-700 text-white shadow-md scale-102"
                          : "bg-white border-purple-100 text-purple-950 hover:bg-purple-50/50"
                      }`}
                      id={`btn-ref-shape-${shape.name}`}
                    >
                      <span className="text-3.5xl filter drop-shadow-xs select-none">{shape.emoji}</span>
                      <span className="text-[11px] font-black tracking-wide font-sans mt-1.5">{shape.name}</span>
                      <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded-full mt-1 uppercase tracking-wider ${
                        isSelected 
                          ? "bg-white/20 text-white" 
                          : shape.type === "2D" 
                            ? "bg-amber-100 text-amber-900" 
                            : "bg-indigo-100 text-indigo-900"
                      }`}>
                        {shape.type}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Detailed Education Board */}
            <div className="lg:col-span-7 bg-gradient-to-b from-purple-50/40 to-white border-2 border-purple-100 rounded-3xl p-5 md:p-6 flex flex-col justify-between space-y-5">
              <div className="space-y-4">
                {/* Header Information */}
                <div className="flex justify-between items-start gap-4 pb-3 border-b border-purple-100">
                  <div className="flex items-center gap-3">
                    <motion.span 
                      key={selectedRefShape.name}
                      initial={{ scale: 0.5, rotate: -20 }}
                      animate={{ scale: 1, rotate: 0 }}
                      className="text-6xl filter drop-shadow-sm select-none"
                    >
                      {selectedRefShape.emoji}
                    </motion.span>
                    <div>
                      <h3 className="text-xl font-extrabold text-purple-950 font-sans flex items-center gap-2">
                        {selectedRefShape.name}
                        <button
                          onClick={() => speakText(`${selectedRefShape.name}. ${selectedRefShape.description}`)}
                          className="p-1 text-purple-600 hover:text-purple-800 transition-colors"
                          title="Speak properties"
                        >
                          <Volume2 className="w-4.5 h-4.5" />
                        </button>
                      </h3>
                      <span className={`inline-block text-[9px] font-black px-2 py-0.5 rounded-full uppercase tracking-widest mt-1 ${
                        selectedRefShape.type === "2D" 
                          ? "bg-amber-100 border border-amber-300 text-amber-900" 
                          : "bg-indigo-100 border border-indigo-300 text-indigo-900"
                      }`}>
                        {selectedRefShape.type} • {selectedRefShape.type === "2D" ? "Flat Shape" : "Solid Shape"}
                      </span>
                    </div>
                  </div>

                  <span className="bg-fuchsia-100 text-fuchsia-800 text-[10px] font-black px-2.5 py-1 rounded-full uppercase font-mono border border-fuchsia-200">
                    {selectedRefShape.actionWord}
                  </span>
                </div>

                {/* Kids-friendly Properties */}
                <div className="space-y-3">
                  <h4 className="text-xs font-black text-purple-900 uppercase tracking-wider font-sans">
                    ✨ Super properties:
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {selectedRefShape.properties.map((prop, idx) => (
                      <div key={idx} className="flex items-center gap-2 bg-white border border-purple-100 rounded-xl p-2.5 shadow-xxs">
                        <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                        <span className="text-[11px] font-bold text-slate-700 font-sans">{prop}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Shape Summary */}
                <div className="bg-white rounded-2xl p-3 border border-purple-100">
                  <p className="text-[11px] text-purple-950 font-semibold font-sans leading-relaxed">
                    <strong>Description:</strong> {selectedRefShape.description}
                  </p>
                </div>

                {/* Real World Examples list */}
                <div className="space-y-2">
                  <h4 className="text-xs font-black text-purple-900 uppercase tracking-wider font-sans">
                    🏠 Real-world examples in your home:
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedRefShape.examples.map((ex, idx) => (
                      <span key={idx} className="bg-purple-100/60 border border-purple-200 text-purple-950 text-xs font-bold px-3 py-1.5 rounded-full font-sans">
                        {ex}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Guide prompt to play the game */}
              <div className="bg-purple-600 text-white rounded-2xl p-3.5 flex items-center justify-between gap-3 shadow-sm">
                <div className="flex items-center gap-2.5">
                  <span className="text-xl">💡</span>
                  <p className="text-[10px] font-bold font-sans leading-normal">
                    Feeling confident? Try the Toy Sorter challenge to test your shape matching skills!
                  </p>
                </div>
                <button
                  onClick={() => {
                    setActiveTab("play");
                    speakText("Let's play Toy Shape Sorter!");
                  }}
                  className="bg-white hover:bg-purple-50 text-purple-950 font-black text-[10px] uppercase tracking-wide px-4 py-2 rounded-xl transition-all flex items-center gap-1 cursor-pointer shrink-0"
                >
                  <span>Play Game</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* MODE 2: TOY SHAPE SORTER GAME */}
        {activeTab === "play" && (
          <motion.div
            key="sorter-game-panel"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            {/* Visual Playground of current Toy */}
            <div className="bg-gradient-to-br from-purple-50/60 to-pink-50/60 rounded-3xl border-2 border-purple-100/80 p-5 flex flex-col items-center justify-center text-center relative min-h-[190px] shadow-inner">
              <div className="absolute top-3.5 left-4 flex items-center gap-1.5 bg-white/80 backdrop-blur-xs border border-purple-100 px-3 py-1 rounded-full text-[10px] font-black text-purple-900">
                <span>🎒 Sidharth's Attic Toys</span>
              </div>
              <button
                onClick={() => speakText(`This is a ${activeItem.name}. It is ${activeItem.realWorldExample}. Is it flat or solid?`)}
                className="absolute top-3.5 right-4 p-1.5 bg-white hover:bg-purple-50 text-purple-600 rounded-full border border-purple-100 transition-colors shadow-xxs"
                title="Speak active toy name"
              >
                <Volume2 className="w-4.5 h-4.5" />
              </button>

              <motion.div
                key={activeItem.name}
                initial={{ scale: 0.3, rotate: -30 }}
                animate={{ scale: 1, rotate: 0 }}
                className="text-7xl md:text-8xl select-none filter drop-shadow-md mb-2"
              >
                {activeItem.emoji}
              </motion.div>
              <h3 className="text-lg font-black text-purple-950 font-sans tracking-wide">
                {activeItem.realWorldExample}
              </h3>
              <p className="text-[10px] text-purple-700/80 font-bold font-sans mt-0.5">
                Can you classify this toy?
              </p>
            </div>

            {/* Interactive Audio Feedback Bar */}
            <div className="flex items-center gap-3 py-3 px-4 rounded-2xl bg-purple-50/60 border border-purple-100/80 text-purple-950 text-xs font-bold font-sans leading-relaxed">
              <Info className="w-5 h-5 text-purple-600 shrink-0" />
              <p>{feedback}</p>
            </div>

            {/* Stage 1: Categorization Boxes */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Flat Box (2D) */}
              <button
                onClick={() => handleDimensionSelect("2D")}
                disabled={selectedDimension !== null}
                className={`py-5.5 px-4 rounded-2.5xl font-black text-base flex flex-col items-center justify-center gap-2 border-2 border-b-6 transition-all cursor-pointer ${
                  selectedDimension === null
                    ? "bg-amber-50/50 hover:bg-amber-50 border-amber-300 text-amber-900 shadow-xxs"
                    : selectedDimension === "2D"
                      ? activeItem.type === "2D"
                        ? "bg-emerald-500 border-emerald-600 text-white shadow-md scale-102"
                        : "bg-rose-500 border-rose-600 text-white shadow-md scale-102"
                      : activeItem.type === "2D"
                        ? "bg-emerald-100/40 border-emerald-300 text-emerald-800 pointer-events-none"
                        : "bg-slate-50 border-slate-200 text-slate-400 opacity-50 pointer-events-none"
                }`}
                id="btn-sort-2D"
              >
                <Grid className="w-7 h-7 text-amber-600" />
                <span className="font-sans">2D (Flat Shape)</span>
                <span className="text-[9px] font-bold opacity-85 font-sans tracking-wide">Perfectly flat, like drawing on paper</span>
              </button>

              {/* Solid Box (3D) */}
              <button
                onClick={() => handleDimensionSelect("3D")}
                disabled={selectedDimension !== null}
                className={`py-5.5 px-4 rounded-2.5xl font-black text-base flex flex-col items-center justify-center gap-2 border-2 border-b-6 transition-all cursor-pointer ${
                  selectedDimension === null
                    ? "bg-indigo-50/50 hover:bg-indigo-50 border-indigo-300 text-indigo-900 shadow-xxs"
                    : selectedDimension === "3D"
                      ? activeItem.type === "3D"
                        ? "bg-emerald-500 border-emerald-600 text-white shadow-md scale-102"
                        : "bg-rose-500 border-rose-600 text-white shadow-md scale-102"
                      : activeItem.type === "3D"
                        ? "bg-emerald-100/40 border-emerald-300 text-emerald-800 pointer-events-none"
                        : "bg-slate-50 border-slate-200 text-slate-400 opacity-50 pointer-events-none"
                }`}
                id="btn-sort-3D"
              >
                <Package className="w-7 h-7 text-indigo-600" />
                <span className="font-sans">3D (Solid Shape)</span>
                <span className="text-[9px] font-bold opacity-85 font-sans tracking-wide">Solid shape, you can hold it in hand</span>
              </button>
            </div>

            {/* Stage 2: Specific Shape Picker */}
            {selectedDimension !== null && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="space-y-3.5 border-t border-purple-100 pt-5"
              >
                <div className="flex items-center justify-center gap-1.5 text-xs font-black text-slate-500 font-sans text-center uppercase tracking-widest">
                  <HelpCircle className="w-4 h-4 text-purple-500" />
                  <span>Choose the Mathematical Name:</span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                  {activeOptions.map((shape) => {
                    const isSelected = selectedShape === shape;
                    const isThisCorrect = shape === activeItem.shapeName;

                    let cardStyle = "bg-purple-50/70 hover:bg-purple-100 border-purple-200 text-purple-950";
                    if (selectedShape !== null) {
                      if (isThisCorrect) {
                        cardStyle = "bg-emerald-500 border-emerald-600 text-white font-black shadow-md";
                      } else if (isSelected) {
                        cardStyle = "bg-rose-500 border-rose-600 text-white font-black shadow-md animate-shake";
                      } else {
                        cardStyle = "bg-slate-50 border-slate-200 text-slate-400 opacity-50 pointer-events-none";
                      }
                    }

                    return (
                      <button
                        key={shape}
                        disabled={selectedShape !== null}
                        onClick={() => handleShapeSelect(shape)}
                        className={`py-3.5 px-3 rounded-xl font-black text-xs border-b-4 transition-all cursor-pointer font-sans text-center ${cardStyle}`}
                        id={`btn-shape-name-${shape}`}
                      >
                        {shape}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {/* Next Toy trigger */}
            {selectedShape !== null && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex justify-center pt-2"
              >
                <button
                  onClick={initNewShape}
                  className="flex items-center gap-2 bg-emerald-500 text-white hover:bg-emerald-600 font-black px-8 py-3.5 rounded-2xl border-b-4 border-emerald-700 shadow-sm transition-all font-sans cursor-pointer active:scale-98"
                  id="btn-shapes-next"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>Next Attic Toy!</span>
                </button>
              </motion.div>
            )}
          </motion.div>
        )}

        {/* MODE 3: BALLOON POP ARCADE */}
        {activeTab === "arcade" && (
          <motion.div
            key="arcade-panel"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            {/* LOBBY STATE */}
            {arcadeState === "lobby" && (
              <div className="bg-gradient-to-b from-sky-100 to-white rounded-3xl border-2 border-sky-200 p-6 md:p-8 text-center space-y-6 max-w-xl mx-auto shadow-sm">
                <div className="relative inline-block">
                  <span className="text-7xl animate-bounce inline-block filter drop-shadow-md">🎈</span>
                  <Sparkles className="w-8 h-8 text-yellow-500 absolute -top-1 -right-1 animate-pulse" />
                </div>
                
                <div className="space-y-2">
                  <h3 className="text-2xl font-black text-slate-800 font-sans">
                    Balloon Pop Arcade! 🎯
                  </h3>
                  <p className="text-xs text-slate-600 font-bold leading-relaxed font-sans max-w-md mx-auto">
                    Train your brain with real-world shapes! Colorful balloons will float and bounce around. Tap only the ones that match the teacher's target shape!
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row justify-center items-center gap-4 py-2">
                  <div className="bg-amber-50 border border-amber-200 rounded-2xl px-5 py-3 text-center shadow-xxs">
                    <Trophy className="w-5 h-5 text-amber-500 mx-auto mb-1 animate-pulse" />
                    <span className="block text-[10px] text-slate-500 font-bold uppercase font-sans tracking-wide">All-time Record</span>
                    <span className="text-sm font-black text-slate-800 font-mono">{arcadeHighScore} pts</span>
                  </div>
                  <div className="bg-purple-50 border border-purple-200 rounded-2xl px-5 py-3 text-center shadow-xxs">
                    <Timer className="w-5 h-5 text-purple-500 mx-auto mb-1" />
                    <span className="block text-[10px] text-slate-500 font-bold uppercase font-sans tracking-wide">Speed Limit</span>
                    <span className="text-sm font-black text-slate-800 font-mono">30 Seconds</span>
                  </div>
                </div>

                <button
                  onClick={startArcadeGame}
                  className="w-full sm:w-auto bg-amber-500 hover:bg-amber-600 text-white font-black text-base px-10 py-4 rounded-2.5xl border-b-6 border-amber-700 shadow-md transition-all font-sans cursor-pointer active:scale-98 flex items-center justify-center gap-2"
                  id="btn-start-arcade"
                >
                  <Play className="w-5 h-5 fill-white" />
                  <span>Ready, Set, POP!</span>
                </button>
              </div>
            )}

            {/* PLAYING STATE */}
            {arcadeState === "playing" && arcadeTarget && (
              <div className="space-y-4">
                {/* Active Target Banner */}
                <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-3xl p-4 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-3 relative overflow-hidden">
                  <div className="absolute right-0 top-0 bottom-0 w-24 bg-white/5 skew-x-12 pointer-events-none" />
                  <div className="flex items-center gap-3">
                    <span className="text-3xl filter drop-shadow-xs">🎈</span>
                    <div>
                      <span className="text-[9px] uppercase tracking-widest font-black text-purple-200 font-sans block">
                        Your Mission Target:
                      </span>
                      <h4 className="text-lg font-black tracking-wide font-sans leading-none mt-0.5">
                        Pop {arcadeTarget.text}
                      </h4>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => speakText(`The target shape is: ${arcadeTarget.speech}`)}
                      className="p-2 bg-white/10 hover:bg-white/20 transition-colors rounded-xl flex items-center gap-1.5 text-xs font-black"
                      title="Listen to Target"
                    >
                      <Volume2 className="w-4.5 h-4.5" />
                      <span>Hear Rule</span>
                    </button>
                  </div>
                </div>

                {/* Score & Time Bar */}
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-white border border-slate-200 rounded-2xl p-3 text-center shadow-xxs">
                    <span className="block text-[9px] text-slate-500 font-black uppercase font-sans tracking-wide">
                      Arcade Score
                    </span>
                    <span className="text-lg font-black text-purple-950 font-mono">
                      {arcadeScore}
                    </span>
                  </div>

                  <div className="bg-white border border-slate-200 rounded-2xl p-3 text-center shadow-xxs">
                    <span className="block text-[9px] text-slate-500 font-black uppercase font-sans tracking-wide">
                      Time Left
                    </span>
                    <div className="flex items-center justify-center gap-1 text-rose-600">
                      <Timer className="w-4 h-4 animate-pulse shrink-0" />
                      <span className="text-lg font-black font-mono">{arcadeTimeLeft}s</span>
                    </div>
                  </div>

                  <div className="bg-white border border-slate-200 rounded-2xl p-3 text-center shadow-xxs">
                    <span className="block text-[9px] text-slate-500 font-black uppercase font-sans tracking-wide">
                      High Score
                    </span>
                    <span className="text-lg font-black text-slate-800 font-mono">
                      {Math.max(arcadeHighScore, arcadeScore)}
                    </span>
                  </div>
                </div>

                {/* Sky Floating Stage Wrapper */}
                <div className="relative w-full h-[400px] overflow-hidden bg-gradient-to-b from-sky-200 via-sky-100 to-amber-50/50 rounded-3xl border-4 border-dashed border-sky-300 relative select-none">
                  {/* Miniature Floating Clouds Decoration */}
                  <div className="absolute top-8 left-[10%] opacity-40 text-4xl animate-pulse pointer-events-none">☁️</div>
                  <div className="absolute top-24 right-[15%] opacity-30 text-5xl animate-pulse pointer-events-none">☁️</div>
                  <div className="absolute bottom-16 left-[40%] opacity-20 text-3xl pointer-events-none">☁️</div>

                  {/* Balloons loop */}
                  {balloons.map((b) => {
                    if (b.isPopped) return null;
                    return (
                      <motion.button
                        key={b.id}
                        onClick={() => handlePopBalloon(b)}
                        className={`absolute flex flex-col items-center justify-center w-14 h-18 rounded-t-full rounded-b-[70%] border-2 border-b-4 shadow-sm cursor-pointer transition-transform duration-75 select-none active:scale-90 ${b.color}`}
                        style={{
                          left: `${b.x}%`,
                          top: `${b.y}%`,
                          transform: "translate(-50%, -50%)"
                        }}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        id={`btn-balloon-${b.id}`}
                      >
                        {/* Balloon Highlight reflection overlay */}
                        <div className="absolute top-1.5 left-1.5 w-2.5 h-2.5 bg-white/40 rounded-full blur-xxs pointer-events-none" />

                        {/* Balloon Content */}
                        <span className="text-3xl filter drop-shadow-xxs pointer-events-none">
                          {b.item.emoji}
                        </span>
                        <span className="text-[7.5px] font-black tracking-wide leading-none pointer-events-none truncate max-w-[50px] uppercase font-sans block mt-1">
                          {b.item.name}
                        </span>

                        {/* Balloon string string hanging below */}
                        <div className="absolute w-[1px] h-6 bg-slate-400/50 -bottom-6 left-1/2 -translate-x-1/2 pointer-events-none" />
                      </motion.button>
                    );
                  })}

                  {/* Floating +Points animations */}
                  <AnimatePresence>
                    {poppedFloatingText.map((t) => (
                      <motion.div
                        key={t.id}
                        initial={{ opacity: 1, scale: 0.8, y: `${t.y}%` }}
                        animate={{ opacity: 0, scale: 1.6, y: `${t.y - 12}%` }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="absolute text-sm font-black font-sans z-10 pointer-events-none drop-shadow-sm select-none"
                        style={{ left: `${t.x}%`, transform: "translateX(-50%)" }}
                      >
                        <span className={t.text.includes("+") ? "text-emerald-500" : "text-rose-500"}>
                          {t.text}
                        </span>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </div>
            )}

            {/* GAMEOVER SCOREBOARD STATE */}
            {arcadeState === "gameover" && (
              <div className="bg-gradient-to-b from-purple-950 to-indigo-950 text-white rounded-3xl p-6 md:p-8 text-center space-y-6 max-w-md mx-auto shadow-xl border-4 border-purple-800">
                <div className="space-y-2">
                  <motion.div
                    initial={{ rotate: -20, scale: 0.3 }}
                    animate={{ rotate: 0, scale: 1 }}
                    className="inline-block"
                  >
                    <Trophy className="w-16 h-16 text-yellow-400 mx-auto animate-bounce filter drop-shadow-md" />
                  </motion.div>
                  <h3 className="text-2xl font-black font-sans">
                    Fabulous Popping! 🎉
                  </h3>
                  <p className="text-xs text-purple-200 font-bold font-sans">
                    Sidharth is so proud of you! You have learned the shapes beautifully!
                  </p>
                </div>

                {/* Stars rating visual */}
                <div className="flex justify-center gap-2 text-3xl">
                  <Star className={`w-8 h-8 ${arcadeScore >= 20 ? "text-yellow-400 fill-yellow-400" : "text-purple-700"}`} />
                  <Star className={`w-8 h-8 ${arcadeScore >= 60 ? "text-yellow-400 fill-yellow-400" : "text-purple-700"}`} />
                  <Star className={`w-8 h-8 ${arcadeScore >= 120 ? "text-yellow-400 fill-yellow-400" : "text-purple-700"}`} />
                </div>

                <div className="bg-white/10 rounded-2xl p-4 border border-white/5 space-y-1">
                  <span className="block text-[9px] uppercase tracking-wider font-black text-purple-300 font-sans">
                    Final Score
                  </span>
                  <span className="text-3.5xl font-black font-mono text-yellow-300">
                    {arcadeScore} Points
                  </span>
                  <span className="block text-[9px] text-purple-200 font-bold font-sans">
                    {arcadeScore >= 120 
                      ? "🏆 Shapes Grandmaster Medal!" 
                      : arcadeScore >= 60 
                        ? "🌟 Shape Popper Expert Badge!" 
                        : "👍 Nice job! Practice makes perfect!"}
                  </span>
                </div>

                <div className="text-xs font-bold text-purple-300">
                  Best Score record: <span className="font-mono text-white font-black">{Math.max(arcadeHighScore, arcadeScore)} pts</span>
                </div>

                <button
                  onClick={startArcadeGame}
                  className="w-full bg-amber-500 hover:bg-amber-600 text-white font-black text-sm py-4 rounded-2xl border-b-4 border-amber-700 shadow-md transition-all font-sans cursor-pointer active:scale-98 flex items-center justify-center gap-2"
                  id="btn-restart-arcade"
                >
                  <RefreshCw className="w-4 h-4 animate-spin-slow" />
                  <span>PLAY AGAIN</span>
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
