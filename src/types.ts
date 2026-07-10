export interface ChatMessage {
  id: string;
  role: "user" | "model";
  text: string;
  timestamp: Date;
}

export interface WorksheetQuestion {
  number: number;
  text: string;
  hint: string;
}

export interface WorksheetAnswer {
  number: number;
  answer: string;
  explanation: string;
}

export interface WorksheetData {
  title: string;
  instructions: string;
  questions: WorksheetQuestion[];
  answerKey: WorksheetAnswer[];
}

export type MathTopic =
  | "numbers"
  | "addition"
  | "money"
  | "shapes"
  | "time";

export interface GameScore {
  numbers: number;
  addition: number;
  money: number;
  shapes: number;
  time: number;
}

export interface StreakData {
  streakCount: number;
  lastSolvedDate: string | null;
  solvedToday: boolean;
  badgeEarned: boolean;
}

