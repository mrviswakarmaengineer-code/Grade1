import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Leaf, Heart, Trees, CloudSun, CheckCircle, XCircle, Trophy, 
  HelpCircle, ArrowRight, Droplet, Sun, Waves, Sparkles, RefreshCw, Info 
} from "lucide-react";
import { playSuccessSound } from "../lib/audio";

interface EvsSubjectProps {
  onScoreUpdate: (score: number) => void;
  activeTopic?: "plant" | "sink-float" | "food-sort" | "states-of-matter" | "senses" | "living-nonliving" | "quiz" | null;
  setActiveTopic?: (topic: "plant" | "sink-float" | "food-sort" | "states-of-matter" | "senses" | "living-nonliving" | "quiz" | null) => void;
}

interface EvsQuestion {
  id: number;
  category: "Body & Habits" | "Plants & Animals" | "Weather & Earth";
  question: string;
  options: { text: string; isCorrect: boolean; emoji: string }[];
  explanation: string;
  hint: string;
}

const EVS_QUESTIONS: EvsQuestion[] = [
  {
    id: 1,
    category: "Body & Habits",
    question: "How do we keep our teeth clean and healthy?",
    options: [
      { text: "Brush them twice a day", isCorrect: true, emoji: "🪥" },
      { text: "Eat chocolates before bedtime", isCorrect: false, emoji: "🍫" },
      { text: "Do not brush at all", isCorrect: false, emoji: "🦷" }
    ],
    explanation: "Excellent! Brushing twice daily (morning and night) keeps our teeth sparkling and free of germs! 🦷✨",
    hint: "Think about the tool we use with toothpaste!"
  },
  {
    id: 2,
    category: "Plants & Animals",
    question: "Which of these is a vegetable that grows underground?",
    options: [
      { text: "Carrot", isCorrect: true, emoji: "🥕" },
      { text: "Apple", isCorrect: false, emoji: "🍎" },
      { text: "Rose", isCorrect: false, emoji: "🌹" }
    ],
    explanation: "Fantastic! Carrots grow deep inside the soil, and they are delicious and sweet to eat! 🥕🐇",
    hint: "Bunny rabbits love to eat this orange veggie!"
  },
  {
    id: 3,
    category: "Weather & Earth",
    question: "What should you carry with you on a rainy day to stay dry?",
    options: [
      { text: "Sunglasses", isCorrect: false, emoji: "🕶️" },
      { text: "Umbrella", isCorrect: true, emoji: "☂️" },
      { text: "Woolen Scarf", isCorrect: false, emoji: "🧣" }
    ],
    explanation: "Perfect! An umbrella or a raincoat protects us from getting wet in the rains! 🌧️☂️",
    hint: "It opens up like a canopy over your head!"
  },
  {
    id: 4,
    category: "Plants & Animals",
    question: "Which animal is known as the King of the Jungle?",
    options: [
      { text: "Lion", isCorrect: true, emoji: "🦁" },
      { text: "Squirrel", isCorrect: false, emoji: "🐿️" },
      { text: "Goldfish", isCorrect: false, emoji: "🐟" }
    ],
    explanation: "Rawr! The Lion is the King of the Jungle because of its strong roar and majestic mane! 🦁👑",
    hint: "He says ROAR and has a big golden mane!"
  },
  {
    id: 5,
    category: "Body & Habits",
    question: "What should we do before and after eating our food?",
    options: [
      { text: "Wash our hands with soap", isCorrect: true, emoji: "🧼" },
      { text: "Play with toys in the mud", isCorrect: false, emoji: "🧸" },
      { text: "Wipe hands on the curtains", isCorrect: false, emoji: "🪟" }
    ],
    explanation: "Spot on! Washing hands with soap and clean water washes away all the tiny germs! 🧼🙌",
    hint: "We use bubbly water to make our hands clean!"
  }
];

// Sink or Float Items
interface ScienceItem {
  id: string;
  name: string;
  emoji: string;
  behavior: "sink" | "float";
  reason: string;
}

const SCIENCE_ITEMS: ScienceItem[] = [
  { id: "apple", name: "Fresh Apple", emoji: "🍎", behavior: "float", reason: "Apples contain 25% air, which makes them float in water!" },
  { id: "stone", name: "Heavy Stone", emoji: "🪨", behavior: "sink", reason: "Stones are heavy and dense, so they sink straight to the bottom!" },
  { id: "duck", name: "Toy Duck", emoji: "🦆", behavior: "float", reason: "This plastic toy is hollow and filled with air, so it floats!" },
  { id: "key", name: "Metal Key", emoji: "🔑", behavior: "sink", reason: "Metal is heavy and packed tightly, causing it to sink." },
  { id: "leaf", name: "Green Leaf", emoji: "🍃", behavior: "float", reason: "Leaves are light and flat, easily resting on top of the water." }
];

// Healthy Food Sorting Items
interface FoodItem {
  id: string;
  name: string;
  emoji: string;
  type: "healthy" | "treat";
  reason: string;
}

const FOOD_ITEMS: FoodItem[] = [
  { id: "broccoli", name: "Broccoli", emoji: "🥦", type: "healthy", reason: "Veggie power! Broccoli has vitamins that keep you healthy!" },
  { id: "apple", name: "Apple", emoji: "🍎", type: "healthy", reason: "Fruity treat! Apples give you quick energy and clean teeth!" },
  { id: "milk", name: "Milk", emoji: "🥛", type: "healthy", reason: "Dairy boost! Milk has calcium for super strong bones!" },
  { id: "donut", name: "Donut", emoji: "🍩", type: "treat", reason: "Sweet snack! Best eaten as a treat once in a while!" },
  { id: "fries", name: "Fries", emoji: "🍟", type: "treat", reason: "Salty treat! Fried potatoes are tasty occasionally, but not every day!" },
  { id: "fish", name: "Fish", emoji: "🐟", type: "healthy", reason: "Brain food! Fish gives your brain nutrients to think fast!" },
  { id: "candy", name: "Candy", emoji: "🍬", type: "treat", reason: "Sugar overload! Too much candy can give you cavities, so eat sparingly!" },
  { id: "water", name: "Water", emoji: "💧", type: "healthy", reason: "Hydration hero! Drinking clean water is the best way to stay refreshed!" }
];

// Sense Organs Items
interface SenseItem {
  id: string;
  name: string;
  emoji: string;
  correctOrgan: "eyes" | "ears" | "nose" | "tongue" | "skin";
  description: string;
  funFact: string;
}

const SENSE_ITEMS: SenseItem[] = [
  { id: "rainbow", name: "Beautiful Rainbow", emoji: "🌈", correctOrgan: "eyes", description: "To see all the bright and lovely colors around you!", funFact: "Our eyes work like tiny cameras to capture light!" },
  { id: "drum", name: "Beating Drum", emoji: "🥁", correctOrgan: "ears", description: "To hear loud rhythmic beats and bouncy music!", funFact: "Our ears have tiny bones that vibrate when sound waves hit them!" },
  { id: "perfume", name: "Fragrant Rose", emoji: "🌹", correctOrgan: "nose", description: "To smell sweet, fresh, and lovely floral scents!", funFact: "Your nose can remember and recognize thousands of different smells!" },
  { id: "icecream", name: "Sweet Ice Cream", emoji: "🍦", correctOrgan: "tongue", description: "To taste sweet, cold, and delicious flavors!", funFact: "The tongue has thousands of microscopic bumps called taste buds!" },
  { id: "cactus", name: "Prickly Cactus", emoji: "🌵", correctOrgan: "skin", description: "To feel sharp, prickly, or rough textures!", funFact: "Skin is your body's largest organ and is full of tiny touch sensors!" },
  { id: "bell", name: "Ringing Bell", emoji: "🔔", correctOrgan: "ears", description: "To hear clear chiming and ringing sounds!", funFact: "Hearing helps you notice objects even when you aren't looking at them!" },
  { id: "lemon", name: "Sour Lemon", emoji: "🍋", correctOrgan: "tongue", description: "To taste sour, tangy, and zesty citrus flavors!", funFact: "Taste buds help protect us by warning if something is too sour or bitter to eat!" },
  { id: "sun", name: "Warm Sunshine", emoji: "☀️", correctOrgan: "skin", description: "To feel cozy warmth radiating on your face and body!", funFact: "Your skin has special thermoreceptors that detect heat and cold!" }
];

interface LivingItem {
  id: string;
  name: string;
  emoji: string;
  isLiving: boolean;
  type: string;
  onFeed: string;
  onWater: string;
  onTickle: string;
  why: string;
}

const LIVING_LAB_ITEMS: LivingItem[] = [
  {
    id: "puppy",
    name: "Puppy",
    emoji: "🐶",
    isLiving: true,
    type: "Animal",
    onFeed: "Yum! The puppy happily gobbles down the dog food, wags its tail, and says 'Woof!' 🐶 Living things need food for energy!",
    onWater: "Gulp gulp! The puppy drinks the cool water from its bowl. Living things need water to survive!",
    onTickle: "Aww! The puppy rolls over, pants happily, and wags its tail! Living things feel and react to touch!",
    why: "A Puppy is a LIVING thing because it breathes, eats, grows, moves on its own, and has feelings! 🐕"
  },
  {
    id: "plant",
    name: "Rose Plant",
    emoji: "🌹",
    isLiving: true,
    type: "Plant",
    onFeed: "Plants can't eat solid food! Instead, they make their own food in their green leaves using Sunlight! ☀️🌱",
    onWater: "Wonderful! The soil drinks up the water, and the green leaves perk up! Living things need water to grow!",
    onTickle: "You touch the soft flower petals. Some special plants (like Touch-Me-Not) even fold up when touched! They respond to their surroundings!",
    why: "A Rose Plant is a LIVING thing because it breathes air, drinks water, makes its own food, and grows from a tiny seed into a flower! 🌹"
  },
  {
    id: "baby",
    name: "Sweet Baby",
    emoji: "👶",
    isLiving: true,
    type: "Human",
    onFeed: "Yummy! The baby drinks milk from a bottle and smiles brightly. Living things need nutritious food to grow tall!",
    onWater: "Sip sip! The baby drinks water. All living things need water to stay healthy and active!",
    onTickle: "Hehehe! The baby giggles and wiggles its tiny toes! Living things feel emotions and react to play!",
    why: "A Baby is a LIVING thing because it grows taller every year, breathes, eats, feels, and moves! 👶"
  },
  {
    id: "teddy",
    name: "Teddy Bear",
    emoji: "🧸",
    isLiving: false,
    type: "Toy",
    onFeed: "The teddy bear just sits there quietly. Non-living things do not eat food or get hungry!",
    onWater: "Oh no! Getting the teddy bear wet just makes its plush fur soggy. Non-living things do not need water!",
    onTickle: "You tickle the teddy bear, but it stays perfectly still. Non-living things cannot feel or laugh!",
    why: "A Teddy Bear is a NON-LIVING thing because it is made of fabric. It cannot grow, breathe, eat, or move by itself! 🧸"
  },
  {
    id: "car",
    name: "Toy Car",
    emoji: "🚗",
    isLiving: false,
    type: "Machine",
    onFeed: "You place food on the car, but nothing happens. Non-living things do not eat, chew, or digest food!",
    onWater: "Splash! Water just slides off the shiny red paint. Non-living things do not drink water!",
    onTickle: "You tickle the bumper, but the toy car doesn't move or giggle. Non-living things do not have feelings!",
    why: "A Toy Car is a NON-LIVING thing because it doesn't grow, breathe, or move on its own (unless a human pushes it)! 🚗"
  },
  {
    id: "robot",
    name: "Cute Robot",
    emoji: "🤖",
    isLiving: false,
    type: "Electronic",
    onFeed: "Beep boop! The robot doesn't eat food, it only needs battery electricity! 🔋 Non-living things do not eat food!",
    onWater: "DANGER! Water might rust the robot's circuits! Non-living things don't drink water!",
    onTickle: "Beep! The robot flashes its lights and plays a digital sound! But it does not actually feel or giggle; it is just a pre-programmed metal machine!",
    why: "A Robot is a NON-LIVING thing because it doesn't breathe, grow, eat, or reproduce, even though it can move with motors! 🤖"
  }
];

interface PlantPart {
  id: string;
  name: string;
  emoji: string;
  funName: string;
  description: string;
  teacherTip: string;
  hint: string;
  placementY: string;
  placementX: string;
}

const PLANT_PARTS: PlantPart[] = [
  {
    id: "flower",
    name: "Flower",
    emoji: "🌸",
    funName: "The Beautiful Blossom",
    description: "Flowers make seeds so new plants can grow! Their bright colors and sweet smells attract bees and butterflies to help with pollination.",
    teacherTip: "Teacher Tip: Flowers are like the plant's colorful invitations to insects!",
    hint: "I am bright, colorful, sweet-smelling, and attract bees to make seeds!",
    placementY: "top-[12%]",
    placementX: "left-[50%]"
  },
  {
    id: "fruit",
    name: "Fruit",
    emoji: "🍎",
    funName: "The Seed Protector",
    description: "Fruits grow from flowers and protect the seeds hidden inside. Many fruits are sweet so animals eat them and scatter the seeds elsewhere!",
    teacherTip: "Teacher Tip: Every apple, tomato, and cucumber you eat was once a flower!",
    hint: "I grow from the flower, protect seeds inside, and make a delicious snack!",
    placementY: "top-[32%]",
    placementX: "left-[32%]"
  },
  {
    id: "leaf",
    name: "Leaf",
    emoji: "🍃",
    funName: "The Solar Kitchen",
    description: "Leaves catch sunlight to cook food for the plant using water and air! This magic cooking process is called Photosynthesis.",
    teacherTip: "Teacher Tip: Leaves are green because of chlorophyll, which acts like tiny solar panels!",
    hint: "I am flat, green, catch sunlight, and cook food for the whole plant!",
    placementY: "top-[48%]",
    placementX: "left-[68%]"
  },
  {
    id: "stem",
    name: "Stem",
    emoji: "🟢",
    funName: "The Water Elevator",
    description: "The stem is like a strong straw! It keeps the plant standing tall and carries water and nutrients from the roots up to all the leaves and flowers.",
    teacherTip: "Teacher Tip: Tree trunks are actually giant woody stems!",
    hint: "I act like a sturdy trunk or straw, keeping the plant tall and carrying water!",
    placementY: "top-[64%]",
    placementX: "left-[50%]"
  },
  {
    id: "roots",
    name: "Roots",
    emoji: "🤎",
    funName: "The Anchor & Drinker",
    description: "Roots live underground. They hold the plant firmly in the soil so it doesn't blow away, and soak up water and minerals from the earth.",
    teacherTip: "Teacher Tip: Some roots, like carrots and radishes, store extra food for the plant!",
    hint: "I am hidden underground, drinking water and holding the plant in place!",
    placementY: "top-[86%]",
    placementX: "left-[50%]"
  }
];

export default function EvsSubject({ onScoreUpdate, activeTopic: externalActiveTopic, setActiveTopic: externalSetActiveTopic }: EvsSubjectProps) {
  const [internalActiveTopic, setInternalActiveTopic] = useState<"plant" | "sink-float" | "food-sort" | "states-of-matter" | "senses" | "living-nonliving" | "quiz" | null>(null);
  
  const activeTopic = externalActiveTopic !== undefined ? externalActiveTopic : internalActiveTopic;
  const setActiveTopic = externalSetActiveTopic !== undefined ? externalSetActiveTopic : setInternalActiveTopic;

  // 1. Plant Grower State
  const [waterCount, setWaterCount] = useState(0);
  const [sunCount, setSunCount] = useState(0);
  const [plantStage, setPlantStage] = useState(0); // 0: Seed, 1: Sprout, 2: Bud, 3: Flower!
  const [plantScoreAwarded, setPlantScoreAwarded] = useState(false);

  // Parts of the Plant State
  const [plantPartsSortState, setPlantPartsSortState] = useState<{ [key: string]: boolean }>({});
  const [selectedPlantPartTarget, setSelectedPlantPartTarget] = useState<PlantPart | null>(null);
  const [plantPartsFeedback, setPlantPartsFeedback] = useState<string>("Experienced Teacher Tip: Tap on any flashing '?' circle on the plant to identify the part and learn its function!");
  const [plantPartsScoreAwarded, setPlantPartsScoreAwarded] = useState(false);
  const [labeledCount, setLabeledCount] = useState<string[]>([]);
  const [plantSubTopic, setPlantSubTopic] = useState<"grower" | "parts">("grower");

  // 2. Sink or Float State
  const [placedItems, setPlacedItems] = useState<{ [key: string]: "idle" | "testing" | "water" }>({});
  const [sinkFloatExplanation, setSinkFloatExplanation] = useState<string>("Click an item below to drop it into the water tank! Will it sink or float?");
  const [testedCount, setTestedCount] = useState<string[]>([]);
  const [sinkFloatScoreAwarded, setSinkFloatScoreAwarded] = useState(false);

  // 3. Food Sort State
  const [sortedFood, setSortedFood] = useState<{ [key: string]: "idle" | "healthy" | "treat" }>({});
  const [foodFeedback, setFoodFeedback] = useState<string>("Help sort the items below! Click a food, then choose where it belongs.");
  const [selectedFood, setSelectedFood] = useState<FoodItem | null>(null);
  const [sortedCount, setSortedCount] = useState<string[]>([]);
  const [foodScoreAwarded, setFoodScoreAwarded] = useState(false);

  // 4. States of Matter State
  const [temperature, setTemperature] = useState(-10); // in °C
  const [statesScoreAwarded, setStatesScoreAwarded] = useState(false);
  const [visitedStates, setVisitedStates] = useState<string[]>(["solid"]); // Starts in solid (-10°C)

  // 5. Sense Organs State
  const [selectedSenseItem, setSelectedSenseItem] = useState<SenseItem | null>(null);
  const [matchedSenses, setMatchedSenses] = useState<{ [key: string]: string }>({}); // map of itemId -> organId
  const [sensesFeedback, setSensesFeedback] = useState<string>("Select an item from the sensory basket and match it with the correct sense organ!");
  const [matchedSenseCount, setMatchedSenseCount] = useState<string[]>([]);
  const [sensesScoreAwarded, setSensesScoreAwarded] = useState(false);

  // 6. Living vs Non-Living State
  const [selectedLabTool, setSelectedLabTool] = useState<"feed" | "water" | "tickle" | null>(null);
  const [selectedLabItem, setSelectedLabItem] = useState<LivingItem | null>(null);
  const [labActionReaction, setLabActionReaction] = useState<string>("Welcome to the Curiosity Lab! Select a Test Tool from the left, then click any item on the shelf to test its life reactions!");
  const [livingSortState, setLivingSortState] = useState<{ [key: string]: "idle" | "living" | "nonliving" }>({});
  const [sortedLivingCount, setSortedLivingCount] = useState<string[]>([]);
  const [livingScoreAwarded, setLivingScoreAwarded] = useState(false);
  const [isClassifyChallenge, setIsClassifyChallenge] = useState(false);
  const [livingFeedback, setLivingFeedback] = useState<string>("Awesome! Now let's put your knowledge to the test. Click any object, then place it in the Living or Non-Living box!");

  // Quiz State
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOptIdx, setSelectedOptIdx] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [showExplanation, setShowExplanation] = useState(false);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    if (activeTopic === null) {
      setSelectedFood(null);
      setSelectedSenseItem(null);
      setSelectedLabItem(null);
      setSelectedLabTool(null);
      setIsClassifyChallenge(false);
      setSelectedPlantPartTarget(null);
      setPlantSubTopic("grower");
    }
  }, [activeTopic]);

  const activeQuest = EVS_QUESTIONS[currentIdx];

  // Helper actions for Plant Grower
  const handleWaterPlant = () => {
    if (plantStage >= 3) return;
    setWaterCount(prev => prev + 1);
    checkPlantGrowth(waterCount + 1, sunCount);
  };

  const handleSunPlant = () => {
    if (plantStage >= 3) return;
    setSunCount(prev => prev + 1);
    checkPlantGrowth(waterCount, sunCount + 1);
  };

  const checkPlantGrowth = (water: number, sun: number) => {
    // Stage thresholds
    if (plantStage === 0 && water >= 2 && sun >= 2) {
      setPlantStage(1);
      playSuccessSound();
    } else if (plantStage === 1 && water >= 4 && sun >= 4) {
      setPlantStage(2);
      playSuccessSound();
    } else if (plantStage === 2 && water >= 6 && sun >= 6) {
      setPlantStage(3);
      playSuccessSound();
      if (!plantScoreAwarded) {
        setScore(prev => prev + 25);
        onScoreUpdate(25);
        setPlantScoreAwarded(true);
      }
    }
  };

  const resetPlantGrower = () => {
    setWaterCount(0);
    setSunCount(0);
    setPlantStage(0);
  };

  // Helper actions for Parts of the Plant Labeling Game
  const handleIdentifyPlantPart = (part: PlantPart, chosenPartId: string) => {
    const isCorrect = part.id === chosenPartId;
    if (isCorrect) {
      setPlantPartsSortState(prev => ({ ...prev, [part.id]: true }));
      setPlantPartsFeedback(`Perfect! EVS Science Teacher Tip: This is indeed the ${part.name}! ${part.description}`);
      playSuccessSound();

      if (!labeledCount.includes(part.id)) {
        const updated = [...labeledCount, part.id];
        setLabeledCount(updated);
        setScore(prev => prev + 10);
        onScoreUpdate(10);

        // If all 5 parts are correctly labeled, award bonus
        if (updated.length === PLANT_PARTS.length && !plantPartsScoreAwarded) {
          setScore(prev => prev + 25);
          onScoreUpdate(25);
          setPlantPartsScoreAwarded(true);
        }
      }
    } else {
      setPlantPartsFeedback(`Oops! Let's examine closer. ${part.hint} Try again!`);
    }
  };

  const resetPlantPartsGame = () => {
    setPlantPartsSortState({});
    setSelectedPlantPartTarget(null);
    setPlantPartsFeedback("Experienced Teacher Tip: Tap on any flashing '?' circle on the plant to identify the part and learn its function!");
    setLabeledCount([]);
  };

  // Helper actions for Sink or Float
  const handleTestItem = (item: ScienceItem) => {
    if (placedItems[item.id] === "water") return;
    
    // Set status to testing
    setPlacedItems(prev => ({ ...prev, [item.id]: "water" }));
    setSinkFloatExplanation(`The ${item.name} is dropping... Splash! It ${item.behavior}s! ${item.reason}`);
    playSuccessSound();

    if (!testedCount.includes(item.id)) {
      const updatedTests = [...testedCount, item.id];
      setTestedCount(updatedTests);
      
      // Award points for investigating
      setScore(prev => prev + 5);
      onScoreUpdate(5);

      if (updatedTests.length === SCIENCE_ITEMS.length && !sinkFloatScoreAwarded) {
        setScore(prev => prev + 15);
        onScoreUpdate(15);
        setSinkFloatScoreAwarded(true);
      }
    }
  };

  const resetSinkFloat = () => {
    setPlacedItems({});
    setTestedCount([]);
    setSinkFloatExplanation("Click an item below to drop it into the water tank! Will it sink or float?");
  };

  // Helper actions for Food Sorting
  const handleSortFood = (food: FoodItem, targetType: "healthy" | "treat") => {
    if (food.type === targetType) {
      setSortedFood(prev => ({ ...prev, [food.id]: targetType }));
      setFoodFeedback(`Correct! ${food.emoji} ${food.name}: ${food.reason}`);
      playSuccessSound();
      setSelectedFood(null);

      if (!sortedCount.includes(food.id)) {
        const updated = [...sortedCount, food.id];
        setSortedCount(updated);
        setScore(prev => prev + 5);
        onScoreUpdate(5);

        // If sorted 5 correct items, award bonus
        if (updated.length >= 5 && !foodScoreAwarded) {
          setScore(prev => prev + 15);
          onScoreUpdate(15);
          setFoodScoreAwarded(true);
        }
      }
    } else {
      setFoodFeedback(`Oops! ${food.emoji} ${food.name} is actually better suited as a ${food.type === "healthy" ? "Healthy Food for every day" : "Treat for once in a while"}. Try again!`);
    }
  };

  const resetFoodSort = () => {
    setSortedFood({});
    setSortedCount([]);
    setSelectedFood(null);
    setFoodFeedback("Help sort the items below! Click a food, then choose where it belongs.");
  };

  // Helper actions for States of Matter
  const handleAdjustTemp = (amount: number) => {
    setTemperature(prev => {
      const nextTemp = Math.max(-30, Math.min(150, prev + amount));
      
      // Determine state of nextTemp
      let stateName = "solid";
      if (nextTemp > 100) {
        stateName = "gas";
      } else if (nextTemp >= 0) {
        stateName = "liquid";
      }

      if (!visitedStates.includes(stateName)) {
        const nextVisited = [...visitedStates, stateName];
        setVisitedStates(nextVisited);
        setScore(prevScore => prevScore + 10);
        onScoreUpdate(10);

        if (nextVisited.length === 3 && !statesScoreAwarded) {
          setScore(prevScore => prevScore + 15);
          onScoreUpdate(15);
          setStatesScoreAwarded(true);
        }
      }

      return nextTemp;
    });
    playSuccessSound();
  };

  const getMatterStateInfo = (temp: number) => {
    if (temp < 0) {
      return {
        state: "Solid (Ice Cube 🧊❄️)",
        desc: "Particles are packed tightly together and cannot move much, they just vibrate in place!",
        particleBehavior: "shaking tightly",
        color: "text-blue-600 bg-blue-50 border-blue-200",
        particlesCount: 16
      };
    } else if (temp <= 100) {
      return {
        state: "Liquid (Water 💧🌊)",
        desc: "Particles are close together but can slide and roll past each other easily!",
        particleBehavior: "flowing smoothly",
        color: "text-sky-600 bg-sky-50 border-sky-200",
        particlesCount: 12
      };
    } else {
      return {
        state: "Gas (Steam/Vapor 💨🌫️)",
        desc: "Particles have lots of energy and bounce around rapidly, flying far apart!",
        particleBehavior: "bouncing rapidly",
        color: "text-amber-600 bg-amber-50 border-amber-200",
        particlesCount: 6
      };
    }
  };

  const resetStatesOfMatter = () => {
    setTemperature(-10);
    setVisitedStates(["solid"]);
  };

  // Helper actions for Sense Organs Matcher
  const handleMatchSense = (item: SenseItem, organ: "eyes" | "ears" | "nose" | "tongue" | "skin") => {
    if (item.correctOrgan === organ) {
      setMatchedSenses(prev => ({ ...prev, [item.id]: organ }));
      
      const organLabel = 
        organ === "eyes" ? "Eyes 👁️ (Sight)" : 
        organ === "ears" ? "Ears 👂 (Hearing)" : 
        organ === "nose" ? "Nose 👃 (Smell)" : 
        organ === "tongue" ? "Tongue 👅 (Taste)" : 
        "Skin ✋ (Touch)";

      setSensesFeedback(`Amazing! ${item.emoji} ${item.name} is experienced using your ${organLabel}! ${item.description} Fun Fact: ${item.funFact}`);
      playSuccessSound();
      setSelectedSenseItem(null);

      if (!matchedSenseCount.includes(item.id)) {
        const updated = [...matchedSenseCount, item.id];
        setMatchedSenseCount(updated);
        setScore(prev => prev + 5);
        onScoreUpdate(5);

        if (updated.length >= 5 && !sensesScoreAwarded) {
          setScore(prev => prev + 15);
          onScoreUpdate(15);
          setSensesScoreAwarded(true);
        }
      }
    } else {
      const organName = 
        organ === "eyes" ? "Eyes 👁️" : 
        organ === "ears" ? "Ears 👂" : 
        organ === "nose" ? "Nose 👃" : 
        organ === "tongue" ? "Tongue 👅" : 
        "Skin ✋";
      setSensesFeedback(`Not quite! Do we use our ${organName} to experience the ${item.emoji} ${item.name}? Try another sense organ!`);
    }
  };

  const resetSenses = () => {
    setMatchedSenses({});
    setMatchedSenseCount([]);
    setSelectedSenseItem(null);
    setSensesFeedback("Select an item from the sensory basket and match it with the correct sense organ!");
  };

  // 6. Living vs Non-Living Actions
  const handleTestLivingItem = (item: LivingItem) => {
    if (!selectedLabTool) {
      setLabActionReaction("Choose a Test Tool first (Feed, Water, or Tickle) on the left side of the lab table!");
      return;
    }

    if (selectedLabTool === "feed") {
      setLabActionReaction(item.onFeed);
    } else if (selectedLabTool === "water") {
      setLabActionReaction(item.onWater);
    } else if (selectedLabTool === "tickle") {
      setLabActionReaction(item.onTickle);
    }
    
    playSuccessSound();
  };

  const handleSortLivingItem = (item: LivingItem, targetCategory: "living" | "nonliving") => {
    const correct = (item.isLiving && targetCategory === "living") || (!item.isLiving && targetCategory === "nonliving");
    
    if (correct) {
      setLivingSortState(prev => ({ ...prev, [item.id]: targetCategory }));
      setLivingFeedback(`Wonderful! ${item.emoji} ${item.name} is indeed a ${targetCategory === "living" ? "Living Thing" : "Non-Living Thing"}! ${item.why}`);
      playSuccessSound();
      setSelectedLabItem(null);

      if (!sortedLivingCount.includes(item.id)) {
        const updated = [...sortedLivingCount, item.id];
        setSortedLivingCount(updated);
        setScore(prev => prev + 5);
        onScoreUpdate(5);

        if (updated.length === LIVING_LAB_ITEMS.length && !livingScoreAwarded) {
          setScore(prev => prev + 25);
          onScoreUpdate(25);
          setLivingScoreAwarded(true);
        }
      }
    } else {
      setLivingFeedback(`Oh! Let's think. Is ${item.emoji} ${item.name} truly a ${targetCategory === "living" ? "Living Thing" : "Non-Living Thing"}? Hint: Does it breathe, eat, grow, and reproduce? Try again!`);
    }
  };

  const resetLivingLab = () => {
    setSelectedLabTool(null);
    setSelectedLabItem(null);
    setLabActionReaction("Welcome to the Curiosity Lab! Select a Test Tool from the left, then click any item on the shelf to test its life reactions!");
    setLivingSortState({});
    setSortedLivingCount([]);
    setIsClassifyChallenge(false);
    setLivingFeedback("Awesome! Now let's put your knowledge to the test. Click any object, then place it in the Living or Non-Living box!");
  };

  // Quiz Actions
  const handleOptionClick = (optIdx: number) => {
    if (isAnswered) return;
    setSelectedOptIdx(optIdx);
    setIsAnswered(true);
    setShowExplanation(true);

    const option = activeQuest.options[optIdx];
    if (option.isCorrect) {
      setScore(prev => prev + 10);
      onScoreUpdate(10);
      playSuccessSound();
    }
  };

  const handleNext = () => {
    if (currentIdx < EVS_QUESTIONS.length - 1) {
      setCurrentIdx(prev => prev + 1);
      setSelectedOptIdx(null);
      setIsAnswered(false);
      setShowExplanation(false);
    } else {
      setCompleted(true);
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedOptIdx(null);
    setIsAnswered(false);
    setScore(0);
    setShowExplanation(false);
    setCompleted(false);
  };

  return (
    <div className="bg-white rounded-3xl border-4 border-emerald-200 p-6 shadow-xl relative overflow-hidden" id="evs-subject-container">
      {/* Decorative leaf backgrounds */}
      <div className="absolute top-2 right-3 opacity-10 select-none text-7xl pointer-events-none">
        🌿
      </div>
      <div className="absolute bottom-2 left-3 opacity-10 select-none text-7xl pointer-events-none">
        🔬
      </div>

      {/* Main Header */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b-2 border-emerald-50 pb-4 mb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center text-xl text-white shadow-xs">
            🔬
          </div>
          <div>
            <h2 className="font-black text-xl text-slate-800 font-sans tracking-tight">
              {activeTopic === "plant" ? "Plant Grower" :
               activeTopic === "sink-float" ? "Sink or Float" :
               activeTopic === "food-sort" ? "Food & Nutrition" :
               activeTopic === "states-of-matter" ? "States of Matter" :
               activeTopic === "senses" ? "Sense Organs" :
               activeTopic === "living-nonliving" ? "Living vs Non-Living Lab" :
               activeTopic === "quiz" ? "Question Quest" :
               "Sidharth's Science Lab"}
            </h2>
            <p className="text-xs text-emerald-600 font-bold font-mono">Teacher: Professor Spark • Interactive Exploration</p>
          </div>
        </div>
        
        {/* Subject Score Counter */}
        <div className="flex items-center gap-2 bg-emerald-50 px-3.5 py-1.5 rounded-full border border-emerald-100 shadow-xxs">
          <Trophy className="w-4 h-4 text-emerald-600 fill-emerald-100" />
          <span className="text-xs font-black text-emerald-950 font-sans">Lab Score: {score}</span>
        </div>
      </div>

      {/* Primary Science Topic Selection Buttons */}
      {activeTopic === null ? (
        <div className="space-y-4 bg-white p-5 rounded-3xl border-2 border-emerald-100 shadow-xs">
          <h3 className="text-sm font-black text-emerald-800 uppercase tracking-widest font-mono">Select a Science Topic:</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            <button
              onClick={() => setActiveTopic("plant")}
              className="py-6 px-4 rounded-3xl font-black text-base flex flex-col items-center justify-center gap-3 transition-all cursor-pointer text-center border-b-8 border-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border-emerald-200 active:scale-95"
              id="btn-topic-plant"
            >
              <span className="text-4xl shrink-0">🌱</span>
              <span className="leading-tight tracking-tight font-sans font-black text-lg">Plant Grower</span>
              <span className="text-[11px] font-medium text-emerald-600/85">Water & Sunshine Botany Lab</span>
            </button>
            <button
              onClick={() => setActiveTopic("sink-float")}
              className="py-6 px-4 rounded-3xl font-black text-base flex flex-col items-center justify-center gap-3 transition-all cursor-pointer text-center border-b-8 border-2 bg-sky-50 hover:bg-sky-100 text-sky-800 border-sky-200 active:scale-95"
              id="btn-topic-sink-float"
            >
              <span className="text-4xl shrink-0">💧</span>
              <span className="leading-tight tracking-tight font-sans font-black text-lg">Sink or Float</span>
              <span className="text-[11px] font-medium text-sky-600/85">Density & Physics Water Tank</span>
            </button>
            <button
              onClick={() => setActiveTopic("food-sort")}
              className="py-6 px-4 rounded-3xl font-black text-base flex flex-col items-center justify-center gap-3 transition-all cursor-pointer text-center border-b-8 border-2 bg-lime-50 hover:bg-lime-100 text-lime-800 border-lime-200 active:scale-95"
              id="btn-topic-food-sort"
            >
              <span className="text-4xl shrink-0">🍎</span>
              <span className="leading-tight tracking-tight font-sans font-black text-lg">Food & Nutrition</span>
              <span className="text-[11px] font-medium text-lime-600/85">Sort Healthy vs Treat Foods</span>
            </button>
            <button
              onClick={() => setActiveTopic("states-of-matter")}
              className="py-6 px-4 rounded-3xl font-black text-base flex flex-col items-center justify-center gap-3 transition-all cursor-pointer text-center border-b-8 border-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-800 border-indigo-200 active:scale-95"
              id="btn-topic-states-of-matter"
            >
              <span className="text-4xl shrink-0">❄️</span>
              <span className="leading-tight tracking-tight font-sans font-black text-lg">States of Matter</span>
              <span className="text-[11px] font-medium text-indigo-600/85">Solid, Liquid & Gas Chamber</span>
            </button>
            <button
              onClick={() => setActiveTopic("senses")}
              className="py-6 px-4 rounded-3xl font-black text-base flex flex-col items-center justify-center gap-3 transition-all cursor-pointer text-center border-b-8 border-2 bg-fuchsia-50 hover:bg-fuchsia-100 text-fuchsia-800 border-fuchsia-200 active:scale-95"
              id="btn-topic-senses"
            >
              <span className="text-4xl shrink-0">👁️</span>
              <span className="leading-tight tracking-tight font-sans font-black text-lg">Sense Organs</span>
              <span className="text-[11px] font-medium text-fuchsia-600/85">Interactive Sensory Matcher</span>
            </button>
            <button
              onClick={() => setActiveTopic("living-nonliving")}
              className="py-6 px-4 rounded-3xl font-black text-base flex flex-col items-center justify-center gap-3 transition-all cursor-pointer text-center border-b-8 border-2 bg-rose-50 hover:bg-rose-100 text-rose-800 border-rose-200 active:scale-95"
              id="btn-topic-living-nonliving"
            >
              <span className="text-4xl shrink-0">🐶</span>
              <span className="leading-tight tracking-tight font-sans font-black text-lg">Living vs Non-Living</span>
              <span className="text-[11px] font-medium text-rose-600/85">Explore & Sort Life Reactions</span>
            </button>
            <button
              onClick={() => setActiveTopic("quiz")}
              className="py-6 px-4 rounded-3xl font-black text-base flex flex-col items-center justify-center gap-3 transition-all cursor-pointer text-center border-b-8 border-2 bg-amber-50 hover:bg-amber-100 text-amber-800 border-amber-200 active:scale-95"
              id="btn-topic-quiz"
            >
              <span className="text-4xl shrink-0">📝</span>
              <span className="leading-tight tracking-tight font-sans font-black text-lg">Question Quest</span>
              <span className="text-[11px] font-medium text-amber-600/85">General Science Questions</span>
            </button>
          </div>
        </div>
      ) : null}

      {/* Plant Grower Experiment */}
      {activeTopic === "plant" && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="space-y-6"
        >
          {/* Plant Sub-navigation Tabs */}
          <div className="flex bg-slate-100 p-1 rounded-xl max-w-xs mx-auto">
            <button
              onClick={() => {
                setPlantSubTopic("grower");
                playSuccessSound();
              }}
              className={`flex-1 py-1.5 text-xs font-black rounded-lg transition-all cursor-pointer ${
                plantSubTopic === "grower"
                  ? "bg-emerald-500 text-white shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
              id="tab-plant-grower"
            >
              🌱 Growth Lab
            </button>
            <button
              onClick={() => {
                setPlantSubTopic("parts");
                playSuccessSound();
              }}
              className={`flex-1 py-1.5 text-xs font-black rounded-lg transition-all cursor-pointer ${
                plantSubTopic === "parts"
                  ? "bg-emerald-500 text-white shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
              id="tab-plant-parts"
            >
              🌸 Parts of Plant
            </button>
          </div>

          {/* MODE A: PLANT GROWTH SIMULATION */}
          {plantSubTopic === "grower" ? (
            <div className="space-y-6">
              {/* Simulation Sandbox Box */}
              <div className="bg-gradient-to-b from-sky-50 to-emerald-50 rounded-3xl p-6 min-h-[250px] relative border border-emerald-100 flex flex-col items-center justify-between shadow-inner">
                {/* Sun and Clouds floating */}
                <div className="absolute top-4 right-6 text-3xl animate-pulse">☀️</div>
                <div className="absolute top-6 left-8 text-2xl opacity-60">☁️</div>

                {/* Growth Stage Graphic */}
                <div className="flex-1 flex flex-col items-center justify-center my-4 min-h-[140px]">
                  <AnimatePresence mode="wait">
                    {plantStage === 0 && (
                      <motion.div 
                        key="seed"
                        initial={{ scale: 0.8 }} 
                        animate={{ scale: 1 }} 
                        exit={{ scale: 0.8, opacity: 0 }}
                        className="flex flex-col items-center"
                      >
                        <div className="text-3xl">🫘</div>
                        <span className="text-[10px] font-black text-slate-400 font-mono tracking-wide mt-2">SEED SLEEPING IN DIRT</span>
                      </motion.div>
                    )}
                    {plantStage === 1 && (
                      <motion.div 
                        key="sprout"
                        initial={{ scale: 0.8, y: 10 }} 
                        animate={{ scale: 1, y: 0 }} 
                        exit={{ scale: 0.8, opacity: 0 }}
                        className="flex flex-col items-center"
                      >
                        <div className="text-4xl animate-bounce">🌱</div>
                        <span className="text-[10px] font-black text-emerald-600 font-mono tracking-wide mt-2">IT SPROUTED! HELLO TINY LEAF!</span>
                      </motion.div>
                    )}
                    {plantStage === 2 && (
                      <motion.div 
                        key="bud"
                        initial={{ scale: 0.8, y: 10 }} 
                        animate={{ scale: 1, y: 0 }} 
                        exit={{ scale: 0.8, opacity: 0 }}
                        className="flex flex-col items-center"
                      >
                        <div className="text-5xl">🌿</div>
                        <span className="text-[10px] font-black text-emerald-700 font-mono tracking-wide mt-2">GROWING BUSHY LEAVES & STEMS</span>
                      </motion.div>
                    )}
                    {plantStage === 3 && (
                      <motion.div 
                        key="flower"
                        initial={{ scale: 0.5, rotate: -45 }} 
                        animate={{ scale: 1.2, rotate: 0 }} 
                        className="flex flex-col items-center"
                      >
                        <div className="text-6xl filter drop-shadow-md animate-bounce">🌻🌸✨</div>
                        <span className="text-xs font-black text-pink-600 font-sans tracking-wide mt-2 flex items-center gap-1">
                          <Sparkles className="w-3.5 h-3.5 text-amber-500 fill-amber-300" />
                          BEAUTIFUL BLOSSOM FLOWER! (+25 Lab Points!)
                        </span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Stats / Goals display */}
                <div className="w-full flex justify-around items-center border-t border-emerald-100/40 pt-4 mt-2">
                  <div className="flex items-center gap-2 bg-white/80 border border-sky-100 px-3 py-1.5 rounded-xl">
                    <Droplet className="w-4 h-4 text-sky-500" />
                    <span className="text-xs font-bold text-sky-950 font-sans">Hydration: {waterCount}</span>
                  </div>
                  <div className="flex items-center gap-2 bg-white/80 border border-amber-100 px-3 py-1.5 rounded-xl">
                    <Sun className="w-4 h-4 text-amber-500" />
                    <span className="text-xs font-bold text-amber-950 font-sans">Sunshine: {sunCount}</span>
                  </div>
                </div>
              </div>

              {/* Control Panel Buttons */}
              <div className="flex gap-3 justify-center">
                <button
                  onClick={handleWaterPlant}
                  disabled={plantStage >= 3}
                  className={`flex-1 py-3 px-4 rounded-xl font-black text-xs transition-all font-sans cursor-pointer flex items-center justify-center gap-1.5 ${
                    plantStage >= 3 
                      ? "bg-slate-100 text-slate-400 cursor-not-allowed border-b-4 border-slate-300" 
                      : "bg-sky-500 hover:bg-sky-600 text-white shadow-md border-b-4 border-sky-700 active:scale-95"
                  }`}
                  id="btn-water-plant"
                >
                  <Droplet className="w-4 h-4" />
                  Pour Water 💧
                </button>
                
                <button
                  onClick={handleSunPlant}
                  disabled={plantStage >= 3}
                  className={`flex-1 py-3 px-4 rounded-xl font-black text-xs transition-all font-sans cursor-pointer flex items-center justify-center gap-1.5 ${
                    plantStage >= 3 
                      ? "bg-slate-100 text-slate-400 cursor-not-allowed border-b-4 border-slate-300" 
                      : "bg-amber-500 hover:bg-amber-600 text-white shadow-md border-b-4 border-amber-700 active:scale-95"
                  }`}
                  id="btn-sun-plant"
                >
                  <Sun className="w-4 h-4" />
                  Add Sunlight ☀️
                </button>

                {plantStage >= 3 && (
                  <button
                    onClick={resetPlantGrower}
                    className="py-3 px-4 rounded-xl font-black text-xs bg-slate-100 text-slate-700 hover:bg-slate-200 border-b-4 border-slate-300 transition-all font-sans cursor-pointer"
                    id="btn-reset-plant"
                  >
                    <RefreshCw className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          ) : (
            /* MODE B: PARTS OF THE PLANT LABELING GAME */
            <div className="space-y-6" id="parts-of-plant-game">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
                {/* Left Column: Interactive plant diagram */}
                <div className="md:col-span-5 bg-gradient-to-b from-sky-50/75 via-emerald-50/20 to-amber-50/40 rounded-3xl relative min-h-[380px] p-4 border border-emerald-100/60 overflow-hidden shadow-inner">
                  {/* Decorative background sun & cloud */}
                  <div className="absolute top-3 right-4 text-xl opacity-60">☀️</div>
                  <div className="absolute top-8 left-3 text-lg opacity-40">☁️</div>

                  {/* Graphic Illustration layer (completely non-clickable, purely visual) */}
                  <div className="absolute inset-0 pointer-events-none flex flex-col justify-between items-center z-10 py-4">
                    {/* Flower emoji on top */}
                    <div className="absolute top-[8%] left-[50%] -translate-x-[50%] text-6xl filter drop-shadow-sm animate-pulse">
                      🌻
                    </div>

                    {/* Fruit emoji hanging left */}
                    <div className="absolute top-[28%] left-[26%] text-3xl filter drop-shadow-xs animate-bounce">
                      🍎
                    </div>

                    {/* Leaf emoji right */}
                    <div className="absolute top-[44%] right-[22%] text-3.5xl filter drop-shadow-xs">
                      🍃
                    </div>

                    {/* Stem - drawn with green block */}
                    <div className="absolute bottom-16 left-[50%] -translate-x-[50%] w-3.5 h-[190px] bg-emerald-500 rounded-full border border-emerald-600 shadow-xxs" />

                    {/* Pot and Soil */}
                    <div className="absolute bottom-0 left-[50%] -translate-x-[50%] w-36 h-16 bg-amber-800 rounded-b-2xl border-t-8 border-amber-600 shadow-md flex items-center justify-center">
                      <span className="text-4xl opacity-90 filter drop-shadow-xxs">🤎🪱</span>
                    </div>
                  </div>

                  {/* Interactive Button target overlay */}
                  {PLANT_PARTS.map((part) => {
                    const isLabeled = plantPartsSortState[part.id] === true;
                    const isSelected = selectedPlantPartTarget?.id === part.id;
                    
                    let positionClass = "";
                    if (part.id === "flower") positionClass = "top-[12%] left-[50%] -translate-x-[50%]";
                    else if (part.id === "fruit") positionClass = "top-[32%] left-[34%] -translate-x-[50%]";
                    else if (part.id === "leaf") positionClass = "top-[46%] left-[68%] -translate-x-[50%]";
                    else if (part.id === "stem") positionClass = "top-[60%] left-[50%] -translate-x-[50%]";
                    else if (part.id === "roots") positionClass = "bottom-[8%] left-[50%] -translate-x-[50%]";

                    return (
                      <button
                        key={part.id}
                        onClick={() => {
                          setSelectedPlantPartTarget(part);
                          setPlantPartsFeedback(isLabeled 
                            ? `You selected the labeled ${part.name}! Let's review its biological function!` 
                            : `You selected a mystery plant part! Can you identify it from the options on the right?`
                          );
                          playSuccessSound();
                        }}
                        className={`absolute ${positionClass} z-20 transition-all flex items-center justify-center cursor-pointer`}
                        id={`btn-target-${part.id}`}
                      >
                        {isLabeled ? (
                          <div className={`w-8 h-8 rounded-full bg-emerald-500 border-2 border-white flex items-center justify-center text-white text-xs font-black shadow-md ${isSelected ? "ring-4 ring-emerald-300 scale-110" : "hover:scale-105"}`}>
                            ✅
                          </div>
                        ) : (
                          <div className={`w-8 h-8 rounded-full bg-rose-500 border-2 border-white flex items-center justify-center text-white text-sm font-black shadow-md animate-pulse ${isSelected ? "ring-4 ring-rose-300 scale-110" : "hover:scale-105"}`}>
                            ?
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Right Column: Botany study board / Identification board */}
                <div className="md:col-span-7 bg-slate-50 border border-slate-200 rounded-3xl p-5 flex flex-col justify-between" id="botany-board">
                  {selectedPlantPartTarget ? (
                    <div className="space-y-4">
                      {/* Header */}
                      <div className="flex items-center gap-3">
                        <span className="text-4xl p-2 bg-white rounded-2xl border border-slate-100 shadow-xxs">
                          {selectedPlantPartTarget.emoji}
                        </span>
                        <div>
                          <span className="text-[9px] font-black uppercase tracking-widest text-emerald-600 font-mono">
                            Specimen Focus
                          </span>
                          <h4 className="text-base font-black text-slate-800 font-sans">
                            {plantPartsSortState[selectedPlantPartTarget.id] 
                              ? `${selectedPlantPartTarget.name} - ${selectedPlantPartTarget.funName}` 
                              : "Mystery Plant Part?"}
                          </h4>
                        </div>
                      </div>

                      {/* Matching choices or Correct facts */}
                      {!plantPartsSortState[selectedPlantPartTarget.id] ? (
                        <div className="space-y-3 bg-white p-4 rounded-2xl border border-slate-200">
                          <p className="text-xs font-black text-slate-700">
                            <span className="text-amber-500 font-black">❓ BOTANY RIDDLE:</span> Read my riddle hint below, and tap my correct scientific name!
                          </p>

                          <div className="bg-amber-50 border border-amber-200 p-3 rounded-xl">
                            <p className="text-xs italic text-amber-900 font-sans leading-relaxed">
                              &ldquo;{selectedPlantPartTarget.hint}&rdquo;
                            </p>
                          </div>

                          <div className="grid grid-cols-2 gap-2">
                            {PLANT_PARTS.map((opt) => (
                              <button
                                key={opt.id}
                                onClick={() => handleIdentifyPlantPart(selectedPlantPartTarget, opt.id)}
                                className="py-2 px-3 bg-slate-50 hover:bg-emerald-50 text-slate-700 hover:text-emerald-950 font-black text-xxs rounded-xl border border-slate-200 hover:border-emerald-300 active:scale-95 transition-all cursor-pointer flex items-center justify-start gap-1.5"
                                id={`btn-opt-${opt.id}`}
                              >
                                <span>{opt.emoji}</span>
                                <span>{opt.name}</span>
                              </button>
                            ))}
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-4 bg-emerald-50/50 p-4 rounded-2xl border border-emerald-100">
                          <div className="space-y-1">
                            <span className="text-[10px] font-black uppercase tracking-wider text-emerald-800 font-sans block">
                              🌱 Biological Function
                            </span>
                            <p className="text-xs text-slate-700 font-bold font-sans leading-relaxed">
                              {selectedPlantPartTarget.description}
                            </p>
                          </div>

                          <div className="bg-white border border-emerald-100 p-3 rounded-xl flex items-start gap-2">
                            <Sparkles className="w-3.5 h-3.5 text-amber-500 fill-amber-200 shrink-0 mt-0.5" />
                            <p className="text-[10px] text-emerald-950 font-black leading-relaxed">
                              {selectedPlantPartTarget.teacherTip}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center text-center py-12 px-4 my-auto space-y-4">
                      <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center text-3xl animate-pulse">
                        🧑‍🏫
                      </div>
                      <div className="space-y-2 max-w-sm">
                        <h4 className="text-sm font-black text-slate-800 font-sans">
                          Let's Study Plant Parts!
                        </h4>
                        <p className="text-xs text-slate-500 font-bold leading-relaxed">
                          Tap on any of the flashing red <span className="text-rose-500 font-black">?</span> targets on the plant illustration to read its biological riddle and label it correctly!
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Teacher Feedback strip */}
                  <div className="bg-slate-100 border border-slate-200 p-3 rounded-2xl flex items-start gap-2 mt-4">
                    <Info className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <p className="text-xs text-slate-700 font-bold font-sans leading-relaxed">
                      {plantPartsFeedback}
                    </p>
                  </div>
                </div>
              </div>

              {/* Progress & Reward Banner */}
              <div className="flex justify-between items-center bg-emerald-50/50 p-3.5 rounded-2xl border border-emerald-100">
                <span className="text-xxs font-black text-emerald-800 font-mono uppercase tracking-wide">
                  {plantPartsScoreAwarded 
                    ? "🏆 EXPERT BOTANIST CERTIFICATE UNLOCKED! (+25 Points!)" 
                    : `🧬 Progress: ${labeledCount.length} / 5 Labeled (Label all for +25 point bonus!)`}
                </span>
                <button
                  onClick={resetPlantPartsGame}
                  className="py-1 px-3 bg-white text-slate-700 rounded-lg text-xxs font-bold hover:bg-slate-100 border transition-all cursor-pointer flex items-center gap-1"
                  id="btn-reset-plant-parts"
                >
                  <RefreshCw className="w-3 h-3" /> Reset Game
                </button>
              </div>
            </div>
          )}
        </motion.div>
      )}

          {/* Sink or Float Experiment */}
          {activeTopic === "sink-float" && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-6"
            >
              {/* Water Tank */}
              <div className="bg-gradient-to-b from-sky-50 via-sky-100 to-sky-300 rounded-3xl p-6 min-h-[220px] relative border-4 border-sky-200 shadow-md flex flex-col justify-between overflow-hidden">
                {/* Surface line */}
                <div className="absolute top-[40%] left-0 w-full h-[3px] bg-sky-200 border-dashed opacity-70 z-0 pointer-events-none" />
                <div className="absolute top-[40%] left-0 w-full h-full bg-sky-500/15 pointer-events-none z-0" />

                {/* Floating Shelf Zone (Top) */}
                <div className="flex items-center justify-around w-full h-[60px] relative z-10 border-b border-sky-200/20">
                  {SCIENCE_ITEMS.map((item) => {
                    const status = placedItems[item.id];
                    if (status !== "water" || item.behavior !== "float") return null;
                    return (
                      <motion.div
                        key={item.id}
                        initial={{ y: -60, opacity: 0 }}
                        animate={{ y: 25, opacity: 1 }}
                        transition={{ type: "spring", stiffness: 60, damping: 10 }}
                        className="flex flex-col items-center select-none text-center"
                      >
                        <span className="text-3xl filter drop-shadow-md">{item.emoji}</span>
                        <span className="bg-emerald-500/90 text-white font-sans text-[8px] font-black px-1.5 py-0.2 rounded-full shadow-xxs">FLOAT</span>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Sinking Floor Zone (Bottom) */}
                <div className="flex items-end justify-around w-full h-[80px] relative z-10">
                  {SCIENCE_ITEMS.map((item) => {
                    const status = placedItems[item.id];
                    if (status !== "water" || item.behavior !== "sink") return null;
                    return (
                      <motion.div
                        key={item.id}
                        initial={{ y: -100, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ type: "bounce", duration: 1 }}
                        className="flex flex-col items-center select-none text-center pb-2"
                      >
                        <span className="text-3xl filter drop-shadow-md">{item.emoji}</span>
                        <span className="bg-rose-500/95 text-white font-sans text-[8px] font-black px-1.5 py-0.2 rounded-full shadow-xxs">SUNK</span>
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              {/* Dynamic Interactive Explanation */}
              <div className="bg-slate-50 border border-slate-200 p-3 rounded-2xl flex items-start gap-2.5 max-w-xl mx-auto">
                <Info className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <p className="text-xs text-slate-700 font-bold font-sans leading-relaxed">{sinkFloatExplanation}</p>
              </div>

              {/* Interactive Shelf of options to drop */}
              <div className="space-y-2">
                <h4 className="text-xxs font-black text-slate-400 tracking-wider uppercase text-center font-mono">
                  Sidharth's Scientific Inventory ({testedCount.length} of {SCIENCE_ITEMS.length} tested)
                </h4>
                <div className="grid grid-cols-5 gap-2">
                  {SCIENCE_ITEMS.map((item) => {
                    const isTested = placedItems[item.id] === "water";
                    return (
                      <button
                        key={item.id}
                        onClick={() => handleTestItem(item)}
                        disabled={isTested}
                        className={`flex flex-col items-center p-2.5 rounded-2xl border-2 transition-all cursor-pointer ${
                          isTested 
                            ? "bg-slate-50 border-slate-200 text-slate-300 opacity-50" 
                            : "bg-white hover:bg-emerald-50/50 border-emerald-100 shadow-xxs hover:scale-103"
                        }`}
                        id={`btn-sink-item-${item.id}`}
                      >
                        <span className="text-3xl select-none">{item.emoji}</span>
                        <span className="text-[10px] font-black font-sans mt-1 text-slate-700 truncate w-full text-center">{item.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Complete Reward / Reset */}
              <div className="flex justify-between items-center bg-emerald-50/50 p-3 rounded-xl border border-emerald-100">
                <span className="text-xxs font-black text-emerald-800 font-mono">
                  {sinkFloatScoreAwarded ? "🏆 INVESTIGATED ALL! (+15 Lab Points!)" : "🔬 DROP ALL ITEMS TO FINISH STUDY!"}
                </span>
                <button
                  onClick={resetSinkFloat}
                  className="py-1 px-3 bg-white text-slate-700 rounded-lg text-xxs font-bold hover:bg-slate-100 border transition-all cursor-pointer flex items-center gap-1"
                  id="btn-reset-sinkfloat"
                >
                  <RefreshCw className="w-3 h-3" /> Reset Tank
                </button>
              </div>
            </motion.div>
          )}

          {/* Food Sort Experiment */}
          {activeTopic === "food-sort" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Healthy Plate */}
                <div className="bg-emerald-50/40 border-2 border-emerald-100 p-5 rounded-3xl flex flex-col items-center justify-between text-center min-h-[220px]">
                  <div>
                    <span className="text-3xl">🍽️🟢</span>
                    <h4 className="font-black text-emerald-900 font-sans text-sm mt-1">Healthy Daily Plate</h4>
                    <p className="text-xxs font-bold text-emerald-600 font-mono">Gives you vitamins, strength, and sharp brains!</p>
                  </div>
                  <div className="flex flex-wrap justify-center gap-2.5 my-4">
                    {FOOD_ITEMS.filter(f => sortedFood[f.id] === "healthy").length === 0 ? (
                      <span className="text-xs text-slate-400 font-bold italic py-4">No healthy foods sorted yet...</span>
                    ) : (
                      FOOD_ITEMS.filter(f => sortedFood[f.id] === "healthy").map(item => (
                        <motion.div
                          key={item.id}
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="flex items-center gap-1.5 bg-emerald-100 border border-emerald-200 text-emerald-900 px-3 py-1.5 rounded-full text-xs font-black"
                        >
                          <span className="text-lg">{item.emoji}</span>
                          <span>{item.name}</span>
                        </motion.div>
                      ))
                    )}
                  </div>
                </div>

                {/* Treats Box */}
                <div className="bg-amber-50/40 border-2 border-amber-100 p-5 rounded-3xl flex flex-col items-center justify-between text-center min-h-[220px]">
                  <div>
                    <span className="text-3xl">🎁🟡</span>
                    <h4 className="font-black text-amber-900 font-sans text-sm mt-1">Sometimes Treat Box</h4>
                    <p className="text-xxs font-bold text-amber-600 font-mono">Yummy occasionally, but high in sugar/grease!</p>
                  </div>
                  <div className="flex flex-wrap justify-center gap-2.5 my-4">
                    {FOOD_ITEMS.filter(f => sortedFood[f.id] === "treat").length === 0 ? (
                      <span className="text-xs text-slate-400 font-bold italic py-4">No treats sorted yet...</span>
                    ) : (
                      FOOD_ITEMS.filter(f => sortedFood[f.id] === "treat").map(item => (
                        <motion.div
                          key={item.id}
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="flex items-center gap-1.5 bg-amber-100 border border-amber-200 text-amber-900 px-3 py-1.5 rounded-full text-xs font-black"
                        >
                          <span className="text-lg">{item.emoji}</span>
                          <span>{item.name}</span>
                        </motion.div>
                      ))
                    )}
                  </div>
                </div>
              </div>

              {/* Dynamic Interactive Feedback */}
              <div className="bg-slate-50 border border-slate-200 p-3.5 rounded-2xl flex items-start gap-2.5 max-w-xl mx-auto">
                <Info className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <p className="text-xs text-slate-700 font-bold font-sans leading-relaxed">{foodFeedback}</p>
              </div>

              {/* Selection drawer & buttons */}
              <div className="space-y-4">
                {selectedFood ? (
                  <div className="bg-emerald-50/30 border border-emerald-100 p-4 rounded-2xl text-center max-w-sm mx-auto space-y-3 shadow-xs">
                    <span className="text-5xl block animate-bounce">{selectedFood.emoji}</span>
                    <h4 className="text-sm font-black text-slate-800 font-sans">Where does <strong className="text-emerald-700">{selectedFood.name}</strong> belong?</h4>
                    <div className="flex gap-2.5">
                      <button
                        onClick={() => handleSortFood(selectedFood, "healthy")}
                        className="flex-1 py-2 px-3 bg-emerald-500 hover:bg-emerald-600 text-white font-black text-xs rounded-xl border-b-4 border-emerald-700 active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-1"
                        id="btn-choice-healthy"
                      >
                        Healthy Daily 🥦
                      </button>
                      <button
                        onClick={() => handleSortFood(selectedFood, "treat")}
                        className="flex-1 py-2 px-3 bg-amber-500 hover:bg-amber-600 text-white font-black text-xs rounded-xl border-b-4 border-amber-700 active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-1"
                        id="btn-choice-treat"
                      >
                        Sometimes Treat 🍩
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <h4 className="text-xxs font-black text-slate-400 tracking-wider uppercase text-center font-mono">
                      Food Basket ({sortedCount.length} of {FOOD_ITEMS.length} sorted)
                    </h4>
                    <div className="grid grid-cols-4 gap-2">
                      {FOOD_ITEMS.map((item) => {
                        const isSorted = sortedFood[item.id] !== undefined;
                        return (
                          <button
                            key={item.id}
                            onClick={() => setSelectedFood(item)}
                            disabled={isSorted}
                            className={`flex flex-col items-center p-2 rounded-2xl border-2 transition-all cursor-pointer ${
                              isSorted 
                                ? "bg-slate-50 border-slate-200 text-slate-300 opacity-50" 
                                : "bg-white hover:bg-lime-50/50 border-lime-100 shadow-xxs hover:scale-103"
                            }`}
                            id={`btn-food-item-${item.id}`}
                          >
                            <span className="text-2xl select-none">{item.emoji}</span>
                            <span className="text-[9px] font-black font-sans mt-1 text-slate-700 truncate w-full text-center">{item.name}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* Complete Reward / Reset */}
              <div className="flex justify-between items-center bg-emerald-50/50 p-3 rounded-xl border border-emerald-100">
                <span className="text-xxs font-black text-emerald-800 font-mono">
                  {foodScoreAwarded ? "🏆 HEALTHY EATER BONUS! (+15 Lab Points!)" : "🍎 SORT 5 CORRECT ITEMS TO FINISH STUDY!"}
                </span>
                <button
                  onClick={resetFoodSort}
                  className="py-1 px-3 bg-white text-slate-700 rounded-lg text-xxs font-bold hover:bg-slate-100 border transition-all cursor-pointer flex items-center gap-1"
                  id="btn-reset-foodsort"
                >
                  <RefreshCw className="w-3 h-3" /> Reset Basket
                </button>
              </div>
            </motion.div>
          )}

          {/* States of Matter Experiment */}
          {activeTopic === "states-of-matter" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-6"
            >
              {/* Simulator Interface */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                
                {/* Matter Control Station */}
                <div className="space-y-4">
                  <div className="bg-slate-50 border-2 border-slate-200 p-5 rounded-3xl space-y-3 shadow-xs">
                    <h4 className="text-[10px] font-black text-slate-400 font-mono uppercase tracking-wider">MATTER CONTROL STATION</h4>
                    
                    {/* Temperature Indicator Dial */}
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-black text-slate-700 font-sans">Water Temperature:</span>
                      <span className="text-2xl font-black text-slate-800 font-mono tracking-tight">{temperature}°C</span>
                    </div>

                    {/* Thermometer scale bar */}
                    <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden relative">
                      <div 
                        className="h-full bg-gradient-to-r from-blue-400 via-sky-400 to-rose-500 transition-all duration-300"
                        style={{ width: `${((temperature + 30) / 180) * 100}%` }}
                      />
                    </div>

                    {/* Heat Adjustment Buttons */}
                    <div className="flex gap-2.5 pt-2">
                      <button
                        onClick={() => handleAdjustTemp(-20)}
                        disabled={temperature <= -30}
                        className="flex-1 py-2.5 px-3 bg-blue-500 hover:bg-blue-600 disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed text-white font-black text-xs rounded-xl border-b-4 border-blue-700 active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-1"
                        id="btn-cool-down"
                      >
                        ❄️ Cool Down (-20°C)
                      </button>
                      <button
                        onClick={() => handleAdjustTemp(20)}
                        disabled={temperature >= 150}
                        className="flex-1 py-2.5 px-3 bg-rose-500 hover:bg-rose-600 disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed text-white font-black text-xs rounded-xl border-b-4 border-rose-700 active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-1"
                        id="btn-heat-up"
                      >
                        🔥 Heat Up (+20°C)
                      </button>
                    </div>
                  </div>

                  {/* Temperature status box */}
                  <div className={`p-4 rounded-2xl border-2 transition-all ${getMatterStateInfo(temperature).color}`}>
                    <h5 className="font-black text-xs font-mono uppercase tracking-wider">Current State: {getMatterStateInfo(temperature).state}</h5>
                    <p className="text-xs font-semibold leading-relaxed font-sans mt-1">
                      {getMatterStateInfo(temperature).desc}
                    </p>
                  </div>
                </div>

                {/* Particle Chamber Display */}
                <div className="space-y-2">
                  <h4 className="text-xxs font-black text-slate-400 tracking-wider uppercase text-center font-mono">
                    PARTICLE KINETIC CHAMBER (MICROSCOPIC VIEW)
                  </h4>
                  <div className="bg-slate-950 border-4 border-slate-800 rounded-3xl p-5 w-full h-[200px] relative overflow-hidden shadow-inner flex items-center justify-center">
                    {/* Decorative glass glare lines */}
                    <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-tr from-white/0 to-white/5 pointer-events-none z-10" />

                    {/* Microscopic particles mapping */}
                    <div className="relative w-full h-full">
                      {temperature < 0 ? (
                        /* SOLID PARTICLES: Tight regular lattice structure */
                        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 grid grid-cols-4 gap-1">
                          {Array.from({ length: 16 }).map((_, i) => (
                            <motion.div
                              key={`solid-${i}`}
                              animate={{ x: [-0.5, 0.5, -0.5], y: [-0.5, 0.5, -0.5] }}
                              transition={{ repeat: Infinity, duration: 0.1, delay: i * 0.01 }}
                              className="w-5 h-5 rounded-full bg-cyan-400 border border-cyan-200 shadow-inner"
                            />
                          ))}
                        </div>
                      ) : temperature <= 100 ? (
                        /* LIQUID PARTICLES: Clustered at the bottom, rolling past each other */
                        <div className="absolute bottom-2 left-0 w-full h-1/2 flex flex-wrap justify-center gap-1 px-4 items-end">
                          {Array.from({ length: 14 }).map((_, i) => (
                            <motion.div
                              key={`liquid-${i}`}
                              animate={{ 
                                y: [0, -4, 0], 
                                x: [0, i % 2 === 0 ? 3 : -3, 0] 
                              }}
                              transition={{ 
                                repeat: Infinity, 
                                duration: 1.5, 
                                delay: i * 0.1,
                                ease: "easeInOut"
                              }}
                              className="w-5 h-5 rounded-full bg-sky-400 border border-sky-200 shadow-inner"
                            />
                          ))}
                        </div>
                      ) : (
                        /* GAS PARTICLES: Scattered around, high-speed bounce */
                        <div className="absolute top-0 left-0 w-full h-full">
                          {[
                            { top: "10%", left: "15%", d: 0 },
                            { top: "45%", left: "30%", d: 0.3 },
                            { top: "75%", left: "10%", d: 0.6 },
                            { top: "25%", left: "70%", d: 0.1 },
                            { top: "60%", left: "80%", d: 0.4 },
                            { top: "80%", left: "50%", d: 0.7 },
                            { top: "15%", left: "45%", d: 0.2 },
                            { top: "50%", left: "55%", d: 0.5 }
                          ].map((pos, i) => (
                            <motion.div
                              key={`gas-${i}`}
                              style={{ position: "absolute", top: pos.top, left: pos.left }}
                              animate={{ 
                                x: [-20, 20, -20], 
                                y: [-15, 15, -15],
                                scale: [1, 1.1, 1]
                              }}
                              transition={{ 
                                repeat: Infinity, 
                                duration: 0.6, 
                                delay: pos.d,
                                ease: "easeInOut"
                              }}
                              className="w-5 h-5 rounded-full bg-indigo-400 border border-indigo-200 shadow-inner"
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Complete Reward / Reset */}
              <div className="flex justify-between items-center bg-emerald-50/50 p-3 rounded-xl border border-emerald-100">
                <span className="text-xxs font-black text-emerald-800 font-mono">
                  {statesScoreAwarded 
                    ? "🏆 THERMODYNAMICS MASTER! (+15 Lab Points!)" 
                    : `❄️ VISIT ALL 3 STATES OF MATTER TO COMPLETE! (${visitedStates.length}/3)`}
                </span>
                <button
                  onClick={resetStatesOfMatter}
                  className="py-1 px-3 bg-white text-slate-700 rounded-lg text-xxs font-bold hover:bg-slate-100 border transition-all cursor-pointer flex items-center gap-1"
                  id="btn-reset-states"
                >
                  <RefreshCw className="w-3 h-3" /> Reset Chamber
                </button>
              </div>
            </motion.div>
          )}

          {/* Sense Organs Experiment */}
          {activeTopic === "senses" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-6"
            >
              {/* Senses Display Stations Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
                {/* 1. Eyes */}
                <div className="bg-sky-50/40 border-2 border-sky-100 p-3 rounded-2xl flex flex-col items-center justify-between text-center min-h-[140px] h-full shadow-xxs">
                  <div className="space-y-1 flex flex-col items-center justify-center text-center w-full">
                    <span className="text-2xl">👁️</span>
                    <h4 className="font-black text-sky-900 font-sans text-[11px] uppercase tracking-wider">Eyes (Sight)</h4>
                  </div>
                  <div className="flex flex-col gap-1 items-center justify-center w-full mt-auto pt-2">
                    {SENSE_ITEMS.filter(f => matchedSenses[f.id] === "eyes").length === 0 ? (
                      <span className="text-[10px] text-slate-400 font-medium italic">Empty...</span>
                    ) : (
                      SENSE_ITEMS.filter(f => matchedSenses[f.id] === "eyes").map(item => (
                        <motion.div
                          key={item.id}
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="flex items-center justify-center gap-1 bg-sky-100 border border-sky-200 text-sky-900 px-2 py-1 rounded-lg text-[10px] font-bold w-full"
                        >
                          <span>{item.emoji}</span>
                          <span className="truncate">{item.name}</span>
                        </motion.div>
                      ))
                    )}
                  </div>
                </div>

                {/* 2. Ears */}
                <div className="bg-amber-50/40 border-2 border-amber-100 p-3 rounded-2xl flex flex-col items-center justify-between text-center min-h-[140px] h-full shadow-xxs">
                  <div className="space-y-1 flex flex-col items-center justify-center text-center w-full">
                    <span className="text-2xl">👂</span>
                    <h4 className="font-black text-amber-900 font-sans text-[11px] uppercase tracking-wider">Ears (Hearing)</h4>
                  </div>
                  <div className="flex flex-col gap-1 items-center justify-center w-full mt-auto pt-2">
                    {SENSE_ITEMS.filter(f => matchedSenses[f.id] === "ears").length === 0 ? (
                      <span className="text-[10px] text-slate-400 font-medium italic">Empty...</span>
                    ) : (
                      SENSE_ITEMS.filter(f => matchedSenses[f.id] === "ears").map(item => (
                        <motion.div
                          key={item.id}
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="flex items-center justify-center gap-1 bg-amber-100 border border-amber-200 text-amber-900 px-2 py-1 rounded-lg text-[10px] font-bold w-full"
                        >
                          <span>{item.emoji}</span>
                          <span className="truncate">{item.name}</span>
                        </motion.div>
                      ))
                    )}
                  </div>
                </div>

                {/* 3. Nose */}
                <div className="bg-pink-50/40 border-2 border-pink-100 p-3 rounded-2xl flex flex-col items-center justify-between text-center min-h-[140px] h-full shadow-xxs">
                  <div className="space-y-1 flex flex-col items-center justify-center text-center w-full">
                    <span className="text-2xl">👃</span>
                    <h4 className="font-black text-pink-900 font-sans text-[11px] uppercase tracking-wider">Nose (Smell)</h4>
                  </div>
                  <div className="flex flex-col gap-1 items-center justify-center w-full mt-auto pt-2">
                    {SENSE_ITEMS.filter(f => matchedSenses[f.id] === "nose").length === 0 ? (
                      <span className="text-[10px] text-slate-400 font-medium italic">Empty...</span>
                    ) : (
                      SENSE_ITEMS.filter(f => matchedSenses[f.id] === "nose").map(item => (
                        <motion.div
                          key={item.id}
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="flex items-center justify-center gap-1 bg-pink-100 border border-pink-200 text-pink-900 px-2 py-1 rounded-lg text-[10px] font-bold w-full"
                        >
                          <span>{item.emoji}</span>
                          <span className="truncate">{item.name}</span>
                        </motion.div>
                      ))
                    )}
                  </div>
                </div>

                {/* 4. Tongue */}
                <div className="bg-rose-50/40 border-2 border-rose-100 p-3 rounded-2xl flex flex-col items-center justify-between text-center min-h-[140px] h-full shadow-xxs">
                  <div className="space-y-1 flex flex-col items-center justify-center text-center w-full">
                    <span className="text-2xl">👅</span>
                    <h4 className="font-black text-rose-900 font-sans text-[11px] uppercase tracking-wider">Tongue (Taste)</h4>
                  </div>
                  <div className="flex flex-col gap-1 items-center justify-center w-full mt-auto pt-2">
                    {SENSE_ITEMS.filter(f => matchedSenses[f.id] === "tongue").length === 0 ? (
                      <span className="text-[10px] text-slate-400 font-medium italic">Empty...</span>
                    ) : (
                      SENSE_ITEMS.filter(f => matchedSenses[f.id] === "tongue").map(item => (
                        <motion.div
                          key={item.id}
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="flex items-center justify-center gap-1 bg-rose-100 border border-rose-200 text-rose-900 px-2 py-1 rounded-lg text-[10px] font-bold w-full"
                        >
                          <span>{item.emoji}</span>
                          <span className="truncate">{item.name}</span>
                        </motion.div>
                      ))
                    )}
                  </div>
                </div>

                {/* 5. Skin */}
                <div className="bg-emerald-50/40 border-2 border-emerald-100 p-3 rounded-2xl flex flex-col items-center justify-between text-center min-h-[140px] h-full shadow-xxs col-span-2 sm:col-span-1">
                  <div className="space-y-1 flex flex-col items-center justify-center text-center w-full">
                    <span className="text-2xl">✋</span>
                    <h4 className="font-black text-emerald-900 font-sans text-[11px] uppercase tracking-wider">Skin (Touch)</h4>
                  </div>
                  <div className="flex flex-col gap-1 items-center justify-center w-full mt-auto pt-2">
                    {SENSE_ITEMS.filter(f => matchedSenses[f.id] === "skin").length === 0 ? (
                      <span className="text-[10px] text-slate-400 font-medium italic">Empty...</span>
                    ) : (
                      SENSE_ITEMS.filter(f => matchedSenses[f.id] === "skin").map(item => (
                        <motion.div
                          key={item.id}
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="flex items-center justify-center gap-1 bg-emerald-100 border border-emerald-200 text-emerald-900 px-2 py-1 rounded-lg text-[10px] font-bold w-full"
                        >
                          <span>{item.emoji}</span>
                          <span className="truncate">{item.name}</span>
                        </motion.div>
                      ))
                    )}
                  </div>
                </div>
              </div>

              {/* Dynamic Interactive Feedback */}
              <div className="bg-slate-50 border border-slate-200 p-3.5 rounded-2xl flex items-start gap-2.5 max-w-xl mx-auto">
                <Info className="w-4 h-4 text-fuchsia-600 shrink-0 mt-0.5" />
                <p className="text-xs text-slate-700 font-bold font-sans leading-relaxed">{sensesFeedback}</p>
              </div>

              {/* Selection basket & matcher */}
              <div className="space-y-4">
                {selectedSenseItem ? (
                  <div className="bg-fuchsia-50/30 border border-fuchsia-100 p-5 rounded-3xl text-center max-w-md mx-auto space-y-4 shadow-sm">
                    <span className="text-5xl block animate-bounce">{selectedSenseItem.emoji}</span>
                    <h4 className="text-sm font-black text-slate-800 font-sans">
                      Which sense organ matches <strong className="text-fuchsia-700">{selectedSenseItem.name}</strong>?
                    </h4>
                    <div className="flex flex-wrap justify-center gap-2">
                      <button
                        onClick={() => handleMatchSense(selectedSenseItem, "eyes")}
                        className="py-2 px-3.5 bg-sky-500 hover:bg-sky-600 text-white font-black text-xs rounded-xl border-b-4 border-sky-700 active:scale-95 transition-all cursor-pointer flex items-center gap-1"
                        id="btn-match-eyes"
                      >
                        👁️ Eyes
                      </button>
                      <button
                        onClick={() => handleMatchSense(selectedSenseItem, "ears")}
                        className="py-2 px-3.5 bg-amber-500 hover:bg-amber-600 text-white font-black text-xs rounded-xl border-b-4 border-amber-700 active:scale-95 transition-all cursor-pointer flex items-center gap-1"
                        id="btn-match-ears"
                      >
                        👂 Ears
                      </button>
                      <button
                        onClick={() => handleMatchSense(selectedSenseItem, "nose")}
                        className="py-2 px-3.5 bg-pink-500 hover:bg-pink-600 text-white font-black text-xs rounded-xl border-b-4 border-pink-700 active:scale-95 transition-all cursor-pointer flex items-center gap-1"
                        id="btn-match-nose"
                      >
                        👃 Nose
                      </button>
                      <button
                        onClick={() => handleMatchSense(selectedSenseItem, "tongue")}
                        className="py-2 px-3.5 bg-rose-500 hover:bg-rose-600 text-white font-black text-xs rounded-xl border-b-4 border-rose-700 active:scale-95 transition-all cursor-pointer flex items-center gap-1"
                        id="btn-match-tongue"
                      >
                        👅 Tongue
                      </button>
                      <button
                        onClick={() => handleMatchSense(selectedSenseItem, "skin")}
                        className="py-2 px-3.5 bg-emerald-500 hover:bg-emerald-600 text-white font-black text-xs rounded-xl border-b-4 border-emerald-700 active:scale-95 transition-all cursor-pointer flex items-center gap-1"
                        id="btn-match-skin"
                      >
                        ✋ Skin
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <h4 className="text-xxs font-black text-slate-400 tracking-wider uppercase text-center font-mono">
                      Sensory Basket ({matchedSenseCount.length} of {SENSE_ITEMS.length} sorted)
                    </h4>
                    <div className="grid grid-cols-4 gap-2">
                      {SENSE_ITEMS.map((item) => {
                        const isSorted = matchedSenses[item.id] !== undefined;
                        return (
                          <button
                            key={item.id}
                            onClick={() => setSelectedSenseItem(item)}
                            disabled={isSorted}
                            className={`flex flex-col items-center p-2 rounded-2xl border-2 transition-all cursor-pointer ${
                              isSorted 
                                ? "bg-slate-50 border-slate-200 text-slate-300 opacity-50 cursor-not-allowed" 
                                : "bg-white hover:bg-fuchsia-50/50 border-fuchsia-100 shadow-xxs hover:scale-103"
                            }`}
                            id={`btn-sense-item-${item.id}`}
                          >
                            <span className="text-2xl select-none">{item.emoji}</span>
                            <span className="text-[9px] font-black font-sans mt-1 text-slate-700 truncate w-full text-center">{item.name}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* Complete Reward / Reset */}
              <div className="flex justify-between items-center bg-emerald-50/50 p-3 rounded-xl border border-emerald-100">
                <span className="text-xxs font-black text-emerald-800 font-mono">
                  {sensesScoreAwarded ? "🏆 SENSORY EXPERT BONUS! (+15 Lab Points!)" : "👁️ MATCH 5 SENSES TO GAIN BONUS!"}
                </span>
                <button
                  onClick={resetSenses}
                  className="py-1 px-3 bg-white text-slate-700 rounded-lg text-xxs font-bold hover:bg-slate-100 border transition-all cursor-pointer flex items-center gap-1"
                  id="btn-reset-senses"
                >
                  <RefreshCw className="w-3 h-3" /> Reset Basket
                </button>
              </div>
            </motion.div>
          )}

          {activeTopic === "living-nonliving" && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="space-y-6"
            >
              {/* Lab Sub-navigation Tabs */}
              <div className="flex bg-slate-100 p-1 rounded-xl max-w-xs mx-auto">
                <button
                  onClick={() => setIsClassifyChallenge(false)}
                  className={`flex-1 py-1.5 text-xs font-black rounded-lg transition-all cursor-pointer ${
                    !isClassifyChallenge
                      ? "bg-emerald-500 text-white shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                  id="tab-living-lab"
                >
                  🔬 Test Lab
                </button>
                <button
                  onClick={() => setIsClassifyChallenge(true)}
                  className={`flex-1 py-1.5 text-xs font-black rounded-lg transition-all cursor-pointer ${
                    isClassifyChallenge
                      ? "bg-emerald-500 text-white shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                  id="tab-living-sort"
                >
                  📦 Sort Challenge
                </button>
              </div>

              {/* MODE A: INTERACTIVE SANDBOX LAB */}
              {!isClassifyChallenge ? (
                <div className="space-y-6" id="living-lab-test-panel">
                  <div className="bg-gradient-to-r from-rose-50 to-amber-50 p-4 rounded-2xl border border-rose-100 text-center space-y-1">
                    <span className="text-xs font-black uppercase tracking-wider text-rose-800 font-sans block">
                      🔬 Biological Investigation
                    </span>
                    <p className="text-[11px] text-slate-700 font-bold font-sans max-w-md mx-auto">
                      All living things need food 🥣, drink water 💧, and feel their environment 🎈. Test the items on the laboratory table below!
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-stretch">
                    {/* Tool Selector Panel (1 Column) */}
                    <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-col gap-3 justify-center">
                      <h4 className="text-[10px] font-black tracking-widest text-slate-400 uppercase text-center font-mono">
                        Select Test Tool
                      </h4>
                      
                      <button
                        onClick={() => {
                          setSelectedLabTool("feed");
                          setLabActionReaction("🥣 Nutrient Feed selected! Now tap any item on the shelf table to try feeding it!");
                          playSuccessSound();
                        }}
                        className={`flex flex-col items-center gap-1 p-3 rounded-xl border-2 transition-all cursor-pointer ${
                          selectedLabTool === "feed"
                            ? "bg-amber-100 border-amber-400 text-amber-950 scale-103"
                            : "bg-white hover:bg-slate-100 border-slate-200 text-slate-700"
                        }`}
                        id="btn-tool-feed"
                      >
                        <span className="text-2xl">🥣</span>
                        <span className="text-[10px] font-black uppercase font-sans">Nutrient Feed</span>
                      </button>

                      <button
                        onClick={() => {
                          setSelectedLabTool("water");
                          setLabActionReaction("💧 Cool Water selected! Now tap any item on the shelf table to give it water!");
                          playSuccessSound();
                        }}
                        className={`flex flex-col items-center gap-1 p-3 rounded-xl border-2 transition-all cursor-pointer ${
                          selectedLabTool === "water"
                            ? "bg-sky-100 border-sky-400 text-sky-950 scale-103"
                            : "bg-white hover:bg-slate-100 border-slate-200 text-slate-700"
                        }`}
                        id="btn-tool-water"
                      >
                        <span className="text-2xl">💧</span>
                        <span className="text-[10px] font-black uppercase font-sans">Cool Water</span>
                      </button>

                      <button
                        onClick={() => {
                          setSelectedLabTool("tickle");
                          setLabActionReaction("🎈 Play & Tickle selected! Now tap any item on the shelf table to see if it responds!");
                          playSuccessSound();
                        }}
                        className={`flex flex-col items-center gap-1 p-3 rounded-xl border-2 transition-all cursor-pointer ${
                          selectedLabTool === "tickle"
                            ? "bg-rose-100 border-rose-400 text-rose-950 scale-103"
                            : "bg-white hover:bg-slate-100 border-slate-200 text-slate-700"
                        }`}
                        id="btn-tool-tickle"
                      >
                        <span className="text-2xl">🎈</span>
                        <span className="text-[10px] font-black uppercase font-sans">Tickle & Play</span>
                      </button>
                    </div>

                    {/* Laboratory Shelf table (3 Columns) */}
                    <div className="md:col-span-3 bg-gradient-to-b from-slate-100 to-slate-200 border border-slate-300 p-5 rounded-3xl relative flex flex-col justify-between shadow-inner min-h-[300px]">
                      {/* Laboratory glass window reflection decoration */}
                      <div className="absolute top-0 right-0 left-0 bottom-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/10 pointer-events-none rounded-3xl" />
                      
                      <h4 className="text-[10px] font-black tracking-widest text-slate-500 uppercase text-center font-mono mb-4 relative z-5">
                        🧪 Lab Specimen Table
                      </h4>

                      <div className="grid grid-cols-3 gap-4 relative z-5">
                        {LIVING_LAB_ITEMS.map((item) => (
                          <button
                            key={item.id}
                            onClick={() => handleTestLivingItem(item)}
                            className="bg-white/95 hover:bg-white p-3 rounded-2xl border border-slate-200 shadow-xxs hover:shadow-xs transition-all hover:-translate-y-1 active:translate-y-0 flex flex-col items-center text-center cursor-pointer relative"
                            id={`btn-lab-item-${item.id}`}
                          >
                            <span className="text-4xl filter drop-shadow-xxs">{item.emoji}</span>
                            <span className="text-[11px] font-black text-slate-800 mt-1.5 font-sans leading-none">{item.name}</span>
                            <span className="text-[8px] uppercase tracking-wide font-black text-slate-400 font-mono mt-1 px-1.5 py-0.5 bg-slate-50 border border-slate-100 rounded-md">{item.type}</span>
                          </button>
                        ))}
                      </div>

                      {/* Chemical Laboratory shelf wood bar */}
                      <div className="w-full h-4 bg-amber-800/90 rounded-full border-t border-amber-600 mt-6 shadow-md relative z-5" />
                    </div>
                  </div>

                  {/* Chalkboard Scientific Digital Readout */}
                  <div className="bg-slate-900 border-4 border-slate-700 p-5 rounded-3xl shadow-lg relative overflow-hidden" id="lab-readout-screen">
                    {/* Tiny grid line decoration */}
                    <div className="absolute inset-0 opacity-5 pointer-events-none bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
                    
                    <div className="relative z-5 space-y-2">
                      <span className="text-[9px] uppercase tracking-widest font-mono font-black text-emerald-400 flex items-center gap-1.5">
                        <span className="w-2 h-2 bg-emerald-500 rounded-full animate-ping" />
                        Digital Microscope Analyzer
                      </span>
                      <p className="text-xs md:text-sm font-black font-sans leading-relaxed text-emerald-100 min-h-[40px]">
                        {labActionReaction}
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                /* MODE B: CLASSIFY SORT CHALLENGE */
                <div className="space-y-6" id="living-sort-panel">
                  {/* Sorting Sandbox Area */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
                    {/* Left Bin: Living Things */}
                    <div className="bg-rose-50/40 border-2 border-dashed border-rose-300 rounded-3xl p-4 flex flex-col justify-between items-center text-center min-h-[220px]" id="bin-living">
                      <div className="space-y-1">
                        <span className="text-3xl">🟢</span>
                        <h4 className="text-xs font-black text-rose-900 font-sans uppercase tracking-wider">Living Things</h4>
                        <p className="text-[9px] text-rose-700 font-bold font-sans">Breathes, eats, grows, and moves!</p>
                      </div>

                      <div className="flex flex-wrap gap-1.5 justify-center mt-3 pt-3 border-t border-rose-100 w-full">
                        {LIVING_LAB_ITEMS.filter(f => livingSortState[f.id] === "living").length === 0 ? (
                          <span className="text-xxs text-slate-400 font-medium italic py-2">Empty...</span>
                        ) : (
                          LIVING_LAB_ITEMS.filter(f => livingSortState[f.id] === "living").map(item => (
                            <motion.div
                              key={`sorted-l-${item.id}`}
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              className="flex items-center gap-1 bg-rose-100/80 border border-rose-200 text-rose-900 px-3 py-1.5 rounded-xl text-[10px] font-black animate-pulse"
                            >
                              <span>{item.emoji}</span>
                              <span>{item.name}</span>
                            </motion.div>
                          ))
                        )}
                      </div>
                    </div>

                    {/* Middle Area: Selection Tray */}
                    <div className="bg-slate-50 border border-slate-200 rounded-3xl p-4 flex flex-col items-center justify-center text-center min-h-[220px] space-y-4" id="bin-tray">
                      {selectedLabItem ? (
                        <div className="space-y-3 flex flex-col items-center w-full">
                          <span className="text-5xl animate-bounce filter drop-shadow-xxs">{selectedLabItem.emoji}</span>
                          <h4 className="text-xs font-black text-slate-800 font-sans">
                            Where does <span className="text-emerald-700 font-black">{selectedLabItem.name}</span> go?
                          </h4>
                          <div className="grid grid-cols-2 gap-2.5 w-full">
                            <button
                              onClick={() => handleSortLivingItem(selectedLabItem, "living")}
                              className="py-2.5 bg-rose-500 hover:bg-rose-600 text-white font-black text-xxs rounded-xl border-b-4 border-rose-700 active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-1"
                              id="btn-choose-living"
                            >
                              🟢 Living
                            </button>
                            <button
                              onClick={() => handleSortLivingItem(selectedLabItem, "nonliving")}
                              className="py-2.5 bg-slate-600 hover:bg-slate-700 text-white font-black text-xxs rounded-xl border-b-4 border-slate-800 active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-1"
                              id="btn-choose-nonliving"
                            >
                              ⚫ Non-Living
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-3 w-full">
                          <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest font-mono">
                            Specimen Basket
                          </h4>
                          
                          {sortedLivingCount.length === LIVING_LAB_ITEMS.length ? (
                            <div className="space-y-2 py-4">
                              <span className="text-4xl block animate-bounce">🏆</span>
                              <span className="text-xs font-black text-slate-800 block">All Specimens Sorted!</span>
                            </div>
                          ) : (
                            <div className="grid grid-cols-3 gap-2">
                              {LIVING_LAB_ITEMS.map((item) => {
                                const isSorted = livingSortState[item.id] !== undefined;
                                return (
                                  <button
                                    key={item.id}
                                    onClick={() => setSelectedLabItem(item)}
                                    disabled={isSorted}
                                    className={`flex flex-col items-center p-2 rounded-xl border-2 transition-all cursor-pointer ${
                                      isSorted
                                        ? "bg-slate-50 border-slate-200 text-slate-300 opacity-50 cursor-not-allowed"
                                        : "bg-white hover:bg-rose-50/50 border-rose-100 hover:scale-103"
                                    }`}
                                    id={`btn-select-sort-${item.id}`}
                                  >
                                    <span className="text-2xl">{item.emoji}</span>
                                    <span className="text-[8px] font-black font-sans mt-1 text-slate-600 truncate max-w-[40px]">{item.name}</span>
                                  </button>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Right Bin: Non-Living Things */}
                    <div className="bg-slate-100 border-2 border-dashed border-slate-300 rounded-3xl p-4 flex flex-col justify-between items-center text-center min-h-[220px]" id="bin-nonliving">
                      <div className="space-y-1">
                        <span className="text-3xl">⚫</span>
                        <h4 className="text-xs font-black text-slate-700 font-sans uppercase tracking-wider">Non-Living Things</h4>
                        <p className="text-[9px] text-slate-500 font-bold font-sans">Does not grow, breathe, or eat!</p>
                      </div>

                      <div className="flex flex-wrap gap-1.5 justify-center mt-3 pt-3 border-t border-slate-200 w-full">
                        {LIVING_LAB_ITEMS.filter(f => livingSortState[f.id] === "nonliving").length === 0 ? (
                          <span className="text-xxs text-slate-400 font-medium italic py-2">Empty...</span>
                        ) : (
                          LIVING_LAB_ITEMS.filter(f => livingSortState[f.id] === "nonliving").map(item => (
                            <motion.div
                              key={`sorted-nl-${item.id}`}
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              className="flex items-center gap-1 bg-slate-200/80 border border-slate-300 text-slate-800 px-3 py-1.5 rounded-xl text-[10px] font-black animate-pulse"
                            >
                              <span>{item.emoji}</span>
                              <span>{item.name}</span>
                            </motion.div>
                          ))
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Tutor feedback bar */}
                  <div className="bg-rose-50/50 border border-rose-100 p-3.5 rounded-2xl flex items-start gap-2.5 max-w-xl mx-auto">
                    <Info className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                    <p className="text-xs text-slate-700 font-bold font-sans leading-relaxed">{livingFeedback}</p>
                  </div>
                </div>
              )}

              {/* Reset or Reward Banner */}
              <div className="flex justify-between items-center bg-emerald-50/50 p-3.5 rounded-2xl border border-emerald-100">
                <span className="text-xxs font-black text-emerald-800 font-mono">
                  {livingScoreAwarded 
                    ? "🏆 JUNIOR SCIENCE DETECTIVE CERTIFICATE! (+25 Lab Points!)" 
                    : "🧬 EXPLORE & CLASSIFY ALL SPECIMENS TO EARN CERTIFICATE!"}
                </span>
                <button
                  onClick={resetLivingLab}
                  className="py-1 px-3 bg-white text-slate-700 rounded-lg text-xxs font-bold hover:bg-slate-100 border transition-all cursor-pointer flex items-center gap-1"
                  id="btn-reset-living-lab"
                >
                  <RefreshCw className="w-3 h-3" /> Reset Lab
                </button>
              </div>
            </motion.div>
          )}

          {activeTopic === "quiz" && (
            <div className="space-y-6">
          <AnimatePresence mode="wait">
            {!completed ? (
              <motion.div
                key={currentIdx}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-6"
              >
                {/* Question Card */}
                <div className="bg-emerald-50/50 rounded-2xl border border-emerald-100 p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2.5 py-1 rounded-full uppercase tracking-wider font-mono">
                      Topic: {activeQuest.category}
                    </span>
                    <span className="text-xs text-gray-400 font-bold font-mono">
                      Question {currentIdx + 1} of {EVS_QUESTIONS.length}
                    </span>
                  </div>
                  <h3 className="text-lg font-black text-slate-800 font-sans leading-snug">
                    {activeQuest.question}
                  </h3>
                </div>

                {/* Options List */}
                <div className="grid grid-cols-1 gap-3">
                  {activeQuest.options.map((option, idx) => {
                    const isSelected = selectedOptIdx === idx;
                    const isCorrect = option.isCorrect;
                    
                    let optionStyle = "bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-800";
                    
                    if (isAnswered) {
                      if (isCorrect) {
                        optionStyle = "bg-emerald-100 border-emerald-400 text-emerald-950 font-extrabold";
                      } else if (isSelected) {
                        optionStyle = "bg-rose-100 border-rose-400 text-rose-950";
                      } else {
                        optionStyle = "bg-slate-50 border-slate-200 text-slate-400 opacity-60";
                      }
                    }

                    return (
                      <button
                        key={idx}
                        disabled={isAnswered}
                        onClick={() => handleOptionClick(idx)}
                        className={`flex items-center gap-4 p-4 rounded-2xl border-2 border-b-4 transition-all text-left font-sans text-sm md:text-base cursor-pointer ${optionStyle}`}
                        id={`evs-opt-btn-${idx}`}
                      >
                        <span className="text-2xl bg-white p-2 rounded-xl shadow-xs border shrink-0">
                          {option.emoji}
                        </span>
                        <span className="flex-1 font-bold">{option.text}</span>
                        {isAnswered && isCorrect && (
                          <CheckCircle className="w-6 h-6 text-emerald-600 shrink-0" />
                        )}
                        {isAnswered && isSelected && !isCorrect && (
                          <XCircle className="w-6 h-6 text-rose-600 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Interactive Hints & Explanations */}
                <AnimatePresence>
                  {showExplanation && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      className="bg-emerald-50 border-2 border-emerald-200 p-4 rounded-2xl space-y-3"
                    >
                      <h4 className="text-xs font-black text-emerald-900 font-mono flex items-center gap-1">
                        <span>🧙‍♂️</span> Professor Spark Explanation:
                      </h4>
                      <p className="text-sm font-semibold text-emerald-950 font-sans leading-relaxed">
                        {activeQuest.explanation}
                      </p>
                      <button
                        onClick={handleNext}
                        className="flex items-center justify-center gap-2 w-full bg-emerald-500 hover:bg-emerald-600 text-white font-black py-3 rounded-xl border-b-4 border-emerald-700 transition-all font-sans text-sm cursor-pointer animate-pulse"
                        id="evs-next-btn"
                      >
                        <span>{currentIdx < EVS_QUESTIONS.length - 1 ? "Next Question" : "Complete EVS Quiz"}</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>

                {!isAnswered && (
                  <div className="flex items-start gap-2.5 bg-amber-50 p-3.5 rounded-2xl border border-amber-100 text-xs">
                    <HelpCircle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                    <p className="text-amber-800 font-medium font-sans">
                      <strong>Professor Spark's Clue:</strong> {activeQuest.hint}
                    </p>
                  </div>
                )}
              </motion.div>
            ) : (
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-center py-8 space-y-6"
              >
                <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center text-4xl mx-auto shadow-md border-2 border-emerald-300">
                  🎓🔬✨
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-black text-slate-800 font-sans">Super Science Explorer!</h3>
                  <p className="text-sm text-slate-600 font-sans max-w-sm mx-auto">
                    Outstanding research! You completed the Science Exploration quiz successfully.
                  </p>
                </div>
                <button
                  onClick={handleRestart}
                  className="bg-emerald-500 hover:bg-emerald-600 text-white font-black px-6 py-3 rounded-2xl border-b-4 border-emerald-700 active:scale-95 transition-all font-sans text-sm cursor-pointer"
                  id="evs-restart-btn"
                >
                  Play Science Quiz Again! 🧪
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
