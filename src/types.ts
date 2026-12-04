export type Lang = "en" | "te" | "hi";
export type Phase = "predict" | "test" | "prove" | "quiz" | "done";

export const LAB_IDS = [
  "fibres",
  "rusting",
  "displacement",
  "fuels",
  "combustion",
  "electrolyte",
] as const;

export type LabId = (typeof LAB_IDS)[number];

export interface LessonState {
  labId: LabId;
  phase: Phase;
  prediction: string | null;
  quizIndex: number;
  answers: Array<number | null>;
}

export interface LabScore {
  completed: boolean;
  score: number;
  maxScore: number;
}

export type ProgressMap = Partial<Record<LabId, LabScore>>;

export interface Stat {
  id: string;
  label: string;
  value: string;
}

export interface Meter {
  id: string;
  label: string;
  ratio: number;
  tone: "fuel" | "oxygen" | "heat" | "rust" | "ions" | "ke" | "pe" | "th";
}

export interface LiveView {
  status: string;
  stats: Stat[];
  meters: Meter[];
  explain: string;
  proofReady: boolean;
  formulaLive: string;
}

export interface Text {
  en: string;
  te: string;
  hi: string;
}
