export type Lang = "en" | "te" | "hi";
export type Phase = "predict" | "test" | "prove" | "quiz" | "done";

export const SUBJECT_IDS = ["chemistry", "maths", "physics"] as const;
export type SubjectId = (typeof SUBJECT_IDS)[number];

export const CHEMISTRY_LABS = ["fibres", "rusting", "displacement", "fuels", "combustion", "electrolyte"] as const;
export const MATHS_LABS = ["percent", "interest", "proportion", "mensuration", "graph", "exponents"] as const;
export const PHYSICS_LABS = ["pressure", "friction", "sound", "light", "charge", "speed"] as const;

export const LAB_IDS = [...CHEMISTRY_LABS, ...MATHS_LABS, ...PHYSICS_LABS] as const;

export type LabId = (typeof LAB_IDS)[number];
export type ExtraLabId = (typeof MATHS_LABS)[number] | (typeof PHYSICS_LABS)[number];

const SUBJECT_OF: Record<LabId, SubjectId> = {
  fibres: "chemistry",
  rusting: "chemistry",
  displacement: "chemistry",
  fuels: "chemistry",
  combustion: "chemistry",
  electrolyte: "chemistry",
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
  speed: "physics",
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
