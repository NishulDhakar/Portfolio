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
  {
    id: "1",
    title: "Senior Code Reviewer",
    description:
      "Performs deep code reviews with architectural insights and best practices.",
    sections: [
      {
        heading: "Full Code Review",
        description:
          "Paste your code and get a comprehensive review covering architecture, performance, security, and best practices.",
        prompt: `You are a senior software engineer with 15+ years of experience. Review the following code and provide:

1. **Architecture Issues** - Highlight structural problems
2. **Performance Bottlenecks** - Identify slow paths
3. **Security Vulnerabilities** - Flag any security risks
4. **Best Practice Violations** - Point out anti-patterns
5. **Actionable Refactors** - Provide concrete code improvements

Be direct, specific, and include code examples where helpful.

Code to review:
\`\`\`
[PASTE YOUR CODE HERE]
\`\`\``,
      },
      {
        heading: "Quick Smell Check",
        description: "Fast scan for the top 3 issues only — ideal for pull request reviews.",
        prompt: `You are a senior engineer doing a quick PR review. In under 5 bullet points, identify:

1. The single most critical issue (if any)
2. Two quick-win improvements
3. One thing done well (positive reinforcement)

Keep it concise and actionable. No lengthy explanations.

Code:
\`\`\`
[PASTE YOUR CODE HERE]
\`\`\``,
      },
    ],
    category: "Development",
    tags: ["code review", "architecture", "performance"],
    image: "",
    createdAt: new Date().toISOString(),
  },
  {
    id: "2",
    title: "UI/UX Design Critiquer",
    description:
      "Analyzes UI designs and provides premium-quality design feedback.",
    sections: [
      {
        heading: "Full Design Audit",
        description:
          "Comprehensive analysis covering visual hierarchy, color, typography, user flow, and mobile.",
        prompt: `You are a world-class UI/UX designer who has worked with top-tier startups and Fortune 500 companies. Analyze the following design/interface description and provide:

1. **Visual Hierarchy** - Is attention directed correctly?
2. **Color & Typography** - Are they harmonious and accessible?
3. **User Flow** - Is the journey intuitive?
4. **Micro-interactions** - What animations/feedback would enhance UX?
5. **Mobile Considerations** - How does it translate to mobile?
6. **3 Specific Improvements** - Actionable, prioritized changes

Design/Interface to analyze:
[DESCRIBE YOUR DESIGN HERE]`,
      },
      {
        heading: "Color Palette Critic",
        description: "Focused feedback specifically on color choices, contrast, and brand consistency.",
        prompt: `You are a color theory expert and brand designer. Evaluate the color palette described below:

1. **Contrast ratios** - WCAG AA/AAA compliance
2. **Emotional tone** - What feelings do these colors evoke?
3. **Brand alignment** - Do they match the stated brand values?
4. **Suggested palette** - Provide 5 hex codes as an alternative if improvements are needed

Colors/palette: [DESCRIBE YOUR COLORS OR PASTE HEX CODES]
Brand values: [E.G. "trustworthy, modern, approachable"]`,
      },
    ],
    category: "Design",
    tags: ["UI", "UX", "design review", "accessibility"],
    image: "",
    createdAt: new Date().toISOString(),
  },
  {
    id: "3",
    title: "SEO Content Optimizer",
    description:
      "Transforms any content into SEO-optimized copy that ranks and converts.",
    sections: [
      {
        heading: "Full Page Optimizer",
        description:
          "Optimizes existing content for a target keyword with title, meta, and body rewrite.",
        prompt: `You are an SEO specialist and conversion copywriter. Optimize the following content for search engines while maintaining quality and readability.

**Target keyword:** [YOUR PRIMARY KEYWORD]
**Secondary keywords:** [LIST 3-5 SECONDARY KEYWORDS]
**Target audience:** [DESCRIBE YOUR AUDIENCE]

Provide:
1. **Optimized Title Tag** (60 chars max)
2. **Meta Description** (155 chars max, includes CTA)
3. **Rewritten Content** with natural keyword placement
4. **Internal Link Suggestions** - Where to add links
5. **Schema Markup** - Recommended structured data
6. **Featured Snippet Opportunity** - Question/answer format

Original content:
[PASTE YOUR CONTENT HERE]`,
      },
    ],
    category: "SEO",
    tags: ["SEO", "content", "keywords", "ranking"],
    image: "",
    createdAt: new Date().toISOString(),
  },
  {
    id: "4",
    title: "Technical Blog Writer",
    description:
      "Writes engaging, technically accurate blog posts that developers love.",
    sections: [
      {
        heading: "Full Blog Post",
        description: "Generates a complete, well-structured technical blog post from a topic.",
        prompt: `You are a technical writer who writes for top developer publications. Write a comprehensive blog post with the following structure:

**Topic:** [YOUR TOPIC]
**Audience:** [Junior/Mid/Senior developers]
**Tone:** [Casual/Professional/Educational]

Structure:
- Hook opening (2-3 sentences that grab attention)
- Problem statement (why this matters)
- Core concepts (explained with analogies)
- Step-by-step implementation with code examples
- Common pitfalls to avoid
- Real-world use cases
- Conclusion with key takeaways
- 5 relevant tags for the post

Make it conversational, technically accurate, and add a touch of personality.`,
      },
    ],
    category: "Writing",
    tags: ["blog", "technical writing", "developer content"],
    image: "",
    createdAt: new Date().toISOString(),
  },
  {
    id: "5",
    title: "Product Launch Copy",
    description:
      "Creates compelling product launch content that drives conversions.",
    sections: [
      {
        heading: "Launch Copy Suite",
        description: "Full launch copy package: headlines, bullets, CTA variants, and email subjects.",
        prompt: `You are a direct-response copywriter who has launched products generating millions in revenue. Create launch copy for the following product:

**Product Name:** [NAME]
**Core Benefit:** [MAIN VALUE PROPOSITION]
**Target Customer:** [DESCRIBE IDEAL CUSTOMER]
**Price Point:** [PRICE]
**Biggest Objection:** [MAIN HESITATION CUSTOMERS HAVE]

Deliver:
1. **Headline** (5 variations, benefit-focused)
2. **Hero Subheadline** (supports the headline)
3. **3 Bullet Points** (features → benefits)
4. **Social Proof Hook** (placeholder format)
5. **CTA Button Text** (3 variations)
6. **Email Subject Lines** (5 for launch sequence)`,
      },
    ],
    category: "Marketing",
    tags: ["copywriting", "launch", "conversion", "marketing"],
    image: "",
    createdAt: new Date().toISOString(),
  },
  {
    id: "6",
    title: "Deep Focus Planner",
    description:
      "Creates a personalized deep work schedule for maximum productivity.",
    sections: [
      {
        heading: "Weekly Deep Work Plan",
        description: "Generates a personalized time-blocked schedule based on your role and energy patterns.",
        prompt: `You are a productivity coach trained in Cal Newport's Deep Work methodology and time-blocking principles. Create a deep work schedule for me based on:

**My role:** [JOB/ROLE]
**Key priorities this week:** [LIST 3-5 PRIORITIES]
**My peak energy hours:** [MORNING/AFTERNOON/EVENING]
**Available hours per day:** [NUMBER]
**Biggest distraction:** [MAIN DISTRACTION]

Provide:
1. **Daily Time-Block Schedule** (hourly breakdown)
2. **Deep Work Sessions** (2-4 hour blocks with specific tasks)
3. **Shallow Work Batching** (emails, messages, admin)
4. **Transition Rituals** (between deep/shallow work)
5. **Weekly Review Template** (15-minute Friday reflection)
6. **3 Rules** to protect deep work time`,
      },
    ],
    category: "Productivity",
    tags: ["deep work", "time blocking", "focus", "planning"],
    image: "",
    createdAt: new Date().toISOString(),
  },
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
