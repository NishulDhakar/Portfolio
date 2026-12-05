"use client";

import { useState, useMemo, useSyncExternalStore } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Search,
  Copy,
  Check,
  ArrowLeft,
  X,
  Sparkles,
  ExternalLink,
  Plus,
} from "lucide-react";
import Container from "@/components/common/Container";
import { cn } from "@/lib/utils";
import {
  getPrompts,
  CATEGORIES,
  type Prompt,
  type PromptSection,
  type PromptCategory,
} from "@/lib/prompts-store";
import Image from "next/image";

const CATEGORY_COLORS: Record<PromptCategory | "All", string> = {
  All: "bg-foreground/10 text-foreground border-foreground/20",
  Development:
    "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
  Design:
    "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20",
  SEO: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
  Writing:
    "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
  Marketing:
    "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20",
  Productivity:
    "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/20",
  Other: "bg-zinc-500/10 text-zinc-600 dark:text-zinc-400 border-zinc-500/20",
};

/* ──────────────────────────────────────────────
   Single section copy button (local state)
──────────────────────────────────────────────── */
function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const el = document.createElement("textarea");
      el.value = text;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.button
      onClick={handleCopy}
      whileTap={{ scale: 0.94 }}
      className={cn(
        "flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border transition-all duration-200",
        copied
          ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30"
          : "bg-background/60 text-muted-foreground border-border/40 hover:text-foreground hover:border-border/60 hover:bg-background/80"
      )}
    >
      <AnimatePresence mode="wait">
        {copied ? (
          <motion.span
            key="check"
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.7, opacity: 0 }}
            className="flex items-center gap-1.5"
          >
            <Check className="w-3 h-3" />
            Copied!
          </motion.span>
        ) : (
          <motion.span
            key="copy"
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.7, opacity: 0 }}
            className="flex items-center gap-1.5"
          >
            <Copy className="w-3 h-3" />
            Copy
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}

/* ──────────────────────────────────────────────
   Individual section block inside detail view
──────────────────────────────────────────────── */
function SectionBlock({
  section,
  index,
}: {
  section: PromptSection;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, type: "spring", stiffness: 360, damping: 28 }}
      className="space-y-2"
    >
      {/* Section heading + description */}
      {section.heading && (
        <div className="space-y-0.5">
          <h2 className="font-space-grotesk text-base font-semibold text-foreground flex items-center gap-2">
            <span className="w-5 h-5 rounded-md bg-muted/60 border border-border/30 flex items-center justify-center text-[10px] font-bold text-muted-foreground shrink-0">
              {index + 1}
            </span>
            {section.heading}
          </h2>
          {section.description && (
            <p className="text-xs text-muted-foreground leading-relaxed pl-7">
              {section.description}
            </p>
          )}
        </div>
      )}

      {/* Prompt code block */}
      <div className="rounded-xl border border-border/50 bg-muted/20 dark:bg-muted/10 overflow-hidden">
        {/* Toolbar */}
        <div className="flex items-center justify-between px-4 py-2 border-b border-border/30 bg-muted/30 dark:bg-muted/20">
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-red-400/60" />
            <div className="w-2 h-2 rounded-full bg-yellow-400/60" />
            <div className="w-2 h-2 rounded-full bg-green-400/60" />
            <span className="ml-2 text-[10px] text-muted-foreground font-mono">
              {section.heading
                ? section.heading.toLowerCase().replace(/\s+/g, "-") + ".txt"
                : `section-${index + 1}.txt`}
            </span>
          </div>
          <CopyButton text={section.prompt} />
        </div>

        {/* Prompt text */}
        <div className="p-4 sm:p-5">
          <pre className="font-mono text-xs sm:text-sm text-foreground/85 leading-relaxed whitespace-pre-wrap break-words">
            {section.prompt}
          </pre>
        </div>
      </div>
    </motion.div>
  );
}

/* ──────────────────────────────────────────────
   Prompt card (grid view)
──────────────────────────────────────────────── */
function PromptCard({
  prompt,
  onClick,
}: {
  prompt: Prompt;
  onClick: () => void;
}) {
  return (
    <motion.div
    //   layout
    //   initial={{ opacity: 0, y: 16 }}
    //   animate={{ opacity: 1, y: 0 }}
    //   exit={{ opacity: 0, scale: 0.97 }}
    //   transition={{ type: "spring", stiffness: 380, damping: 30 }}
      onClick={onClick}
      className="group relative rounded-2xl border border-border/40 bg-card/60 backdrop-blur-sm overflow-hidden cursor-pointer hover:border-border/90 hover:shadow-lg hover:shadow-black/1 dark:hover:shadow-black/30 transition-all duration-300"
    >
      {/* Image */}
      <div className="relative w-full aspect-[4/3] bg-muted/40 overflow-hidden">
        {prompt.image ? (
          <Image
            src={prompt.image}
            alt={prompt.title}
            fill
            className="object-cover transition-transform duration-500"
            sizes="(max-width: 640px) 100vw, 50vw"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
            {/* <div className="text-4xl opacity-30 group-hover:opacity-60 transition-opacity duration-300">
              {CATEGORY_ICONS[prompt.category]}
            </div> */}
            <div className="absolute inset-0 bg-gradient-to-br from-muted/20 via-transparent to-muted/40" />
            <div
              className="absolute inset-0 opacity-[0.04]"
              style={{
                backgroundImage: `linear-gradient(rgba(128,128,128,1) 1px, transparent 1px), linear-gradient(90deg, rgba(128,128,128,1) 1px, transparent 1px)`,
                backgroundSize: "24px 24px",
              }}
            />
          </div>
        )}
        {/* Category badge */}
        <div className="absolute top-3 left-3">
          <span
            className={cn(
              "text-[10px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded-full border backdrop-blur-md",
              CATEGORY_COLORS[prompt.category]
            )}
          >
            {prompt.category}
          </span>
        </div>
        {/* Section count badge */}
        {prompt.sections.length > 1 && (
          <div className="absolute top-3 right-3">
            <span className="text-[10px] font-semibold px-2 py-1 rounded-full border border-border/40 bg-background/70 backdrop-blur-md text-muted-foreground flex items-center gap-1">
              <Plus className="w-2.5 h-2.5" />
              {prompt.sections.length}
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-space-grotesk text-sm font-semibold text-foreground leading-snug mb-1.5">
          {prompt.title}
        </h3>
        <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
          {prompt.description}
        </p>

        {/* Section headings preview */}
        {prompt.sections.length > 1 && (
          <div className="mt-3 space-y-1">
            {prompt.sections.slice(0, 3).map((s, i) => (
              <div key={i} className="flex items-center gap-1.5 text-[10px] text-muted-foreground/70">
                <span className="w-3.5 h-3.5 rounded bg-muted/50 border border-border/20 flex items-center justify-center text-[8px] font-bold shrink-0">
                  {i + 1}
                </span>
                <span className="truncate">{s.heading || `Section ${i + 1}`}</span>
              </div>
            ))}
            {prompt.sections.length > 3 && (
              <p className="text-[10px] text-muted-foreground/50 pl-5">
                +{prompt.sections.length - 3} more…
              </p>
            )}
          </div>
        )}

        {/* Tags */}
        {prompt.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-3">
            {prompt.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="text-[10px] px-2 py-0.5 rounded-md bg-muted/60 text-muted-foreground border border-border/30"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Hover arrow */}
      <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-200 translate-x-1 group-hover:translate-x-0">
        <ExternalLink className="w-3.5 h-3.5 text-muted-foreground" />
      </div>
    </motion.div>
  );
}

/* ──────────────────────────────────────────────
   Prompt detail view
──────────────────────────────────────────────── */
function PromptDetail({
  prompt,
  onBack,
}: {
  prompt: Prompt;
  onBack: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{ type: "spring", stiffness: 380, damping: 30 }}
      className="space-y-6"
    >
      {/* Back button */}
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors group"
      >
        <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
        Back to prompts
      </button>

      {/* Header */}
      <div className="space-y-2">
        <div className="flex items-center gap-2 flex-wrap">
          <span
            className={cn(
              "text-[10px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded-full border",
              CATEGORY_COLORS[prompt.category]
            )}
          >
    
          </span>
          {prompt.tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] px-2 py-0.5 rounded-md bg-muted/60 text-muted-foreground border border-border/30"
            >
              {tag}
            </span>
          ))}
        </div>
        <h1 className="font-space-grotesk text-2xl sm:text-3xl font-bold text-foreground">
          {prompt.title}
        </h1>
        <p className="text-muted-foreground text-sm sm:text-base leading-relaxed max-w-2xl">
          {prompt.description}
        </p>
      </div>

      {/* Section count */}
      {prompt.sections.length > 1 && (
        <div className="flex items-center gap-2 text-xs text-muted-foreground border border-border/30 rounded-xl px-4 py-2.5 bg-muted/20">
          <span className="font-medium text-foreground">{prompt.sections.length} prompts</span>
          included in this collection — each with its own copy button.
        </div>
      )}

      {/* All sections */}
      <div className="space-y-6">
        {prompt.sections.map((section, i) => (
          <SectionBlock key={i} section={section} index={i} />
        ))}
      </div>
    </motion.div>
  );
}

/* ──────────────────────────────────────────────
   Main page
──────────────────────────────────────────────── */
const subscribeNoop = () => () => {};

export default function PromptsPage() {
  // Prompts live in localStorage, so read them only after hydration.
  const mounted = useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false
  );
  const prompts = useMemo<Prompt[]>(() => (mounted ? getPrompts() : []), [mounted]);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<PromptCategory | "All">("All");
  const [filterOpen, setFilterOpen] = useState(false);
  const [selectedPrompt, setSelectedPrompt] = useState<Prompt | null>(null);

  const allCategories: (PromptCategory | "All")[] = ["All", ...CATEGORIES];

  const filtered = useMemo(() => {
    return prompts.filter((p) => {
      const matchesCategory =
        activeCategory === "All" || p.category === activeCategory;
      const q = search.toLowerCase();
      const matchesSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q)) ||
        p.category.toLowerCase().includes(q) ||
        p.sections.some(
          (s) =>
            s.heading.toLowerCase().includes(q) ||
            s.description.toLowerCase().includes(q)
        );
      return matchesCategory && matchesSearch;
    });
  }, [prompts, search, activeCategory]);

  return (
    // noAnimation fixes the washed-out/faded appearance on reload
    <Container noAnimation className="py-12 px-4 sm:px-6 bg-background/65">
      <div className="max-w-3xl mx-auto space-y-8">
        {/* Page header */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-muted-foreground" />
            <h1 className="font-space-grotesk text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
              Prompts
            </h1>
          </div>
          <p className="text-muted-foreground text-sm sm:text-base leading-relaxed max-w-xl">
            A curated collection of high-signal prompts for development, design,
            SEO, and beyond. Click any prompt to view and copy.
          </p>
        </div>

        <AnimatePresence mode="wait">
          {selectedPrompt ? (
            <motion.div key="detail">
              <PromptDetail
                prompt={selectedPrompt}
                onBack={() => setSelectedPrompt(null)}
              />
            </motion.div>
          ) : (
            <motion.div
              key="grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-5"
            >
              {/* Search + 3-line filter toggle */}
              <div className="flex items-center gap-2">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground/60" />
                  <input
                    type="text"
                    placeholder="Search prompts..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full pl-9 pr-4 py-2.5 text-sm rounded-xl border border-border/50 bg-background/70 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring/40 focus:border-border transition-all duration-200"
                  />
                  {search && (
                    <button
                      onClick={() => setSearch("")}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground/60 hover:text-muted-foreground"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {/* 3-line animated toggle */}
                <motion.button
                  onClick={() => setFilterOpen((v) => !v)}
                  whileTap={{ scale: 0.94 }}
                  className={cn(
                    "flex flex-col items-center justify-center gap-[4px] w-10 h-10 rounded-xl border transition-all duration-200 shrink-0",
                    filterOpen
                      ? "bg-foreground text-background border-foreground"
                      : "bg-background/70 text-foreground border-border/50 hover:border-border hover:bg-muted/40"
                  )}
                  aria-label="Toggle category filter"
                >
                  <motion.span
                    animate={{ width: filterOpen ? 12 : 16, opacity: filterOpen ? 0.7 : 1 }}
                    className="block h-[1.5px] bg-current rounded-full"
                  />
                  <motion.span
                    animate={{ width: filterOpen ? 16 : 12 }}
                    className="block h-[1.5px] bg-current rounded-full"
                  />
                  <motion.span
                    animate={{ width: filterOpen ? 8 : 16, opacity: filterOpen ? 0.5 : 1 }}
                    className="block h-[1.5px] bg-current rounded-full"
                  />
                </motion.button>
              </div>

              {/* Category filter pills */}
              <AnimatePresence mode="popLayout">
                {filterOpen && (
               <motion.div
  initial={{ height: 0, opacity: 0 }}
  animate={{ height: "auto", opacity: 1 }}
  exit={{ height: 0, opacity: 0 }}
  transition={{
    height: { duration: 0.22, ease: "easeOut" },
    opacity: { duration: 0.15 }
  }}
  className="overflow-hidden"
>
                    <motion.div
                      initial={{ y: -6 }}
                      animate={{ y: 0 }}
                      exit={{ y: -6 }}
                      className="flex flex-wrap gap-2 pb-1"
                    >
                      {allCategories.map((cat, i) => (
                        <motion.button
                          key={cat}
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: i * 0.03 }}
                          onClick={() => setActiveCategory(cat)}
                          className={cn(
                            "flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full border transition-all duration-200",
                            activeCategory === cat
                              ? "bg-foreground text-background border-foreground"
                              : "bg-background/60 text-muted-foreground border-border/40 hover:border-border/60 hover:text-foreground"
                          )}
                        >
                          {/* <span>{CATEGORY_ICONS[cat]}</span> */}
                          {cat}
                        </motion.button>
                      ))}
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Results count */}
              <div className="flex items-center justify-between">
                <p className="text-xs text-muted-foreground">
                  {mounted ? (
                    <>
                      {filtered.length} prompt{filtered.length !== 1 ? "s" : ""}
                      {activeCategory !== "All" && ` in ${activeCategory}`}
                      {search && ` matching "${search}"`}
                    </>
                  ) : (
                    "Loading…"
                  )}
                </p>
                {(activeCategory !== "All" || search) && (
                  <button
                    onClick={() => { setActiveCategory("All"); setSearch(""); }}
                    className="text-xs text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1"
                  >
                    <X className="w-3 h-3" />
                    Clear
                  </button>
                )}
              </div>

              {/* Card grid */}
              {filtered.length > 0 ? (
                <motion.div  className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <AnimatePresence mode="popLayout">
                    {filtered.map((p) => (
                      <PromptCard
                        key={p.id}
                        prompt={p}
                        onClick={() => setSelectedPrompt(p)}
                      />
                    ))}
                  </AnimatePresence>
                </motion.div>
              ) : mounted ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-20 text-muted-foreground"
                >
                  <div className="text-4xl mb-3">🔮</div>
                  <p className="text-sm font-medium">No prompts found</p>
                  <p className="text-xs mt-1 opacity-70">
                    Try a different search or category
                  </p>
                </motion.div>
              ) : null}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Container>
  );
}
