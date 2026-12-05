import type { LabId, Lang, SubjectId, Text } from "./types";
import { LAB_IDS, SUBJECT_IDS } from "./types";

export function L(en: string, te: string, hi: string): Text {
  return { en, te, hi };
}

export function t(s: Text, lang: Lang): string {
  return s[lang];
}

export function fill(s: string, vars: Record<string, string | number>): string {
  return s.replace(/\{(\w+)\}/g, (_, key: string) =>
    Object.prototype.hasOwnProperty.call(vars, key) ? String(vars[key]) : `{${key}}`,
  );
}

export function esc(s: string): string {
  return s.replace(/[&<>"']/g, (ch) => {
    switch (ch) {
      case "&":
        return "&amp;";
      case "<":
        return "&lt;";
      case ">":
        return "&gt;";
      case '"':
        return "&quot;";
      default:
        return "&#39;";
    }
  });
}

export function isLabId(value: string | null): value is LabId {
  return !!value && (LAB_IDS as readonly string[]).includes(value);
}

export function isLang(value: string | null): value is Lang {
  return value === "en" || value === "te" || value === "hi";
}

export function isSubject(value: string | null): value is SubjectId {
  return !!value && (SUBJECT_IDS as readonly string[]).includes(value);
}

const LANG_KEY = "ainestham-labs-lang";
const PROGRESS_KEY = "ainestham-labs-progress";
const LEGACY_LANG_KEY = "chemistry-lab-lang";
const LEGACY_PROGRESS_KEY = "chemistry-lab-progress";
const LEGACY_LANG_KEY_2 = "life-sim-labs-lang";
const LEGACY_PROGRESS_KEY_2 = "life-sim-labs-progress";

function memoryStore(): Storage {
  const map = new Map<string, string>();
  return {
    get length() {
      return map.size;
    },
    clear() {
      map.clear();
    },
    getItem(key) {
      return map.get(key) ?? null;
    },
    key(index) {
      return [...map.keys()][index] ?? null;
    },
    removeItem(key) {
      map.delete(key);
    },
    setItem(key, value) {
      map.set(key, value);
    },
  };
}

function store(): Storage {
  try {
    const probe = "__chemistry_lab_probe__";
    window.localStorage.setItem(probe, "1");
    window.localStorage.removeItem(probe);
    return window.localStorage;
  } catch {
    return memoryStore();
  }
}

const storage = store();

export function loadLang(search: string): Lang {
  const fromUrl = new URLSearchParams(search).get("lang");
  if (isLang(fromUrl)) return fromUrl;
  const saved = storage.getItem(LANG_KEY) ?? storage.getItem(LEGACY_LANG_KEY) ?? storage.getItem(LEGACY_LANG_KEY_2);
  if (isLang(saved)) {
    storage.setItem(LANG_KEY, saved);
    return saved;
  }
  return "en";
}

export function saveLang(lang: Lang): void {
  storage.setItem(LANG_KEY, lang);
}

export function loadProgress(): Partial<Record<LabId, { completed: boolean; score: number; maxScore: number }>> {
  try {
    const raw = storage.getItem(PROGRESS_KEY) ?? storage.getItem(LEGACY_PROGRESS_KEY) ?? storage.getItem(LEGACY_PROGRESS_KEY_2);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== "object") return {};
    const progress = parsed as Partial<Record<LabId, { completed: boolean; score: number; maxScore: number }>>;
    storage.setItem(PROGRESS_KEY, JSON.stringify(progress));
    return progress;
  } catch {
    return {};
  }
}

export function saveProgress(
  progress: Partial<Record<LabId, { completed: boolean; score: number; maxScore: number }>>,
): void {
  storage.setItem(PROGRESS_KEY, JSON.stringify(progress));
}

export function report(event: string, payload: Record<string, unknown> = {}): void {
  const parentOrigin = new URLSearchParams(window.location.search).get("parentOrigin");
  const message = { source: "ainestham-labs", event, ...payload };
  try {
    window.parent?.postMessage(message, parentOrigin || "*");
  } catch {
    /* ignore blocked parent */
  }
}

export function minutesSince(start: number, now: number): number {
  return Math.round(Math.max(0, (now - start) / 60000) * 100) / 100;
}

export function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
