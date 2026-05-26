export type PromptCategory =
  | "Development"
  | "Design"
  | "SEO"
  | "Writing"
  | "Marketing"
  | "Productivity"
  | "Other";

export interface PromptSection {
  heading: string;
  description: string;
  prompt: string;
}

export interface Prompt {
  id: string;
  title: string;
  description: string;
  sections: PromptSection[];
  category: PromptCategory;
  tags: string[];
  image: string; // URL or base64
  createdAt: string;
}

export const CATEGORIES: PromptCategory[] = [
  "Development",
  "Design",
  "SEO",
  "Writing",
  "Marketing",
  "Productivity",
  "Other",
];

const STORAGE_KEY = "nishul_prompts_v2";

export const EMPTY_SECTION: PromptSection = {
  heading: "",
  description: "",
  prompt: "",
};

const DEFAULT_PROMPTS: Prompt[] = [

];

// Migrate old v1 data (prompt: string → sections array)
function migratePrompt(raw: Record<string, unknown>): Prompt {
  if (Array.isArray(raw.sections)) {
    return raw as unknown as Prompt;
  }
  // v1 compat
  return {
    ...(raw as unknown as Prompt),
    sections: [
      {
        heading: "Prompt",
        description: (raw.description as string) ?? "",
        prompt: (raw.prompt as string) ?? "",
      },
    ],
  };
}

export function getPrompts(): Prompt[] {
  if (typeof window === "undefined") return DEFAULT_PROMPTS;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      // Check old key and migrate
      const oldStored = localStorage.getItem("nishul_prompts");
      if (oldStored) {
        const oldData = JSON.parse(oldStored) as Record<string, unknown>[];
        const migrated = oldData.map(migratePrompt);
        migrated.push(...DEFAULT_PROMPTS.filter(d => !migrated.find(m => m.title === d.title)));
        localStorage.setItem(STORAGE_KEY, JSON.stringify(migrated));
        return migrated;
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_PROMPTS));
      return DEFAULT_PROMPTS;
    }
    const parsed = JSON.parse(stored) as Record<string, unknown>[];
    return parsed.map(migratePrompt);
  } catch {
    return DEFAULT_PROMPTS;
  }
}

export function savePrompts(prompts: Prompt[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(prompts));
}

export function addPrompt(prompt: Omit<Prompt, "id" | "createdAt">): Prompt {
  const prompts = getPrompts();
  const newPrompt: Prompt = {
    ...prompt,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
  };
  prompts.unshift(newPrompt);
  savePrompts(prompts);
  return newPrompt;
}

export function updatePrompt(id: string, updates: Partial<Prompt>): void {
  const prompts = getPrompts();
  const idx = prompts.findIndex((p) => p.id === id);
  if (idx !== -1) {
    prompts[idx] = { ...prompts[idx], ...updates };
    savePrompts(prompts);
  }
}

export function deletePrompt(id: string): void {
  const prompts = getPrompts();
  savePrompts(prompts.filter((p) => p.id !== id));
}
