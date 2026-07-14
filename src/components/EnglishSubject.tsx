import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Book, 
  Trophy, 
  HelpCircle, 
  ArrowRight, 
  ArrowLeft,
  CheckCircle, 
  XCircle, 
  Volume2, 
  Play, 
  Sparkles, 
  Award, 
  Ear, 
  RefreshCw 
} from "lucide-react";
import { playSuccessSound } from "../lib/audio";

interface EnglishSubjectProps {
  onScoreUpdate: (score: number) => void;
}

interface EnglishQuestion {
  id: number;
  category: "Rhyme" | "Vowels & Grammar" | "Opposites" | "Words" | "Genders" | "Singular & Plural";
  question: string;
  options: { text: string; isCorrect: boolean; emoji: string }[];
  explanation: string;
  hint: string;
}

const ENGLISH_QUESTIONS: EnglishQuestion[] = [
  {
    id: 1,
    category: "Rhyme",
    question: "Which of these words rhymes with 'CAT'?",
    options: [
      { text: "BAT", isCorrect: true, emoji: "🦇" },
      { text: "DOG", isCorrect: false, emoji: "🐶" },
      { text: "PEN", isCorrect: false, emoji: "🖊️" }
    ],
    explanation: "Awesome! 'CAT' and 'BAT' end with the same 'at' sound! They make a beautiful rhyme! 🐱🦇",
    hint: "It's a flying mammal that sleeps upside down!"
  },
  {
    id: 2,
    category: "Vowels & Grammar",
    question: "Which letter is a VOWEL?",
    options: [
      { text: "B", isCorrect: false, emoji: "🅱️" },
      { text: "A", isCorrect: true, emoji: "🅰️" },
      { text: "G", isCorrect: false, emoji: "🅶" }
    ],
    explanation: "Splendid! The English vowels are A, E, I, O, U. All other letters are consonants! 🅰️⭐",
    hint: "It is the very first letter of the English Alphabet!"
  },
  {
    id: 3,
    category: "Opposites",
    question: "What is the opposite word of 'HOT'?",
    options: [
      { text: "BIG", isCorrect: false, emoji: "🐘" },
      { text: "COLD", isCorrect: true, emoji: "❄️" },
      { text: "SAD", isCorrect: false, emoji: "😢" }
    ],
    explanation: "Superb! The opposite of hot (like hot chai ☕) is cold (like delicious ice cream 🍦)!",
    hint: "Think of chilly winter snow or yummy kulfi ice cream!"
  },
  {
    id: 4,
    category: "Words",
    question: "Which of these is a NAMING WORD (Noun) for a person?",
    options: [
      { text: "Rohan", isCorrect: true, emoji: "👦" },
      { text: "Run", isCorrect: false, emoji: "🏃" },
      { text: "Sweet", isCorrect: false, emoji: "🍭" }
    ],
    explanation: "Exactly! Rohan is the name of a person, so it is a Noun! 'Run' is an action word, and 'sweet' is a describing word. 👦🌟",
    hint: "It is a boy's beautiful name!"
  },
  {
    id: 5,
    category: "Rhyme",
    question: "Which of these words rhymes with 'TOY'?",
    options: [
      { text: "BOY", isCorrect: true, emoji: "👦" },
      { text: "SUN", isCorrect: false, emoji: "☀️" },
      { text: "REED", isCorrect: false, emoji: "🌾" }
    ],
    explanation: "Perfect! 'TOY' and 'BOY' both end with the 'oy' sound, which makes them rhyme beautifully! 🧸👦",
    hint: "It means a young male child!"
  },
  {
    id: 6,
    category: "Genders",
    question: "What is the female (Feminine) gender of 'BOY'?",
    options: [
      { text: "Girl", isCorrect: true, emoji: "👧" },
      { text: "Mother", isCorrect: false, emoji: "👩" },
      { text: "Aunt", isCorrect: false, emoji: "👩‍💼" }
    ],
    explanation: "Excellent! The female gender of a BOY is a GIRL. 👦 ➔ 👧",
    hint: "It starts with the sound of letter 'G'!"
  },
  {
    id: 7,
    category: "Singular & Plural",
    question: "How do we write more than one 'CAT' (Plural)?",
    options: [
      { text: "Cats", isCorrect: true, emoji: "🐱🐱" },
      { text: "Cates", isCorrect: false, emoji: "🐱" },
      { text: "Cat", isCorrect: false, emoji: "🐱" }
    ],
    explanation: "Splendid! For 'CAT', we just add an 'S' at the end to make it 'CATS'! 🐱 ➔ 🐱🐱",
    hint: "We just put a friendly 'S' at the end of the word!"
  },
  {
    id: 8,
    category: "Genders",
    question: "What is the male (Masculine) gender of 'QUEEN'?",
    options: [
      { text: "King", isCorrect: true, emoji: "🤴" },
      { text: "Uncle", isCorrect: false, emoji: "👨" },
      { text: "Brother", isCorrect: false, emoji: "👦" }
    ],
    explanation: "Fantastic! The male ruler of a kingdom is a KING, and the female is a QUEEN. 🤴 ➔ 👸",
    hint: "He wears a shiny crown and starts with letter 'K'!"
  },
  {
    id: 9,
    category: "Singular & Plural",
    question: "What is the plural of 'BOX' (when we have many of them)?",
    options: [
      { text: "Boxes", isCorrect: true, emoji: "📦📦" },
      { text: "Boxs", isCorrect: false, emoji: "📦" },
      { text: "Box", isCorrect: false, emoji: "📦" }
    ],
    explanation: "Superb! Words ending in 'X' like 'BOX' need 'ES' at the end to become 'BOXES'! 📦 ➔ 📦📦",
    hint: "We add 'ES' because it ends with 'X'!"
  },
  {
    id: 10,
    category: "Genders",
    question: "What is the female (Feminine) gender of 'FATHER'?",
    options: [
      { text: "Mother", isCorrect: true, emoji: "👩" },
      { text: "Sister", isCorrect: false, emoji: "👧" },
      { text: "Aunt", isCorrect: false, emoji: "👩‍💼" }
    ],
    explanation: "Perfect! FATHER and MOTHER are our loving parents. 🧔 ➔ 👩",
    hint: "She gives sweet hugs and starts with the letter 'M'!"
  },
  {
    id: 11,
    category: "Singular & Plural",
    question: "What is the plural of 'BUS'?",
    options: [
      { text: "Buses", isCorrect: true, emoji: "🚌🚌" },
      { text: "Buss", isCorrect: false, emoji: "🚌" },
      { text: "Busey", isCorrect: false, emoji: "🚌" }
    ],
    explanation: "Wonderful! Since 'BUS' ends with 'S', we add 'ES' to make it 'BUSES'! 🚌 ➔ 🚌🚌",
    hint: "Just like 'box', we add 'ES' at the end!"
  }
];

interface PhonicsWord {
  word: string;
  syllables: string[];
  phonetic: string;
  meaning: string;
  emoji: string;
  sentences: { sentence: string; highlight: string }[];
  funFact: string;
}

const PHONICS_WORDS: PhonicsWord[] = [
  {
    word: "only",
    syllables: ["on", "ly"],
    phonetic: "ohn-lee",
    meaning: "Just one; single or unique.",
    emoji: "🥇",
    sentences: [
      { sentence: "He is the only boy in the playground.", highlight: "only" },
      { sentence: "I have only one red balloon left.", highlight: "only" }
    ],
    funFact: "The word 'only' comes from 'one-like'! It means you have a single, special thing."
  },
  {
    word: "Pushes",
    syllables: ["push", "es"],
    phonetic: "puu-sh-iz",
    meaning: "Uses force to move something away from you.",
    emoji: "🛒",
    sentences: [
      { sentence: "Rohan pushes the toy cart forward.", highlight: "pushes" },
      { sentence: "Dad pushes the swing to make it go high!", highlight: "pushes" }
    ],
    funFact: "When you push, you make things go away! Pushing and pulling are forces!"
  },
  {
    word: "Turns",
    syllables: ["turn", "s"],
    phonetic: "ternz",
    meaning: "Moves in a circle, spins, or changes direction.",
    emoji: "🔄",
    sentences: [
      { sentence: "The steering wheel turns the car left and right.", highlight: "turns" },
      { sentence: "The fan turns round and round very fast.", highlight: "turns" }
    ],
    funFact: "The Earth turns all day long! That's why we get sunny mornings and starry nights."
  },
  {
    word: "Always",
    syllables: ["al", "ways"],
    phonetic: "awl-weyz",
    meaning: "At all times; 100% of the time.",
    emoji: "⭐",
    sentences: [
      { sentence: "Always wash your hands before eating a snack.", highlight: "always" },
      { sentence: "The stars always shine bright in the dark sky.", highlight: "always" }
    ],
    funFact: "'Always' means forever or every single time! It is the opposite of 'never'."
  },
  {
    word: "Every",
    syllables: ["ev", "er", "y"],
    phonetic: "ev-ree",
    meaning: "All members of a group; each one.",
    emoji: "🌳",
    sentences: [
      { sentence: "We read a cute storybook every single night.", highlight: "every" },
      { sentence: "Every flower in the garden has pretty petals.", highlight: "every" }
    ],
    funFact: "Even though 'every' has three syllables when written, we usually pronounce it as 'ev-ree'!"
  },
  {
    word: "Laughs",
    syllables: ["laugh", "s"],
    phonetic: "lafs",
    meaning: "Makes happy sounds when something is funny.",
    emoji: "😂",
    sentences: [
      { sentence: "The little baby laughs when Dad makes a funny face.", highlight: "laughs" },
      { sentence: "She laughs out loud at the silly monkey's tricks.", highlight: "laughs" }
    ],
    funFact: "The letters 'gh' in 'laughs' make a soft 'ff' sound! English spelling has fun secret sounds!"
  }
];

const PHONICS_CHALLENGES = [
  {
    id: 1,
    sentence: "He is the _______ boy in the playground.",
    correct: "only",
    options: ["only", "always", "every"],
    emoji: "🥇",
    explanation: "Excellent! 'Only' means he is the single one in the playground! 👦"
  },
  {
    id: 2,
    sentence: "Dad _______ the swing to make it go high!",
    correct: "Pushes",
    options: ["Pushes", "Turns", "Laughs"],
    emoji: "🛒",
    explanation: "Splendid! 'Pushes' is the force that moves the swing away and high up! 🎈"
  },
  {
    id: 3,
    sentence: "The steering wheel _______ the car left and right.",
    correct: "Turns",
    options: ["Turns", "only", "every"],
    emoji: "🔄",
    explanation: "Super! The wheel 'Turns' so that the car can change directions!"
  },
  {
    id: 4,
    sentence: "The stars _______ shine bright in the dark night sky.",
    correct: "Always",
    options: ["Always", "only", "Pushes"],
    emoji: "⭐",
    explanation: "Fabulous! 'Always' means the stars shine every single night!"
  },
  {
    id: 5,
    sentence: "We should brush our teeth _______ morning.",
    correct: "Every",
    options: ["Every", "only", "Turns"],
    emoji: "🪥",
    explanation: "Wonderful! 'Every' morning means each and every day without missing!"
  },
  {
    id: 6,
    sentence: "The cute baby _______ when Dad makes a funny face.",
    correct: "Laughs",
    options: ["Laughs", "Pushes", "Always"],
    emoji: "😂",
    explanation: "Amazing! The baby 'Laughs' with joy when things are funny!"
  }
];

interface GenderPair {
  masculine: string;
  feminine: string;
  mEmoji: string;
  fEmoji: string;
  example: string;
}

interface PluralPair {
  singular: string;
  plural: string;
  sEmoji: string;
  pEmoji: string;
  rule: string;
}

const GENDER_PAIRS: GenderPair[] = [
  { masculine: "Boy", feminine: "Girl", mEmoji: "👦", fEmoji: "👧", example: "The boy is playing with his sister, who is a smart girl." },
  { masculine: "King", feminine: "Queen", mEmoji: "🤴", fEmoji: "👸", example: "The King and the Queen live in a big golden castle." },
  { masculine: "Father", feminine: "Mother", mEmoji: "🧔", fEmoji: "👩", example: "My Father cooks dinner, and my Mother tells me stories." },
  { masculine: "Brother", feminine: "Sister", mEmoji: "👦", fEmoji: "👧", example: "He has one older brother and one little sister." },
  { masculine: "Uncle", feminine: "Aunt", mEmoji: "👨", fEmoji: "👩‍💼", example: "My Uncle bought me a toy, and my Aunt baked cupcakes!" },
  { masculine: "Lion", feminine: "Lioness", mEmoji: "🦁", fEmoji: "🐆", example: "The brave Lion sleeps, while the smart Lioness hunts." }
];

const PLURAL_PAIRS: PluralPair[] = [
  { singular: "Cat", plural: "Cats", sEmoji: "🐱", pEmoji: "🐱🐱", rule: "Just add -s" },
  { singular: "Ball", plural: "Balls", sEmoji: "⚽", pEmoji: "⚽⚽⚽", rule: "Just add -s" },
  { singular: "Bus", plural: "Buses", sEmoji: "🚌", pEmoji: "🚌🚌", rule: "Add -es for words ending in -s" },
  { singular: "Box", plural: "Boxes", sEmoji: "📦", pEmoji: "📦📦", rule: "Add -es for words ending in -x" },
  { singular: "Tomato", plural: "Tomatoes", sEmoji: "🍅", pEmoji: "🍅🍅🍅", rule: "Add -es for words ending in -o" },
  { singular: "Leaf", plural: "Leaves", sEmoji: "🍂", pEmoji: "🍂🍂🍂", rule: "Change -f or -fe to -ves" }
];

const GP_CHALLENGES = [
  {
    id: 1,
    type: "gender",
    question: "What is the female (Feminine) matching word for 'King'?",
    correct: "Queen",
    options: ["Queen", "Girl", "Aunt"],
    emoji: "👑👸",
    explanation: "Splendid! The King is Masculine, and the Queen is Feminine! 🤴 ➔ 👸"
  },
  {
    id: 2,
    type: "plural",
    question: "What is the plural of 'Leaf'?",
    correct: "Leaves",
    options: ["Leafs", "Leaves", "Leafes"],
    emoji: "🍂🍂",
    explanation: "Superb! Words ending in 'f' like 'Leaf' change 'f' to 'v' and add 'es' to become 'Leaves'! 🍂 ➔ 🍂🍂"
  },
  {
    id: 3,
    type: "gender",
    question: "What is the male (Masculine) matching word for 'Lioness'?",
    correct: "Lion",
    options: ["Lion", "Tiger", "Bear"],
    emoji: "🦁",
    explanation: "Excellent! The male is the Lion, and the female is the Lioness! 🦁"
  },
  {
    id: 4,
    type: "plural",
    question: "What is the plural of 'Bus'?",
    correct: "Buses",
    options: ["Buss", "Buses", "Busey"],
    emoji: "🚌🚌",
    explanation: "Brilliant! Since 'Bus' ends in 's', we add 'es' to make it 'Buses'!"
  },
  {
    id: 5,
    type: "gender",
    question: "What is the female (Feminine) matching word for 'Uncle'?",
    correct: "Aunt",
    options: ["Aunt", "Mother", "Sister"],
    emoji: "👩‍💼",
    explanation: "Fabulous! Uncle and Aunt are beautiful words for our family members! 👨 ➔ 👩‍💼"
  },
  {
    id: 6,
    type: "plural",
    question: "What is the plural of 'Toy'?",
    correct: "Toys",
    options: ["Toies", "Toys", "Toyes"],
    emoji: "🧸🧸",
    explanation: "Awesome! We just add 's' to make 'Toys'!"
  }
];

interface PrepositionItem {
  id: string;
  word: string;
  sentence: string;
  description: string;
  gigiStyle: string; // Tailwind styling relative to box
  emoji: string;
}

const PREPOSITION_ITEMS: PrepositionItem[] = [
  {
    id: "on",
    word: "on",
    sentence: "Gigi the Puppy is on the box.",
    description: "Use 'on' when something is touching and resting on top of a surface!",
    gigiStyle: "bottom-[92px] left-[calc(50%-28px)] z-20 scale-100",
    emoji: "🐶"
  },
  {
    id: "in",
    word: "in",
    sentence: "Gigi the Puppy is in the box.",
    description: "Use 'in' when something is inside or surrounded by a container!",
    gigiStyle: "bottom-[12px] left-[calc(50%-28px)] z-10 scale-75 opacity-90",
    emoji: "🐶"
  },
  {
    id: "under",
    word: "under",
    sentence: "Gigi the Puppy is under the box.",
    description: "Use 'under' when something is below or covered by another object!",
    gigiStyle: "-bottom-[28px] left-[calc(50%-28px)] z-20 scale-90",
    emoji: "🐶"
  },
  {
    id: "behind",
    word: "behind",
    sentence: "Gigi the Puppy is behind the box.",
    description: "Use 'behind' when something is at the back of another object!",
    gigiStyle: "bottom-[54px] left-[calc(50%-58px)] z-0 scale-85 opacity-50",
    emoji: "🐶"
  },
  {
    id: "near",
    word: "near",
    sentence: "Gigi the Puppy is near the box.",
    description: "Use 'near' when something is close to or next to another object!",
    gigiStyle: "bottom-0 left-[calc(50%-100px)] z-20 scale-100",
    emoji: "🐶"
  },
  {
    id: "over",
    word: "over",
    sentence: "Gigi the Puppy is jumping over the box.",
    description: "Use 'over' when something is higher than and moving across another object!",
    gigiStyle: "bottom-[160px] left-[calc(50%-28px)] z-20 scale-105",
    emoji: "🐶"
  }
];

interface PrepositionChallenge {
  id: number;
  sentence: string;
  correct: string;
  options: string[];
  emoji: string;
  explanation: string;
}

const PREPOSITION_CHALLENGES: PrepositionChallenge[] = [
  {
    id: 1,
    sentence: "The cute cat sits _______ the comfortable chair.",
    correct: "on",
    options: ["on", "in", "under"],
    emoji: "🐱🪑",
    explanation: "Perfect! The cat sits ON top of the chair! 🐱🪑"
  },
  {
    id: 2,
    sentence: "The little fish swims _______ the blue water bowl.",
    correct: "in",
    options: ["on", "in", "behind"],
    emoji: "🐠🥣",
    explanation: "Splendid! The fish swims IN side the water bowl! 🐠🥣"
  },
  {
    id: 3,
    sentence: "The sleepy puppy is resting _______ the soft blanket.",
    correct: "under",
    options: ["over", "under", "near"],
    emoji: "🐶🛌",
    explanation: "Marvelous! The puppy is cozy UNDER the blanket! 🐶🛌"
  },
  {
    id: 4,
    sentence: "The apple is falling right _______ the basket.",
    correct: "in",
    options: ["in", "under", "over"],
    emoji: "🍎🧺",
    explanation: "Brilliant! The apple lands IN the basket! 🍎🧺"
  },
  {
    id: 5,
    sentence: "The colorful butterfly is flying _______ the sweet flower.",
    correct: "over",
    options: ["under", "over", "behind"],
    emoji: "🦋🌸",
    explanation: "Wonderful! The butterfly flies OVER the flower in the sky! 🦋🌸"
  },
  {
    id: 6,
    sentence: "The white rabbit is hiding _______ the green bush.",
    correct: "behind",
    options: ["on", "behind", "over"],
    emoji: "🐰🌳",
    explanation: "Excellent! The rabbit is hiding BEHIND the green bush so we can't see it easily! 🐰🌳"
  }
];

interface ArticleItem {
  id: string;
  name: string;
  article: "a" | "an";
  emoji: string;
  startingSound: string;
}

const ARTICLE_ITEMS: ArticleItem[] = [
  { id: "apple", name: "apple", article: "an", emoji: "🍎", startingSound: "Vowel sound 'a'" },
  { id: "car", name: "car", article: "a", emoji: "🚗", startingSound: "Consonant sound 'c'" },
  { id: "egg", name: "egg", article: "an", emoji: "🥚", startingSound: "Vowel sound 'e'" },
  { id: "house", name: "house", article: "a", emoji: "🏠", startingSound: "Consonant sound 'h'" },
  { id: "elephant", name: "elephant", article: "an", emoji: "🐘", startingSound: "Vowel sound 'e'" },
  { id: "balloon", name: "balloon", article: "a", emoji: "🎈", startingSound: "Consonant sound 'b'" },
  { id: "icecream", name: "ice cream", article: "an", emoji: "🍦", startingSound: "Vowel sound 'i'" },
  { id: "umbrella", name: "umbrella", article: "an", emoji: "☂️", startingSound: "Vowel sound 'u'" },
  { id: "dog", name: "dog", article: "a", emoji: "🐶", startingSound: "Consonant sound 'd'" },
  { id: "orange", name: "orange", article: "an", emoji: "🍊", startingSound: "Vowel sound 'o'" },
  { id: "book", name: "book", article: "a", emoji: "📖", startingSound: "Consonant sound 'b'" },
  { id: "octopus", name: "octopus", article: "an", emoji: "🐙", startingSound: "Vowel sound 'o'" },
];

interface ArticleChallenge {
  id: number;
  sentence: string;
  correct: "a" | "an";
  options: ("a" | "an")[];
  emoji: string;
  explanation: string;
}

const ARTICLE_CHALLENGES: ArticleChallenge[] = [
  {
    id: 1,
    sentence: "I can see _______ elephant under the green tree.",
    correct: "an",
    options: ["a", "an"],
    emoji: "🐘🌳",
    explanation: "Super! We use 'an' before 'elephant' because 'elephant' starts with a vowel sound 'e'! 🐘"
  },
  {
    id: 2,
    sentence: "Tina has _______ red balloon in her hand.",
    correct: "a",
    options: ["a", "an"],
    emoji: "🎈👧",
    explanation: "Perfect! We use 'a' before 'red' because 'red' starts with a consonant sound 'r'! 🎈"
  },
  {
    id: 3,
    sentence: "We need _______ umbrella when it rains.",
    correct: "an",
    options: ["a", "an"],
    emoji: "☂️🌧️",
    explanation: "Excellent! 'umbrella' starts with a vowel sound 'u', so we say 'an umbrella'! ☂️"
  },
  {
    id: 4,
    sentence: "Rohan rode _______ bicycle to the park.",
    correct: "a",
    options: ["a", "an"],
    emoji: "🚲🌳",
    explanation: "Great! 'bicycle' starts with a consonant sound 'b', so we use 'a bicycle'! 🚲"
  },
  {
    id: 5,
    sentence: "Mother bought _______ sweet orange from the market.",
    correct: "a",
    options: ["a", "an"],
    emoji: "🍊🛒",
    explanation: "Correct! Even though orange starts with 'o', the word immediately after the blank is 'sweet', which starts with consonant 's'! So we say 'a sweet orange'! 🍊"
  },
  {
    id: 6,
    sentence: "There is _______ octopus swimming in the deep sea.",
    correct: "an",
    options: ["a", "an"],
    emoji: "🐙🌊",
    explanation: "Splendid! We say 'an octopus' because 'octopus' starts with a vowel sound 'o'! 🐙"
  },
];

export default function EnglishSubject({ onScoreUpdate }: EnglishSubjectProps) {
  // Navigation Tabs
  const [activeTab, setActiveTab] = useState<"speech-lab" | "grammar-quiz" | "genders-plurals" | "position-words" | "articles-lab" | null>(null);
  
  // 1. Phonics / Speech Lab States
  const [selectedWord, setSelectedWord] = useState<PhonicsWord | null>(null);
  const [isPlayingSyllable, setIsPlayingSyllable] = useState(false);
  const [activeSyllableIdx, setActiveSyllableIdx] = useState<number | null>(null);
  const [masteredWords, setMasteredWords] = useState<string[]>([]);
  
  // Phonics Sentences Challenge states
  const [phonicsChallengeIdx, setPhonicsChallengeIdx] = useState(0);
  const [selectedPhonicsAns, setSelectedPhonicsAns] = useState<string | null>(null);
  const [isPhonicsCorrect, setIsPhonicsCorrect] = useState<boolean | null>(null);
  const [showPhonicsExplanation, setShowPhonicsExplanation] = useState(false);
  const [phonicsQuizCompleted, setPhonicsQuizCompleted] = useState(false);
  const [phonicsScore, setPhonicsScore] = useState(0);

  // 2. Grammar Quiz States
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOptIdx, setSelectedOptIdx] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [grammarScore, setGrammarScore] = useState(0);
  const [showExplanation, setShowExplanation] = useState(false);
  const [completed, setCompleted] = useState(false);

  // 3. Genders & Plurals States
  const [selectedGender, setSelectedGender] = useState<GenderPair | null>(null);
  const [selectedPlural, setSelectedPlural] = useState<PluralPair | null>(null);
  
  const [activeGpChallengeIdx, setActiveGpChallengeIdx] = useState(0);
  const [selectedGpAns, setSelectedGpAns] = useState<string | null>(null);
  const [isGpCorrect, setIsGpCorrect] = useState<boolean | null>(null);
  const [showGpExplanation, setShowGpExplanation] = useState(false);
  const [gpQuizCompleted, setGpQuizCompleted] = useState(false);
  const [genderPluralScore, setGenderPluralScore] = useState(0);

  // 4. Position Words (Prepositions) States
  const [selectedPrep, setSelectedPrep] = useState<string>("on");
  const [activePrepChallengeIdx, setActivePrepChallengeIdx] = useState(0);
  const [selectedPrepAns, setSelectedPrepAns] = useState<string | null>(null);
  const [isPrepCorrect, setIsPrepCorrect] = useState<boolean | null>(null);
  const [showPrepExplanation, setShowPrepExplanation] = useState(false);
  const [prepQuizCompleted, setPrepQuizCompleted] = useState(false);
  const [prepScore, setPrepScore] = useState(0);

  // 5. Articles (A / An) Lab States
  const [activeArticleItemIdx, setActiveArticleItemIdx] = useState(0);
  const [sortedArticles, setSortedArticles] = useState<Record<string, "a" | "an">>({});
  const [articleSortFeedback, setArticleSortFeedback] = useState<{ isCorrect: boolean; text: string } | null>(null);
  
  const [activeArtChallengeIdx, setActiveArtChallengeIdx] = useState(0);
  const [selectedArtAns, setSelectedArtAns] = useState<"a" | "an" | null>(null);
  const [isArtCorrect, setIsArtCorrect] = useState<boolean | null>(null);
  const [showArtExplanation, setShowArtExplanation] = useState(false);
  const [artQuizCompleted, setArtQuizCompleted] = useState(false);
  const [articlesScore, setArticlesScore] = useState(0);

  // Text-To-Speech Pronunciation helpers
  const speakWord = (wordText: string) => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(wordText);
      utterance.lang = "en-US";
      utterance.rate = 0.75; // Slower, clearer pronunciation for learning children
      utterance.pitch = 1.1; // Cheerful tone
      window.speechSynthesis.speak(utterance);
    }
  };

  const speakSyllableSegment = async (wordObj: PhonicsWord) => {
    if (!("speechSynthesis" in window) || isPlayingSyllable) return;
    setIsPlayingSyllable(true);
    window.speechSynthesis.cancel();

    // Loop and play each syllable with delays and visual active triggers
    for (let i = 0; i < wordObj.syllables.length; i++) {
      setActiveSyllableIdx(i);
      const syl = wordObj.syllables[i];
      const utterance = new SpeechSynthesisUtterance(syl);
      utterance.lang = "en-US";
      utterance.rate = 0.6; // extra slow for phonics parts
      utterance.pitch = 1.15;
      window.speechSynthesis.speak(utterance);
      
      // Wait for speech to complete
      await new Promise(resolve => setTimeout(resolve, 850));
    }

    // Play entire word at the end
    setActiveSyllableIdx(null);
    const fullUtterance = new SpeechSynthesisUtterance(wordObj.word);
    fullUtterance.lang = "en-US";
    fullUtterance.rate = 0.8;
    window.speechSynthesis.speak(fullUtterance);
    
    // Add to mastered list if not already there
    if (!masteredWords.includes(wordObj.word)) {
      setMasteredWords(prev => [...prev, wordObj.word]);
      onScoreUpdate(5);
    }
    
    setIsPlayingSyllable(false);
  };

  const speakGenderPair = (pair: GenderPair) => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const sentence = `${pair.masculine} is Masculine, ${pair.feminine} is Feminine.`;
      const utterance = new SpeechSynthesisUtterance(sentence);
      utterance.lang = "en-US";
      utterance.rate = 0.75;
      utterance.pitch = 1.1;
      window.speechSynthesis.speak(utterance);
    }
  };

  const speakPluralPair = (pair: PluralPair) => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const sentence = `Singular is ${pair.singular}, Plural is ${pair.plural}.`;
      const utterance = new SpeechSynthesisUtterance(sentence);
      utterance.lang = "en-US";
      utterance.rate = 0.75;
      utterance.pitch = 1.1;
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleGpSubmit = (ans: string) => {
    if (isGpCorrect !== null) return;
    setSelectedGpAns(ans);
    const activeChallenge = GP_CHALLENGES[activeGpChallengeIdx];
    if (ans === activeChallenge.correct) {
      setIsGpCorrect(true);
      setGenderPluralScore(prev => prev + 10);
      onScoreUpdate(10);
      playSuccessSound();
      
      setTimeout(() => speakWord(activeChallenge.question.replace("_______", activeChallenge.correct) + ". " + activeChallenge.correct), 500);
    } else {
      setIsGpCorrect(false);
    }
    setShowGpExplanation(true);
  };

  const handleNextGpChallenge = () => {
    if (activeGpChallengeIdx < GP_CHALLENGES.length - 1) {
      setActiveGpChallengeIdx(prev => prev + 1);
      setSelectedGpAns(null);
      setIsGpCorrect(null);
      setShowGpExplanation(false);
    } else {
      setGpQuizCompleted(true);
    }
  };

  const handleRestartGp = () => {
    setActiveGpChallengeIdx(0);
    setSelectedGpAns(null);
    setIsGpCorrect(null);
    setShowGpExplanation(false);
    setGpQuizCompleted(false);
    setGenderPluralScore(0);
  };

  // Preposition Words (Position Words) actions
  const handlePrepSubmit = (ans: string) => {
    if (isPrepCorrect !== null) return;
    setSelectedPrepAns(ans);
    const activeChallenge = PREPOSITION_CHALLENGES[activePrepChallengeIdx];
    if (ans === activeChallenge.correct) {
      setIsPrepCorrect(true);
      setPrepScore(prev => prev + 10);
      onScoreUpdate(10);
      playSuccessSound();
      
      setTimeout(() => speakWord(activeChallenge.sentence.replace("_______", activeChallenge.correct) + ". " + activeChallenge.correct), 500);
    } else {
      setIsPrepCorrect(false);
    }
    setShowPrepExplanation(true);
  };

  const handleNextPrepChallenge = () => {
    if (activePrepChallengeIdx < PREPOSITION_CHALLENGES.length - 1) {
      setActivePrepChallengeIdx(prev => prev + 1);
      setSelectedPrepAns(null);
      setIsPrepCorrect(null);
      setShowPrepExplanation(false);
    } else {
      setPrepQuizCompleted(true);
    }
  };

  const handleRestartPrep = () => {
    setActivePrepChallengeIdx(0);
    setSelectedPrepAns(null);
    setIsPrepCorrect(null);
    setShowPrepExplanation(false);
    setPrepQuizCompleted(false);
    setPrepScore(0);
  };

  // Articles sorting & quiz actions
  const handleSortArticle = (chosenArticle: "a" | "an") => {
    if (articleSortFeedback !== null) return;
    const currentItem = ARTICLE_ITEMS[activeArticleItemIdx];
    const isCorrect = chosenArticle === currentItem.article;
    
    if (isCorrect) {
      setArticleSortFeedback({
        isCorrect: true,
        text: `Correct! It is "${currentItem.article.toUpperCase()} ${currentItem.name.toUpperCase()}"! 🌟 (${currentItem.startingSound})`
      });
      setSortedArticles(prev => ({ ...prev, [currentItem.id]: chosenArticle }));
      setArticlesScore(prev => prev + 5);
      onScoreUpdate(5);
      playSuccessSound();
      speakWord(`${currentItem.article} ${currentItem.name}`);
    } else {
      setArticleSortFeedback({
        isCorrect: false,
        text: `Whoops! Let's try again. "${currentItem.name}" starts with a ${currentItem.startingSound}, so it takes "${currentItem.article.toUpperCase()}"!`
      });
      speakWord(`No, it is ${currentItem.article} ${currentItem.name}`);
    }
  };

  const handleNextSortItem = () => {
    setArticleSortFeedback(null);
    setActiveArticleItemIdx((prev) => (prev + 1) % ARTICLE_ITEMS.length);
  };

  const handleArtSubmit = (ans: "a" | "an") => {
    if (isArtCorrect !== null) return;
    setSelectedArtAns(ans);
    const activeChallenge = ARTICLE_CHALLENGES[activeArtChallengeIdx];
    if (ans === activeChallenge.correct) {
      setIsArtCorrect(true);
      setArticlesScore(prev => prev + 10);
      onScoreUpdate(10);
      playSuccessSound();
      
      setTimeout(() => speakWord(activeChallenge.sentence.replace("_______", activeChallenge.correct) + ". " + activeChallenge.correct), 500);
    } else {
      setIsArtCorrect(false);
    }
    setShowArtExplanation(true);
  };

  const handleNextArtChallenge = () => {
    if (activeArtChallengeIdx < ARTICLE_CHALLENGES.length - 1) {
      setActiveArtChallengeIdx(prev => prev + 1);
      setSelectedArtAns(null);
      setIsArtCorrect(null);
      setShowArtExplanation(false);
    } else {
      setArtQuizCompleted(true);
    }
  };

  const handleRestartArticles = () => {
    setActiveArticleItemIdx(0);
    setSortedArticles({});
    setArticleSortFeedback(null);
    setActiveArtChallengeIdx(0);
    setSelectedArtAns(null);
    setIsArtCorrect(null);
    setShowArtExplanation(false);
    setArtQuizCompleted(false);
    setArticlesScore(0);
  };

  // Grammar quiz helper actions
  const activeQuest = ENGLISH_QUESTIONS[currentIdx];

  const handleOptionClick = (optIdx: number) => {
    if (isAnswered) return;
    setSelectedOptIdx(optIdx);
    setIsAnswered(true);
    setShowExplanation(true);

    const option = activeQuest.options[optIdx];
    if (option.isCorrect) {
      setGrammarScore(prev => prev + 10);
      onScoreUpdate(10);
      playSuccessSound();
    }
  };

  const handleNext = () => {
    if (currentIdx < ENGLISH_QUESTIONS.length - 1) {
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
    setGrammarScore(0);
    setShowExplanation(false);
    setCompleted(false);
  };

  // Phonics Sentences Quiz helper actions
  const activePhonicsChallenge = PHONICS_CHALLENGES[phonicsChallengeIdx];

  const handlePhonicsSubmit = (ans: string) => {
    if (isPhonicsCorrect !== null) return;
    setSelectedPhonicsAns(ans);
    if (ans === activePhonicsChallenge.correct) {
      setIsPhonicsCorrect(true);
      setPhonicsScore(prev => prev + 10);
      onScoreUpdate(10);
      playSuccessSound();
      
      // Trigger voice read of completed sentence
      const completedSentence = activePhonicsChallenge.sentence.replace("_______", activePhonicsChallenge.correct);
      setTimeout(() => speakWord(completedSentence), 500);
    } else {
      setIsPhonicsCorrect(false);
    }
    setShowPhonicsExplanation(true);
  };

  const handleNextPhonicsChallenge = () => {
    if (phonicsChallengeIdx < PHONICS_CHALLENGES.length - 1) {
      setPhonicsChallengeIdx(prev => prev + 1);
      setSelectedPhonicsAns(null);
      setIsPhonicsCorrect(null);
      setShowPhonicsExplanation(false);
    } else {
      setPhonicsQuizCompleted(true);
    }
  };

  const handleRestartPhonics = () => {
    setPhonicsChallengeIdx(0);
    setSelectedPhonicsAns(null);
    setIsPhonicsCorrect(null);
    setShowPhonicsExplanation(false);
    setPhonicsQuizCompleted(false);
    setPhonicsScore(0);
  };

  return (
    <div className="bg-white rounded-3xl border-4 border-sky-200 p-5 md:p-6 shadow-xl relative overflow-hidden" id="english-subject-container">
      {/* Decorative book overlay */}
      <div className="absolute top-2 right-3 opacity-10 select-none text-7xl pointer-events-none">
        🗣️
      </div>

      {/* Main Headers */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b-2 border-sky-50 pb-4 mb-5 gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 bg-sky-500 rounded-xl flex items-center justify-center text-xl text-white shadow-xs">
            🗣️
          </div>
          <div>
            <h2 className="font-black text-xl text-slate-800 font-sans tracking-tight">English Speech & Phonics</h2>
            <p className="text-xs text-sky-600 font-bold font-mono">Word Reading • Pronunciation • Spelling</p>
          </div>
        </div>
        <div className="flex items-center gap-2 self-start sm:self-auto bg-sky-50 px-3 py-1.5 rounded-full border border-sky-100">
          <Trophy className="w-4 h-4 text-sky-600" />
          <span className="text-xs font-black text-sky-950 font-sans">
            Score: {phonicsScore + masteredWords.length * 5 + grammarScore + genderPluralScore + prepScore + articlesScore} Points
          </span>
        </div>
      </div>

      {/* Tab Selectors & Back Button */}
      {activeTab !== null ? (
        <button
          onClick={() => setActiveTab(null)}
          className="flex items-center gap-1.5 text-xs font-black text-slate-500 hover:text-slate-800 bg-slate-100 hover:bg-slate-200/80 px-4 py-2.5 rounded-xl border border-slate-200 transition-all cursor-pointer self-start mb-6 shadow-xxs"
          id="btn-back-to-english-menu"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to English Topics</span>
        </button>
      ) : (
        <div className="flex flex-col gap-4 py-2 mb-6" id="english-menu-list">
          <p className="text-xs text-slate-500 font-bold font-sans uppercase tracking-wider mb-1">
            Select an English Topic to Start Learning:
          </p>
          
          <button
            onClick={() => setActiveTab("speech-lab")}
            className="w-full flex items-center justify-between p-5 rounded-2xl bg-sky-50 border-2 border-b-4 border-sky-200 hover:border-sky-400 hover:bg-sky-100/50 transition-all text-left cursor-pointer group"
            id="btn-menu-speech-lab"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-sky-500 rounded-xl flex items-center justify-center text-2xl text-white shadow-sm shrink-0">
                🗣️
              </div>
              <div>
                <h3 className="font-extrabold text-sm md:text-base text-sky-950 font-sans group-hover:text-sky-600 transition-colors">
                  Phonics speech lab
                </h3>
                <p className="text-xs text-sky-700/80 font-semibold font-sans mt-0.5">
                  Learn letters, sounds, syllables, and matching sentences!
                </p>
              </div>
            </div>
            <div className="w-8 h-8 bg-white border border-sky-200 rounded-full flex items-center justify-center text-sky-600 group-hover:scale-110 transition-transform">
              <ArrowRight className="w-4 h-4" />
            </div>
          </button>

          <button
            onClick={() => setActiveTab("genders-plurals")}
            className="w-full flex items-center justify-between p-5 rounded-2xl bg-emerald-50 border-2 border-b-4 border-emerald-200 hover:border-emerald-400 hover:bg-emerald-100/50 transition-all text-left cursor-pointer group"
            id="btn-menu-genders-plurals"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center text-2xl text-white shadow-sm shrink-0">
                👫
              </div>
              <div>
                <h3 className="font-extrabold text-sm md:text-base text-emerald-950 font-sans group-hover:text-emerald-600 transition-colors">
                  Genders & Plurals Lab
                </h3>
                <p className="text-xs text-emerald-700/80 font-semibold font-sans mt-0.5">
                  Explore Boy/Girl words & Singular/Plural spelling rules!
                </p>
              </div>
            </div>
            <div className="w-8 h-8 bg-white border border-emerald-200 rounded-full flex items-center justify-center text-emerald-600 group-hover:scale-110 transition-transform">
              <ArrowRight className="w-4 h-4" />
            </div>
          </button>

          <button
            onClick={() => setActiveTab("grammar-quiz")}
            className="w-full flex items-center justify-between p-5 rounded-2xl bg-indigo-50 border-2 border-b-4 border-indigo-200 hover:border-indigo-400 hover:bg-indigo-100/50 transition-all text-left cursor-pointer group"
            id="btn-menu-grammar-quiz"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-indigo-500 rounded-xl flex items-center justify-center text-2xl text-white shadow-sm shrink-0">
                📝
              </div>
              <div>
                <h3 className="font-extrabold text-sm md:text-base text-indigo-950 font-sans group-hover:text-indigo-600 transition-colors">
                  Grammer & Spelling Quiz
                </h3>
                <p className="text-xs text-indigo-700/80 font-semibold font-sans mt-0.5">
                  Practice rhyming, grammar, opposites, and tricky vowels!
                </p>
              </div>
            </div>
            <div className="w-8 h-8 bg-white border border-indigo-200 rounded-full flex items-center justify-center text-indigo-600 group-hover:scale-110 transition-transform">
              <ArrowRight className="w-4 h-4" />
            </div>
          </button>

          <button
            onClick={() => setActiveTab("position-words")}
            className="w-full flex items-center justify-between p-5 rounded-2xl bg-amber-50 border-2 border-b-4 border-amber-200 hover:border-amber-400 hover:bg-amber-100/50 transition-all text-left cursor-pointer group"
            id="btn-menu-position-words"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-amber-500 rounded-xl flex items-center justify-center text-2xl text-white shadow-sm shrink-0">
                📦
              </div>
              <div>
                <h3 className="font-extrabold text-sm md:text-base text-amber-950 font-sans group-hover:text-amber-600 transition-colors">
                  Position Words Lab
                </h3>
                <p className="text-xs text-amber-700/80 font-semibold font-sans mt-0.5">
                  Play with Gigi the Puppy and learn words like in, on, under & near!
                </p>
              </div>
            </div>
            <div className="w-8 h-8 bg-white border border-amber-200 rounded-full flex items-center justify-center text-amber-600 group-hover:scale-110 transition-transform">
              <ArrowRight className="w-4 h-4" />
            </div>
          </button>

          <button
            onClick={() => setActiveTab("articles-lab")}
            className="w-full flex items-center justify-between p-5 rounded-2xl bg-rose-50 border-2 border-b-4 border-rose-200 hover:border-rose-400 hover:bg-rose-100/50 transition-all text-left cursor-pointer group"
            id="btn-menu-articles-lab"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-rose-500 rounded-xl flex items-center justify-center text-2xl text-white shadow-sm shrink-0">
                🍎
              </div>
              <div>
                <h3 className="font-extrabold text-sm md:text-base text-rose-950 font-sans group-hover:text-rose-600 transition-colors">
                  Articles Lab (A / An)
                </h3>
                <p className="text-xs text-rose-700/80 font-semibold font-sans mt-0.5">
                  Sort fun words into 'A' and 'An' baskets and play the Articles challenge!
                </p>
              </div>
            </div>
            <div className="w-8 h-8 bg-white border border-rose-200 rounded-full flex items-center justify-center text-rose-600 group-hover:scale-110 transition-transform">
              <ArrowRight className="w-4 h-4" />
            </div>
          </button>
        </div>
      )}

      <AnimatePresence mode="wait">
        {/* TAB 1: PHONICS SPEECH LAB */}
        {activeTab === "speech-lab" && (
          <motion.div
            key="speech-lab"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            {/* Tricky Words Cards Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3.5">
              {PHONICS_WORDS.map((w) => {
                const isSelected = selectedWord?.word === w.word;
                const isMastered = masteredWords.includes(w.word);
                return (
                  <button
                    key={w.word}
                    onClick={() => {
                      setSelectedWord(w);
                      speakWord(w.word);
                    }}
                    className={`flex flex-col items-center justify-between p-4 rounded-2xl border-2 border-b-4 text-center cursor-pointer transition-all ${
                      isSelected
                        ? "bg-sky-50 border-sky-400 text-sky-950 scale-102"
                        : "bg-white border-slate-200 hover:bg-slate-50 text-slate-700"
                    }`}
                    id={`btn-phonics-card-${w.word}`}
                  >
                    <div className="flex items-center justify-between w-full mb-1">
                      <span className={`text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full ${
                        isMastered ? "bg-emerald-100 text-emerald-800" : "bg-sky-100 text-sky-700"
                      }`}>
                        {isMastered ? "Mastered ✓" : "Tricky word"}
                      </span>
                      <span className="text-xl">{w.emoji}</span>
                    </div>

                    <div className="my-2">
                      <span className="text-xl md:text-2xl font-black font-sans tracking-tight block">
                        {w.word}
                      </span>
                      <span className="text-[11px] font-mono font-semibold text-gray-400">
                        /{w.phonetic}/
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 bg-sky-500/10 hover:bg-sky-500/20 px-2.5 py-1 rounded-full text-[10px] font-bold text-sky-700 mt-2">
                      <Volume2 className="w-3 h-3" />
                      <span>Hear Sound</span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Word Details & Sound Segment Panel */}
            <AnimatePresence mode="wait">
              {selectedWord && (
                <motion.div
                  key={selectedWord.word}
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="bg-sky-50/60 border-2 border-sky-100 rounded-3xl p-5 space-y-4"
                >
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-sky-100 pb-3 gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl font-black text-sky-900 font-sans uppercase">
                          {selectedWord.word}
                        </span>
                        <span className="text-base text-gray-500 font-mono">
                          /{selectedWord.phonetic}/
                        </span>
                      </div>
                      <p className="text-xs text-sky-800 font-medium">
                        <strong>Meaning:</strong> {selectedWord.meaning}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => speakWord(selectedWord.word)}
                        className="flex items-center gap-1.5 bg-sky-500 hover:bg-sky-600 text-white px-3.5 py-2 rounded-xl text-xs font-black shadow-xxs cursor-pointer border-b-2 border-sky-700"
                        id="btn-speak-full-word"
                      >
                        <Volume2 className="w-4 h-4" />
                        <span>Say Full Word</span>
                      </button>

                      <button
                        onClick={() => speakSyllableSegment(selectedWord)}
                        disabled={isPlayingSyllable}
                        className={`flex items-center gap-1.5 bg-teal-500 hover:bg-teal-600 text-white px-3.5 py-2 rounded-xl text-xs font-black shadow-xxs cursor-pointer border-b-2 border-teal-700 ${
                          isPlayingSyllable ? "opacity-50 cursor-not-allowed" : ""
                        }`}
                        id="btn-speak-syllables"
                      >
                        <Play className="w-4 h-4" />
                        <span>Slow Phonics 🗣️</span>
                      </button>
                    </div>
                  </div>

                  {/* Syllables Highlight Tracker */}
                  <div className="flex flex-col items-center justify-center py-4 bg-white/60 border border-sky-50 rounded-2xl gap-3">
                    <span className="text-[10px] text-sky-600 font-black tracking-widest uppercase font-mono">
                      Syllable Segments
                    </span>
                    <div className="flex items-center gap-4">
                      {selectedWord.syllables.map((syl, sIdx) => {
                        const isActive = activeSyllableIdx === sIdx;
                        return (
                          <React.Fragment key={sIdx}>
                            <motion.span
                              animate={isActive ? { scale: 1.3, color: "#0284c7" } : { scale: 1 }}
                              className={`text-xl md:text-2xl font-black px-4 py-2 rounded-2xl border-2 transition-all ${
                                isActive 
                                  ? "bg-sky-100 border-sky-400 text-sky-800 shadow-md font-sans" 
                                  : "bg-slate-50 border-slate-100 text-slate-600 font-sans"
                              }`}
                            >
                              {syl}
                            </motion.span>
                            {sIdx < selectedWord.syllables.length - 1 && (
                              <span className="text-slate-300 font-black text-xl">·</span>
                            )}
                          </React.Fragment>
                        );
                      })}
                    </div>
                    <span className="text-[10px] text-gray-400 font-semibold font-sans italic text-center px-4">
                      {isPlayingSyllable ? "Listening carefully..." : "Tap 'Slow Phonics' to hear segments with pauses!"}
                    </span>
                  </div>

                  {/* Word Read-Along Sentences */}
                  <div className="space-y-2">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block font-mono">
                      Click words to hear them spoken! (Interactive Read-Along) 📖
                    </span>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {selectedWord.sentences.map((sentObj, idx) => {
                        const words = sentObj.sentence.split(" ");
                        return (
                          <div
                            key={idx}
                            className="bg-white/80 p-3 rounded-2xl border border-sky-50 flex gap-2.5 items-start shadow-xxs"
                          >
                            <span className="text-lg mt-0.5 shrink-0">💬</span>
                            <div className="flex flex-wrap items-center gap-1">
                              {words.map((w, wIdx) => {
                                const cleanWord = w.replace(/[.,/#!$%^&*;:{}=\-_`~()]/g, "");
                                const isHighlight = cleanWord.toLowerCase() === sentObj.highlight.toLowerCase();
                                return (
                                  <button
                                    key={wIdx}
                                    onClick={() => speakWord(cleanWord)}
                                    className={`px-1.5 py-0.5 rounded-md text-xs font-black tracking-wide cursor-pointer transition-all active:scale-90 font-sans border border-dashed ${
                                      isHighlight
                                        ? "bg-amber-100 border-amber-300 text-amber-900 text-sm py-1 font-black"
                                        : "bg-sky-50/40 border-transparent hover:border-sky-300 text-slate-700 hover:bg-sky-100/50"
                                    }`}
                                  >
                                    {w}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Word Fun Fact */}
                  <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-3.5 flex gap-2 text-xs">
                    <Sparkles className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <p className="text-emerald-800 font-sans font-semibold">
                      <strong>Fun Reading Fact:</strong> {selectedWord.funFact}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Complete the Phonics Sentence Practice Challenge */}
            <div className="bg-sky-100/40 border-2 border-sky-100 rounded-3xl p-5 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-sky-600 animate-bounce" />
                  <h3 className="font-black text-slate-800 text-base font-sans">
                    Read & Complete Challenge!
                  </h3>
                </div>
                <span className="text-xs text-gray-500 font-mono font-bold">
                  Card {phonicsChallengeIdx + 1} of {PHONICS_CHALLENGES.length}
                </span>
              </div>

              {!phonicsQuizCompleted ? (
                <div className="space-y-4">
                  {/* The Sentence Frame Card */}
                  <div className="bg-white p-5 rounded-2xl border border-sky-100 flex items-center justify-between gap-4">
                    <div className="space-y-1.5 flex-1">
                      <p className="text-sm font-black text-sky-900 font-sans uppercase tracking-widest">
                        Fill in the blank:
                      </p>
                      {/* Active Sentence Words Reader */}
                      <div className="flex flex-wrap items-center gap-1.5">
                        {activePhonicsChallenge.sentence.split(" ").map((w, wIdx) => {
                          const cleanWord = w.replace(/[.,/#!$%^&*;:{}=\-_`~()]/g, "");
                          const isBlank = w === "_______";
                          return isBlank ? (
                            <span
                              key={wIdx}
                              className="inline-block px-4 py-1.5 bg-yellow-100 border-2 border-dashed border-yellow-400 rounded-xl text-yellow-950 font-black font-sans text-sm md:text-base animate-pulse min-w-[70px] text-center"
                            >
                              ?
                            </span>
                          ) : (
                            <button
                              key={wIdx}
                              onClick={() => speakWord(cleanWord)}
                              className="px-2 py-1 bg-sky-50 border border-sky-100 hover:border-sky-300 rounded-lg text-xs md:text-sm font-black text-sky-900 cursor-pointer transition-all active:scale-90"
                            >
                              {w}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                    <div className="text-4xl bg-sky-50 p-3 rounded-2xl">
                      {activePhonicsChallenge.emoji}
                    </div>
                  </div>

                  {/* Audio read-along prompt */}
                  <div className="flex items-center justify-between bg-white/40 px-3 py-2 rounded-xl border border-dashed border-sky-200">
                    <span className="text-[11px] text-slate-400 font-bold italic">
                      Click any word to hear how it sounds!
                    </span>
                    <button
                      onClick={() => speakWord(activePhonicsChallenge.sentence.replace("_______", "blank"))}
                      className="flex items-center gap-1 text-[10px] bg-sky-500 hover:bg-sky-600 text-white px-2.5 py-1.5 rounded-lg font-bold cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>Hear Sentence</span>
                    </button>
                  </div>

                  {/* Option Buttons */}
                  <div className="grid grid-cols-3 gap-3">
                    {activePhonicsChallenge.options.map((opt) => {
                      const isSelected = selectedPhonicsAns === opt;
                      const isCorrect = opt === activePhonicsChallenge.correct;

                      let btnStyle = "bg-white border-slate-200 hover:bg-slate-50 text-slate-800";
                      if (isPhonicsCorrect !== null) {
                        if (isCorrect) {
                          btnStyle = "bg-emerald-100 border-emerald-400 text-emerald-950 font-black";
                        } else if (isSelected) {
                          btnStyle = "bg-rose-100 border-rose-400 text-rose-950";
                        } else {
                          btnStyle = "bg-slate-50 border-slate-200 text-slate-300 opacity-60";
                        }
                      }

                      return (
                        <button
                          key={opt}
                          disabled={isPhonicsCorrect !== null}
                          onClick={() => handlePhonicsSubmit(opt)}
                          className={`py-3.5 px-2 rounded-2xl border-2 border-b-4 text-center text-xs md:text-sm font-black tracking-wide transition-all cursor-pointer ${btnStyle}`}
                          id={`btn-phonics-opt-${opt}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>

                  {/* Feedback Explanation */}
                  <AnimatePresence>
                    {showPhonicsExplanation && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        className="bg-emerald-50 border-2 border-emerald-200 p-4 rounded-2xl space-y-3"
                      >
                        <div className="flex items-start gap-2.5 text-xs text-emerald-900 font-bold">
                          {isPhonicsCorrect ? (
                            <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
                          ) : (
                            <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                          )}
                          <p className="font-sans leading-relaxed">
                            {isPhonicsCorrect 
                              ? activePhonicsChallenge.explanation 
                              : `Oops! The correct word is '${activePhonicsChallenge.correct}'. Let's hear the full correct sentence to practice!`}
                          </p>
                        </div>
                        <button
                          onClick={handleNextPhonicsChallenge}
                          className="flex items-center justify-center gap-2 w-full bg-emerald-500 hover:bg-emerald-600 text-white font-black py-3 rounded-xl border-b-4 border-emerald-700 transition-all font-sans text-xs cursor-pointer"
                          id="btn-next-phonics"
                        >
                          <span>
                            {phonicsChallengeIdx < PHONICS_CHALLENGES.length - 1 
                              ? "Next Practice Challenge" 
                              : "Complete Phonics Round"}
                          </span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <div className="text-center py-6 space-y-4">
                  <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center text-3xl mx-auto border-2 border-emerald-300">
                    🏆🌟
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-lg font-black text-slate-800 font-sans">
                      Super Reader Mastered!
                    </h4>
                    <p className="text-xs text-slate-600 max-w-sm mx-auto font-sans leading-relaxed">
                      Outstanding work, Sidharth! You practiced sight pronunciation for tricky words and solved all the spelling frames correctly!
                    </p>
                  </div>
                  <button
                    onClick={handleRestartPhonics}
                    className="flex items-center gap-1.5 mx-auto bg-sky-500 hover:bg-sky-600 text-white font-black px-5 py-2.5 rounded-2xl border-b-4 border-sky-700 text-xs cursor-pointer"
                    id="btn-restart-phonics"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Practice Pronunciation Again</span>
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* TAB 2: GRAMMAR & SPELLING QUIZ */}
        {activeTab === "grammar-quiz" && (
          <motion.div
            key="grammar-quiz"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            {!completed ? (
              <motion.div
                key={currentIdx}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-6"
              >
                {/* Question Card */}
                <div className="bg-sky-50/50 rounded-2xl border border-sky-100 p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] bg-sky-100 text-sky-800 font-bold px-2.5 py-1 rounded-full uppercase tracking-wider font-mono">
                      Topic: {activeQuest.category}
                    </span>
                    <span className="text-xs text-gray-400 font-bold font-mono">
                      Question {currentIdx + 1} of {ENGLISH_QUESTIONS.length}
                    </span>
                  </div>
                  <h3 className="text-base md:text-lg font-black text-slate-800 font-sans leading-snug">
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
                        optionStyle = "bg-sky-100 border-sky-400 text-sky-950 font-extrabold";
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
                        id={`english-opt-btn-${idx}`}
                      >
                        <span className="text-2xl bg-white p-2 rounded-xl shadow-xs border shrink-0">
                          {option.emoji}
                        </span>
                        <span className="flex-1 font-bold">{option.text}</span>
                        {isAnswered && isCorrect && (
                          <CheckCircle className="w-6 h-6 text-sky-600 shrink-0" />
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
                      className="bg-sky-50 border-2 border-sky-200 p-4 rounded-2xl space-y-3"
                    >
                      <p className="text-xs md:text-sm font-semibold text-sky-950 font-sans leading-relaxed">
                        {activeQuest.explanation}
                      </p>
                      <button
                        onClick={handleNext}
                        className="flex items-center justify-center gap-2 w-full bg-sky-500 hover:bg-sky-600 text-white font-black py-3 rounded-xl border-b-4 border-sky-700 transition-all font-sans text-xs cursor-pointer"
                        id="english-next-btn"
                      >
                        <span>{currentIdx < ENGLISH_QUESTIONS.length - 1 ? "Next Question" : "Complete English Quiz"}</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>

                {!isAnswered && (
                  <div className="flex items-start gap-2.5 bg-amber-50 p-3.5 rounded-2xl border border-amber-100 text-xs">
                    <HelpCircle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                    <p className="text-amber-800 font-medium font-sans">
                      <strong>Tip:</strong> {activeQuest.hint}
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
                <div className="w-20 h-20 bg-sky-100 rounded-full flex items-center justify-center text-4xl mx-auto shadow-md border-2 border-sky-300">
                  📚🎓
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-black text-slate-800 font-sans">Grammar Whiz Kid!</h3>
                  <p className="text-xs md:text-sm text-slate-600 font-sans max-w-sm mx-auto leading-relaxed">
                    Fabulous! You completed the English Grammar challenges with great vocabulary. You scored <strong>{grammarScore}</strong> out of <strong>50 points</strong>!
                  </p>
                </div>
                <button
                  onClick={handleRestart}
                  className="bg-sky-500 hover:bg-sky-600 text-white font-black px-6 py-3 rounded-2xl border-b-4 border-sky-700 active:scale-95 transition-all font-sans text-xs cursor-pointer"
                  id="english-restart-btn"
                >
                  Play English Again! 📖
                </button>
              </motion.div>
            )}
          </motion.div>
        )}

        {/* TAB 3: GENDERS & PLURALS LAB */}
        {activeTab === "genders-plurals" && (
          <motion.div
            key="genders-plurals"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            {/* Genders Section */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="text-xl">👫</span>
                <h3 className="font-black text-slate-800 text-sm md:text-base font-sans uppercase tracking-wider">
                  1. Gender Matchers (Masculine & Feminine)
                </h3>
              </div>
              <p className="text-xs text-gray-500 font-sans leading-normal">
                Tap on any gender card to hear the words clearly spoken with their correct pronunciations!
              </p>
              
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {GENDER_PAIRS.map((pair) => {
                  const isSelected = selectedGender?.masculine === pair.masculine;
                  return (
                    <button
                      key={pair.masculine}
                      onClick={() => {
                        setSelectedGender(pair);
                        speakGenderPair(pair);
                      }}
                      className={`flex flex-col items-center justify-center p-3.5 rounded-2xl border-2 border-b-4 cursor-pointer transition-all ${
                        isSelected 
                          ? "bg-emerald-50 border-emerald-400 text-emerald-950 scale-102" 
                          : "bg-white border-slate-200 hover:bg-slate-50 text-slate-700"
                      }`}
                      id={`btn-gender-pair-${pair.masculine}`}
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-xl">{pair.mEmoji}</span>
                        <span className="text-slate-300 font-black">➔</span>
                        <span className="text-xl">{pair.fEmoji}</span>
                      </div>
                      <div className="text-xs font-black font-sans uppercase">
                        {pair.masculine} ➔ {pair.feminine}
                      </div>
                      <span className="text-[10px] text-gray-400 font-bold font-mono mt-1 flex items-center gap-1">
                        <Volume2 className="w-3 h-3" />
                        Hear Pronunciation
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Selected Gender Info */}
              <AnimatePresence mode="wait">
                {selectedGender && (
                  <motion.div
                    key={selectedGender.masculine}
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="bg-emerald-50/60 border-2 border-emerald-100 rounded-3xl p-4 space-y-3"
                  >
                    <div className="flex justify-between items-center border-b border-emerald-100 pb-2">
                      <div className="text-xs font-black text-emerald-900 font-sans">
                        👫 INTERACTIVE STUDY SENTENCE:
                      </div>
                      <button
                        onClick={() => speakWord(selectedGender.example)}
                        className="flex items-center gap-1 bg-emerald-500 hover:bg-emerald-600 text-white px-2.5 py-1 rounded-lg text-[10px] font-black cursor-pointer shadow-xxs border-b-2 border-emerald-700"
                        id="btn-speak-gender-example"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>Hear Whole Sentence</span>
                      </button>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5 bg-white p-3 rounded-xl border border-emerald-50">
                      {selectedGender.example.split(" ").map((word, wIdx) => {
                        const cleanWord = word.replace(/[.,/#!$%^&*;:{}=\-_`~()]/g, "");
                        const isMasculine = cleanWord.toLowerCase() === selectedGender.masculine.toLowerCase();
                        const isFeminine = cleanWord.toLowerCase() === selectedGender.feminine.toLowerCase();
                        
                        let highlightStyle = "bg-sky-50/40 border-transparent text-slate-700 hover:bg-sky-100/50";
                        if (isMasculine) {
                          highlightStyle = "bg-blue-100 border-blue-300 text-blue-900 font-black scale-105";
                        } else if (isFeminine) {
                          highlightStyle = "bg-rose-100 border-rose-300 text-rose-900 font-black scale-105";
                        }

                        return (
                          <button
                            key={wIdx}
                            onClick={() => speakWord(cleanWord)}
                            className={`px-2 py-0.5 rounded-lg text-xs font-bold font-sans cursor-pointer transition-all border border-dashed hover:border-slate-300 ${highlightStyle}`}
                          >
                            {word}
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Singular & Plural Section */}
            <div className="space-y-3 pt-3 border-t border-slate-100">
              <div className="flex items-center gap-2">
                <span className="text-xl">🚌</span>
                <h3 className="font-black text-slate-800 text-sm md:text-base font-sans uppercase tracking-wider">
                  2. Singular & Plural (One & Many)
                </h3>
              </div>
              <p className="text-xs text-gray-500 font-sans leading-normal">
                Tap on any singular/plural card to hear the pronunciation, spelling difference, and learn the rule!
              </p>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {PLURAL_PAIRS.map((pair) => {
                  const isSelected = selectedPlural?.singular === pair.singular;
                  return (
                    <button
                      key={pair.singular}
                      onClick={() => {
                        setSelectedPlural(pair);
                        speakPluralPair(pair);
                      }}
                      className={`flex flex-col items-center justify-center p-3.5 rounded-2xl border-2 border-b-4 cursor-pointer transition-all ${
                        isSelected 
                          ? "bg-amber-50 border-amber-400 text-amber-950 scale-102" 
                          : "bg-white border-slate-200 hover:bg-slate-50 text-slate-700"
                      }`}
                      id={`btn-plural-pair-${pair.singular}`}
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-xl">{pair.sEmoji}</span>
                        <span className="text-slate-300 font-black">➔</span>
                        <span className="text-xl">{pair.pEmoji}</span>
                      </div>
                      <div className="text-xs font-black font-sans uppercase">
                        {pair.singular} ➔ {pair.plural}
                      </div>
                      <span className="text-[9px] bg-amber-100/50 text-amber-800 font-extrabold px-1.5 py-0.5 rounded-full mt-1.5 font-mono">
                        {pair.rule.replace("Just add ", "+").replace("Add ", "+")}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Selected Plural Info */}
              <AnimatePresence mode="wait">
                {selectedPlural && (
                  <motion.div
                    key={selectedPlural.singular}
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="bg-amber-50/60 border-2 border-amber-100 rounded-3xl p-4 space-y-3"
                  >
                    <div className="flex justify-between items-center border-b border-amber-100 pb-2">
                      <div className="text-xs font-black text-amber-900 font-sans">
                        💡 SPELLING RULE: {selectedPlural.rule}
                      </div>
                      <button
                        onClick={() => speakWord(`${selectedPlural.singular} turns into ${selectedPlural.plural}`)}
                        className="flex items-center gap-1 bg-amber-500 hover:bg-amber-600 text-white px-2.5 py-1 rounded-lg text-[10px] font-black cursor-pointer shadow-xxs border-b-2 border-amber-700"
                        id="btn-speak-plural-rule"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>Hear Spelling Sound</span>
                      </button>
                    </div>

                    <div className="p-3 bg-white rounded-xl border border-amber-50 flex items-center gap-3">
                      <div className="text-2xl bg-amber-50 p-2 rounded-xl">
                        💡
                      </div>
                      <div className="space-y-0.5">
                        <p className="text-xs font-bold text-slate-700 font-sans">
                          How it works:
                        </p>
                        <p className="text-xs text-slate-600 leading-normal font-sans">
                          To make the word <strong>{selectedPlural.singular}</strong> represent many things, we spell it as <strong>{selectedPlural.plural}</strong>!
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Practice sub-quiz inside Genders & Plurals */}
            <div className="bg-sky-50 border-2 border-sky-100 rounded-3xl p-5 space-y-4 pt-4 mt-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-sky-600 animate-pulse" />
                  <h3 className="font-black text-slate-800 text-base font-sans">
                    Gender & Plural Practice Game! 🎈
                  </h3>
                </div>
                <span className="text-xs text-gray-500 font-mono font-bold">
                  Card {activeGpChallengeIdx + 1} of {GP_CHALLENGES.length}
                </span>
              </div>

              {!gpQuizCompleted ? (
                <div className="space-y-4">
                  {/* The Sentence Frame Card */}
                  <div className="bg-white p-5 rounded-2xl border border-sky-100 flex items-center justify-between gap-4">
                    <div className="space-y-1.5 flex-1">
                      <span className="text-[9px] bg-sky-100 text-sky-800 font-black px-2 py-0.5 rounded-full uppercase tracking-widest font-mono">
                        Topic: {GP_CHALLENGES[activeGpChallengeIdx].type === "gender" ? "Gender Matching" : "Singular & Plural"}
                      </span>
                      <p className="text-sm md:text-base font-black text-sky-950 font-sans leading-snug">
                        {GP_CHALLENGES[activeGpChallengeIdx].question}
                      </p>
                    </div>
                    <div className="text-4xl bg-sky-50 p-3 rounded-2xl shrink-0">
                      {GP_CHALLENGES[activeGpChallengeIdx].emoji}
                    </div>
                  </div>

                  {/* Option Buttons */}
                  <div className="grid grid-cols-3 gap-2.5">
                    {GP_CHALLENGES[activeGpChallengeIdx].options.map((opt) => {
                      const isSelected = selectedGpAns === opt;
                      const isCorrect = opt === GP_CHALLENGES[activeGpChallengeIdx].correct;

                      let btnStyle = "bg-white border-slate-200 hover:bg-slate-50 text-slate-800";
                      if (isGpCorrect !== null) {
                        if (isCorrect) {
                          btnStyle = "bg-emerald-100 border-emerald-400 text-emerald-950 font-black";
                        } else if (isSelected) {
                          btnStyle = "bg-rose-100 border-rose-400 text-rose-950";
                        } else {
                          btnStyle = "bg-slate-50 border-slate-200 text-slate-300 opacity-60";
                        }
                      }

                      return (
                        <button
                          key={opt}
                          disabled={isGpCorrect !== null}
                          onClick={() => handleGpSubmit(opt)}
                          className={`py-3 px-2 rounded-2xl border-2 border-b-4 text-center text-xs font-black tracking-wide transition-all cursor-pointer ${btnStyle}`}
                          id={`btn-gp-opt-${opt}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>

                  {/* Feedback Explanation */}
                  <AnimatePresence>
                    {showGpExplanation && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        className="bg-emerald-50 border-2 border-emerald-200 p-4 rounded-2xl space-y-3"
                      >
                        <div className="flex items-start gap-2.5 text-xs text-emerald-900 font-bold">
                          {isGpCorrect ? (
                            <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
                          ) : (
                            <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                          )}
                          <p className="font-sans leading-relaxed">
                            {GP_CHALLENGES[activeGpChallengeIdx].explanation}
                          </p>
                        </div>
                        <button
                          onClick={handleNextGpChallenge}
                          className="flex items-center justify-center gap-2 w-full bg-emerald-500 hover:bg-emerald-600 text-white font-black py-3 rounded-xl border-b-4 border-emerald-700 transition-all font-sans text-xs cursor-pointer"
                          id="btn-next-gp"
                        >
                          <span>
                            {activeGpChallengeIdx < GP_CHALLENGES.length - 1 
                              ? "Next Practice Challenge" 
                              : "Complete Practice Round"}
                          </span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <div className="text-center py-6 space-y-4 bg-white rounded-2xl border border-sky-100">
                  <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center text-3xl mx-auto border-2 border-emerald-300">
                    🏆👫
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-base font-black text-slate-800 font-sans">
                      Gender & Plural Master!
                    </h4>
                    <p className="text-xs text-slate-600 max-w-sm mx-auto font-sans leading-relaxed">
                      Amazing job! You practiced all sight words for Boy/Girl words and Singular/Plural noun forms with pristine scores!
                    </p>
                  </div>
                  <button
                    onClick={handleRestartGp}
                    className="flex items-center gap-1.5 mx-auto bg-sky-500 hover:bg-sky-600 text-white font-black px-5 py-2.5 rounded-2xl border-b-4 border-sky-700 text-xs cursor-pointer animate-pulse"
                    id="btn-restart-gp"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Play Practice Again</span>
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* TAB 4: POSITION WORDS (PREPOSITIONS) LAB */}
        {activeTab === "position-words" && (
          <motion.div
            key="position-words"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            {/* Interactive Prepositions Sandbox Explorer */}
            <div className="bg-amber-50/40 border-2 border-amber-100 rounded-3xl p-5 space-y-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div className="space-y-1">
                  <h3 className="font-extrabold text-base text-amber-950 font-sans flex items-center gap-2">
                    <span>📦🐶</span> Position Words Playground
                  </h3>
                  <p className="text-xs text-amber-800 leading-relaxed font-semibold">
                    Click the action word boxes to change Gigi's position relative to her box!
                  </p>
                </div>
                <div className="bg-amber-100/80 px-3 py-1 rounded-full border border-amber-200 text-[10px] font-bold text-amber-900 font-mono">
                  Interactive Simulator
                </div>
              </div>

              {/* Sandbox Stage */}
              <div className="relative w-full h-[240px] bg-sky-100/30 border-2 border-sky-200/50 rounded-3xl overflow-hidden flex items-end justify-center pb-8 shadow-inner">
                {/* Sky and clouds decorations */}
                <div className="absolute top-4 left-6 text-2xl opacity-20">☁️</div>
                <div className="absolute top-10 right-10 text-xl opacity-20">☁️</div>
                <div className="absolute top-3 left-1/3 text-lg opacity-10">☁️</div>

                {/* Ground floor */}
                <div className="absolute bottom-0 left-0 right-0 h-8 bg-slate-100 border-t-2 border-slate-200 z-0" />

                <div className="relative w-64 h-full flex items-end justify-center">
                  {/* Gigi the Puppy */}
                  <motion.div
                    key={selectedPrep}
                    initial={{ scale: 0.5, opacity: 0, y: 40 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    transition={{ type: "spring", stiffness: 140, damping: 14 }}
                    className={`absolute text-6xl select-none transition-all duration-500 cursor-pointer ${
                      PREPOSITION_ITEMS.find(p => p.id === selectedPrep)?.gigiStyle || ""
                    }`}
                    style={{ transformOrigin: "bottom center" }}
                    onClick={() => speakWord(PREPOSITION_ITEMS.find(p => p.id === selectedPrep)?.sentence || "")}
                  >
                    🐶
                  </motion.div>

                  {/* The Cardboard Box */}
                  <div className="relative w-36 h-24 bg-amber-600 border-2 border-amber-700 rounded-2xl flex items-center justify-center shadow-md z-10">
                    <span className="text-[10px] font-black text-amber-950/40 uppercase tracking-widest font-sans">Gigi's Box</span>
                    
                    {/* Front flap overlay when puppy is inside */}
                    {selectedPrep === "in" && (
                      <div className="absolute inset-x-0 bottom-0 h-12 bg-amber-700/90 rounded-b-2xl border-t border-amber-600 flex items-center justify-center z-20">
                        <span className="text-[10px] font-black text-amber-100/50 uppercase tracking-widest">INSIDE 📦</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Controller Grid */}
              <div className="space-y-4">
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
                  {PREPOSITION_ITEMS.map((item) => {
                    const isActive = selectedPrep === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => {
                          setSelectedPrep(item.id);
                          speakWord(item.sentence);
                        }}
                        className={`py-3 px-1 rounded-2xl border-2 border-b-4 font-black text-sm tracking-wider uppercase transition-all cursor-pointer ${
                          isActive
                            ? "bg-amber-500 border-amber-600 text-white shadow-sm scale-102"
                            : "bg-white border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50"
                        }`}
                        id={`btn-prep-trigger-${item.id}`}
                      >
                        {item.word}
                      </button>
                    );
                  })}
                </div>

                {/* Info and Sentence panel */}
                <div className="bg-white rounded-2xl p-4 border border-amber-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 shadow-xs">
                  <div className="space-y-1.5 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-amber-800 uppercase tracking-wide bg-amber-50 px-2 py-0.5 rounded-md">
                        Sentence:
                      </span>
                      <p className="text-sm font-extrabold text-slate-800 font-sans">
                        {PREPOSITION_ITEMS.find(p => p.id === selectedPrep)?.sentence}
                      </p>
                    </div>
                    <p className="text-xs text-slate-500 font-medium">
                      {PREPOSITION_ITEMS.find(p => p.id === selectedPrep)?.description}
                    </p>
                  </div>
                  <button
                    onClick={() => speakWord(PREPOSITION_ITEMS.find(p => p.id === selectedPrep)?.sentence || "")}
                    className="flex items-center gap-1.5 bg-amber-500 hover:bg-amber-600 text-white text-xs font-black px-4 py-2.5 rounded-xl border-b-4 border-amber-700 cursor-pointer self-stretch sm:self-auto justify-center transition-all shrink-0"
                    id="btn-prep-voice-read"
                  >
                    <Volume2 className="w-4 h-4" />
                    <span>Hear Sentence</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Position Words Sentence Quiz */}
            <div className="bg-sky-50 border-2 border-sky-100 rounded-3xl p-5 space-y-5">
              <div className="flex justify-between items-center pb-2 border-b border-sky-100">
                <div className="space-y-1">
                  <h3 className="font-extrabold text-base text-sky-950 font-sans flex items-center gap-1.5">
                    <span>🦋🌸</span> Position Words Quiz
                  </h3>
                  <p className="text-xs text-sky-700/80 font-semibold font-sans">
                    Look at the scenario and complete the sentence using the correct position word!
                  </p>
                </div>
                <div className="bg-white/80 border border-sky-200 px-3 py-1 rounded-full text-xs font-black text-sky-950 font-sans">
                  ⭐ {prepScore} / {PREPOSITION_CHALLENGES.length * 10}
                </div>
              </div>

              {!prepQuizCompleted ? (
                <div className="space-y-5" id="prep-quiz-box">
                  {/* Progress Indicator */}
                  <div className="flex justify-between items-center text-[10px] font-black text-sky-700 uppercase tracking-widest font-mono">
                    <span>Challenge {activePrepChallengeIdx + 1} of {PREPOSITION_CHALLENGES.length}</span>
                    <span>+{prepScore} Points</span>
                  </div>

                  {/* Question Prompt Card */}
                  <div className="bg-white rounded-2xl p-5 border border-sky-200/50 flex flex-col items-center gap-4 shadow-xs text-center relative overflow-hidden">
                    <div className="w-16 h-16 bg-sky-50 rounded-full flex items-center justify-center text-4xl shadow-xxs border border-sky-100">
                      {PREPOSITION_CHALLENGES[activePrepChallengeIdx].emoji}
                    </div>
                    <div className="space-y-1.5">
                      <p className="text-sm font-extrabold text-slate-800 leading-relaxed font-sans max-w-md">
                        {PREPOSITION_CHALLENGES[activePrepChallengeIdx].sentence.split("_______").map((part, index) => (
                          <React.Fragment key={index}>
                            {part}
                            {index === 0 && (
                              <span className="inline-block px-3 py-1 bg-amber-50 border-2 border-dashed border-amber-300 text-amber-700 font-extrabold rounded-lg mx-1.5">
                                {selectedPrepAns || "???"}
                              </span>
                            )}
                          </React.Fragment>
                        ))}
                      </p>
                    </div>
                  </div>

                  {/* Options Buttons */}
                  <div className="grid grid-cols-3 gap-3">
                    {PREPOSITION_CHALLENGES[activePrepChallengeIdx].options.map((opt) => {
                      const isSelected = selectedPrepAns === opt;
                      let btnStyle = "bg-white border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50";
                      
                      if (selectedPrepAns !== null) {
                        if (opt === PREPOSITION_CHALLENGES[activePrepChallengeIdx].correct) {
                          btnStyle = "bg-emerald-500 border-emerald-600 text-white shadow-sm";
                        } else if (isSelected) {
                          btnStyle = "bg-rose-500 border-rose-600 text-white shadow-sm";
                        } else {
                          btnStyle = "bg-slate-50 border-slate-200 text-slate-400 opacity-60";
                        }
                      }

                      return (
                        <button
                          key={opt}
                          disabled={isPrepCorrect !== null}
                          onClick={() => handlePrepSubmit(opt)}
                          className={`py-3 px-2 rounded-2xl border-2 border-b-4 text-center text-xs font-black tracking-wide uppercase transition-all cursor-pointer ${btnStyle}`}
                          id={`btn-prep-opt-${opt}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>

                  {/* Feedback Explanation */}
                  <AnimatePresence>
                    {showPrepExplanation && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        className="bg-sky-50 border-2 border-sky-200 p-4 rounded-2xl space-y-3"
                      >
                        <div className="flex items-start gap-2.5 text-xs text-sky-900 font-bold">
                          {isPrepCorrect ? (
                            <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
                          ) : (
                            <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                          )}
                          <p className="font-sans leading-relaxed">
                            {PREPOSITION_CHALLENGES[activePrepChallengeIdx].explanation}
                          </p>
                        </div>
                        <button
                          onClick={handleNextPrepChallenge}
                          className="flex items-center justify-center gap-2 w-full bg-sky-500 hover:bg-sky-600 text-white font-black py-3 rounded-xl border-b-4 border-sky-700 transition-all font-sans text-xs cursor-pointer"
                          id="btn-next-prep"
                        >
                          <span>
                            {activePrepChallengeIdx < PREPOSITION_CHALLENGES.length - 1 
                              ? "Next Challenge" 
                              : "Complete Quiz!"}
                          </span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <div className="text-center py-6 space-y-4 bg-white rounded-2xl border border-sky-100">
                  <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center text-3xl mx-auto border-2 border-amber-300">
                    🏆📦
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-base font-black text-slate-800 font-sans">
                      Preposition Wizard!
                    </h4>
                    <p className="text-xs text-slate-600 max-w-sm mx-auto font-sans leading-relaxed">
                      Absolutely stellar work! You solved all the Position Word challenges correctly! You know exactly where things are! 🌟
                    </p>
                  </div>
                  <button
                    onClick={handleRestartPrep}
                    className="flex items-center gap-1.5 mx-auto bg-amber-500 hover:bg-amber-600 text-white font-black px-5 py-2.5 rounded-2xl border-b-4 border-amber-700 text-xs cursor-pointer animate-pulse"
                    id="btn-restart-prep"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Play Quiz Again</span>
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* TAB 5: ARTICLES LAB (A / AN) */}
        {activeTab === "articles-lab" && (
          <motion.div
            key="articles-lab"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            {/* Interactive Sorting Sandbox */}
            <div className="bg-rose-50/40 border-2 border-rose-100 rounded-3xl p-5 space-y-5">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div className="space-y-1">
                  <h3 className="font-extrabold text-base text-rose-950 font-sans flex items-center gap-1.5">
                    <span>🍎🧺</span> Articles Sorter Game
                  </h3>
                  <p className="text-xs text-rose-800 leading-relaxed font-semibold">
                    Look at the item and sort it into the correct basket: <strong>'A'</strong> or <strong>'An'</strong>!
                  </p>
                </div>
                <div className="bg-rose-100/80 px-3 py-1 rounded-full border border-rose-200 text-[10px] font-bold text-rose-900 font-mono">
                  Word Sorter
                </div>
              </div>

              {/* Sorting Stage */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center bg-white p-5 rounded-2xl border border-rose-100">
                {/* A Basket */}
                <button
                  disabled={articleSortFeedback !== null}
                  onClick={() => handleSortArticle("a")}
                  className={`flex flex-col items-center justify-center p-6 rounded-2xl border-4 border-dashed transition-all cursor-pointer ${
                    articleSortFeedback?.isCorrect && ARTICLE_ITEMS[activeArticleItemIdx].article === "a"
                      ? "bg-emerald-50 border-emerald-400 scale-102"
                      : "bg-amber-50/50 border-amber-200/80 hover:border-amber-400 hover:bg-amber-50"
                  }`}
                  id="btn-basket-a"
                >
                  <div className="text-4xl">🧺</div>
                  <span className="font-black text-2xl text-amber-900 font-sans tracking-wide mt-2">BASKET 'A'</span>
                  <span className="text-[10px] font-bold text-amber-700/80 uppercase mt-1 tracking-widest">For Consonant Sounds</span>
                </button>

                {/* Floating Active Word Card */}
                <div className="flex flex-col items-center justify-center p-4 bg-slate-50 rounded-2xl border border-slate-100 relative min-h-[140px]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeArticleItemIdx}
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.8, opacity: 0 }}
                      className="flex flex-col items-center text-center space-y-2"
                    >
                      <span className="text-6xl select-none filter drop-shadow-sm">
                        {ARTICLE_ITEMS[activeArticleItemIdx].emoji}
                      </span>
                      <span className="font-black text-xl text-slate-800 tracking-wider capitalize font-sans">
                        {ARTICLE_ITEMS[activeArticleItemIdx].name}
                      </span>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* An Basket */}
                <button
                  disabled={articleSortFeedback !== null}
                  onClick={() => handleSortArticle("an")}
                  className={`flex flex-col items-center justify-center p-6 rounded-2xl border-4 border-dashed transition-all cursor-pointer ${
                    articleSortFeedback?.isCorrect && ARTICLE_ITEMS[activeArticleItemIdx].article === "an"
                      ? "bg-emerald-50 border-emerald-400 scale-102"
                      : "bg-rose-50/50 border-rose-200/80 hover:border-rose-400 hover:bg-rose-50"
                  }`}
                  id="btn-basket-an"
                >
                  <div className="text-4xl">🧺</div>
                  <span className="font-black text-2xl text-rose-900 font-sans tracking-wide mt-2">BASKET 'AN'</span>
                  <span className="text-[10px] font-bold text-rose-700/80 uppercase mt-1 tracking-widest">For Vowel Sounds (a, e, i, o, u)</span>
                </button>
              </div>

              {/* Interaction Feedback block */}
              {articleSortFeedback && (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`p-4 rounded-2xl border flex flex-col sm:flex-row items-center justify-between gap-3 ${
                    articleSortFeedback.isCorrect
                      ? "bg-emerald-50 border-emerald-100 text-emerald-950"
                      : "bg-rose-50 border-rose-100 text-rose-950"
                  }`}
                >
                  <div className="flex items-center gap-2.5 text-xs font-bold font-sans">
                    {articleSortFeedback.isCorrect ? (
                      <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
                    ) : (
                      <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                    )}
                    <p className="leading-relaxed">{articleSortFeedback.text}</p>
                  </div>
                  <button
                    onClick={handleNextSortItem}
                    className="flex items-center gap-1 bg-slate-800 hover:bg-slate-900 text-white text-xs font-black px-4 py-2 rounded-xl transition-all cursor-pointer shadow-xxs shrink-0"
                    id="btn-next-sort-item"
                  >
                    <span>Next Word</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </motion.div>
              )}
            </div>

            {/* Articles Sentence Quiz */}
            <div className="bg-rose-50 border-2 border-rose-100 rounded-3xl p-5 space-y-5">
              <div className="flex justify-between items-center pb-2 border-b border-rose-100">
                <div className="space-y-1">
                  <h3 className="font-extrabold text-base text-rose-950 font-sans flex items-center gap-1.5">
                    <span>📝⭐</span> Articles Quiz
                  </h3>
                  <p className="text-xs text-rose-700/80 font-semibold font-sans">
                    Read the sentences and choose the right article (a or an)!
                  </p>
                </div>
                <div className="bg-white/80 border border-rose-200 px-3 py-1 rounded-full text-xs font-black text-rose-950 font-sans">
                  ⭐ {articlesScore} / {ARTICLE_CHALLENGES.length * 10}
                </div>
              </div>

              {!artQuizCompleted ? (
                <div className="space-y-5" id="articles-quiz-box">
                  {/* Progress Indicator */}
                  <div className="flex justify-between items-center text-[10px] font-black text-rose-700 uppercase tracking-widest font-mono">
                    <span>Challenge {activeArtChallengeIdx + 1} of {ARTICLE_CHALLENGES.length}</span>
                    <span>+{articlesScore} Points</span>
                  </div>

                  {/* Question Prompt Card */}
                  <div className="bg-white rounded-2xl p-5 border border-rose-200/50 flex flex-col items-center gap-4 shadow-xs text-center relative overflow-hidden">
                    <div className="w-16 h-16 bg-rose-50 rounded-full flex items-center justify-center text-4xl shadow-xxs border border-rose-100">
                      {ARTICLE_CHALLENGES[activeArtChallengeIdx].emoji}
                    </div>
                    <div className="space-y-1.5">
                      <p className="text-sm font-extrabold text-slate-800 leading-relaxed font-sans max-w-md">
                        {ARTICLE_CHALLENGES[activeArtChallengeIdx].sentence.split("_______").map((part, index) => (
                          <React.Fragment key={index}>
                            {part}
                            {index === 0 && (
                              <span className="inline-block px-3 py-1 bg-amber-50 border-2 border-dashed border-amber-300 text-amber-700 font-extrabold rounded-lg mx-1.5 uppercase">
                                {selectedArtAns || "???"}
                              </span>
                            )}
                          </React.Fragment>
                        ))}
                      </p>
                    </div>
                  </div>

                  {/* Options Buttons */}
                  <div className="grid grid-cols-2 gap-4">
                    {ARTICLE_CHALLENGES[activeArtChallengeIdx].options.map((opt) => {
                      const isSelected = selectedArtAns === opt;
                      let btnStyle = "bg-white border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50";
                      
                      if (selectedArtAns !== null) {
                        if (opt === ARTICLE_CHALLENGES[activeArtChallengeIdx].correct) {
                          btnStyle = "bg-emerald-500 border-emerald-600 text-white shadow-sm";
                        } else if (isSelected) {
                          btnStyle = "bg-rose-500 border-rose-600 text-white shadow-sm";
                        } else {
                          btnStyle = "bg-slate-50 border-slate-200 text-slate-400 opacity-60";
                        }
                      }

                      return (
                        <button
                          key={opt}
                          disabled={isArtCorrect !== null}
                          onClick={() => handleArtSubmit(opt)}
                          className={`py-3.5 px-4 rounded-2xl border-2 border-b-4 text-center text-sm font-black tracking-widest uppercase transition-all cursor-pointer ${btnStyle}`}
                          id={`btn-art-opt-${opt}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>

                  {/* Feedback Explanation */}
                  <AnimatePresence>
                    {showArtExplanation && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        className="bg-rose-50 border-2 border-rose-200 p-4 rounded-2xl space-y-3"
                      >
                        <div className="flex items-start gap-2.5 text-xs text-rose-900 font-bold">
                          {isArtCorrect ? (
                            <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
                          ) : (
                            <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                          )}
                          <p className="font-sans leading-relaxed">
                            {ARTICLE_CHALLENGES[activeArtChallengeIdx].explanation}
                          </p>
                        </div>
                        <button
                          onClick={handleNextArtChallenge}
                          className="flex items-center justify-center gap-2 w-full bg-rose-500 hover:bg-rose-600 text-white font-black py-3 rounded-xl border-b-4 border-rose-700 transition-all font-sans text-xs cursor-pointer"
                          id="btn-next-art"
                        >
                          <span>
                            {activeArtChallengeIdx < ARTICLE_CHALLENGES.length - 1 
                              ? "Next Challenge" 
                              : "Complete Quiz!"}
                          </span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <div className="text-center py-6 space-y-4 bg-white rounded-2xl border border-rose-100">
                  <div className="w-16 h-16 bg-rose-100 rounded-full flex items-center justify-center text-3xl mx-auto border-2 border-rose-300">
                    🏆🍎
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-base font-black text-slate-800 font-sans">
                      Articles Master!
                    </h4>
                    <p className="text-xs text-slate-600 max-w-sm mx-auto font-sans leading-relaxed">
                      Amazing job! You sorted the words and completed the quiz flawlessly. You know exactly when to use 'A' and 'An'! 🌟
                    </p>
                  </div>
                  <button
                    onClick={handleRestartArticles}
                    className="flex items-center gap-1.5 mx-auto bg-rose-500 hover:bg-rose-600 text-white font-black px-5 py-2.5 rounded-2xl border-b-4 border-rose-700 text-xs cursor-pointer animate-pulse"
                    id="btn-restart-articles"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Play Quiz Again</span>
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
