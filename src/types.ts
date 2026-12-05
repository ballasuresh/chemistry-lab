export type Lang = "en" | "te" | "hi";
export type Phase =
  | "discover"
  | "predict"
  | "prepare"
  | "test"
  | "observe"
  | "prove"
  | "quiz"
  | "done";

export interface TrialRow {
  settings: string;
  result: string;
}

export const SUBJECT_IDS = ["chemistry", "biology", "maths", "physics"] as const;
export type SubjectId = (typeof SUBJECT_IDS)[number];

export const CHEMISTRY_LABS = ["fibres", "rusting", "displacement", "fuels", "combustion", "electrolyte"] as const;
export const BIOLOGY_LABS = ["cell", "microbes", "crops", "reproduce", "conserve", "pollution"] as const;
export const MATHS_LABS = ["percent", "interest", "proportion", "mensuration", "graph", "exponents"] as const;
export const PHYSICS_LABS = ["pressure", "friction", "sound", "light", "charge", "stars"] as const;

export const LAB_IDS = [...CHEMISTRY_LABS, ...BIOLOGY_LABS, ...MATHS_LABS, ...PHYSICS_LABS] as const;

export type LabId = (typeof LAB_IDS)[number];
export type BiologyLabId = (typeof BIOLOGY_LABS)[number];
export type MathPhysicsLabId = (typeof MATHS_LABS)[number] | (typeof PHYSICS_LABS)[number];
export type ExtraLabId = BiologyLabId | MathPhysicsLabId;

const SUBJECT_OF: Record<LabId, SubjectId> = {
  fibres: "chemistry",
  rusting: "chemistry",
  displacement: "chemistry",
  fuels: "chemistry",
  combustion: "chemistry",
  electrolyte: "chemistry",
  cell: "biology",
  microbes: "biology",
  crops: "biology",
  reproduce: "biology",
  conserve: "biology",
  pollution: "biology",
  percent: "maths",
  interest: "maths",
  proportion: "maths",
  mensuration: "maths",
  graph: "maths",
  exponents: "maths",
  pressure: "physics",
  friction: "physics",
  sound: "physics",
  light: "physics",
  charge: "physics",
  stars: "physics",
};

export function subjectOf(id: LabId): SubjectId {
  return SUBJECT_OF[id];
}

export function labsFor(subject: SubjectId): LabId[] {
  return LAB_IDS.filter((id) => SUBJECT_OF[id] === subject);
}

export function isExtraLab(id: LabId): id is ExtraLabId {
  return subjectOf(id) !== "chemistry";
}

export function isBiologyLab(id: LabId): id is BiologyLabId {
  return subjectOf(id) === "biology";
}

export interface LessonState {
  labId: LabId;
  phase: Phase;
  prediction: string | null;
  quizIndex: number;
  answers: Array<number | null>;
  trials: TrialRow[];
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

export interface QuestionCopy {
  prompt: Text;
  options: Text[];
  why: Text;
}

export interface LabCopy {
  title: Text;
  chapter: Text;
  hook: Text;
  job: Text;
  predictKicker: Text;
  predictBody: Text;
  predictNow: Text;
  predictGroup: Text;
  choices: Record<string, Text>;
  testKicker: Text;
  testBody: Text;
  need: Text;
  proveKicker: Text;
  proveBody: Text;
  formula: Text;
  doneBody: Text;
  questions: QuestionCopy[];
  controls: Record<string, Text>;
  explains: Record<string, Text>;
}
