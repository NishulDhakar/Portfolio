"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Plus,
  Trash2,
  Pencil,
  X,
  Check,
  Upload,
  AlertTriangle,
  Sparkles,
  ChevronDown,
  Lock,
  GripVertical,
  ChevronUp,
} from "lucide-react";
import Container from "@/components/common/Container";
import { cn } from "@/lib/utils";
import {
  getPrompts,
  addPrompt,
  updatePrompt,
  deletePrompt,
  CATEGORIES,
  EMPTY_SECTION,
  type Prompt,
  type PromptSection,
  type PromptCategory,
} from "@/lib/prompts-store";
import Image from "next/image";
import { Link } from "next-view-transitions";

const CATEGORY_COLORS: Record<PromptCategory, string> = {
  Development: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
  Design: "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20",
  SEO: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
  Writing: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
  Marketing: "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20",
  Productivity: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/20",
  Other: "bg-zinc-500/10 text-zinc-600 dark:text-zinc-400 border-zinc-500/20",
};

const ADMIN_PASSWORD = process.env.NEXT_PUBLIC_ADMIN_PASSWORD || "";

/* ──────────────────────────────────────────────
   Section editor inside the form
──────────────────────────────────────────────── */
function SectionEditor({
  section,
  index,
  total,
  onChange,
  onRemove,
  onMoveUp,
  onMoveDown,
}: {
  section: PromptSection;
  index: number;
  total: number;
  onChange: (s: PromptSection) => void;
  onRemove: () => void;
  onMoveUp: () => void;
  onMoveDown: () => void;
}) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ type: "spring", stiffness: 380, damping: 30 }}
      className="rounded-xl border border-border/40 bg-muted/10 overflow-hidden"
    >
      {/* Section header */}
      <div className="flex items-center gap-2 px-4 py-3 bg-muted/20 border-b border-border/30">
        <GripVertical className="w-3.5 h-3.5 text-muted-foreground/40 shrink-0" />
        <span className="w-5 h-5 rounded-md bg-muted/60 border border-border/30 flex items-center justify-center text-[10px] font-bold text-muted-foreground shrink-0">
          {index + 1}
        </span>
        <span className="flex-1 text-xs font-semibold text-foreground truncate">
          {section.heading || `Section ${index + 1}`}
        </span>

        {/* Move up/down */}
        <div className="flex items-center gap-0.5">
          <button
            type="button"
            disabled={index === 0}
            onClick={onMoveUp}
            className="p-1 rounded hover:bg-muted/60 text-muted-foreground disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            title="Move up"
          >
            <ChevronUp className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            disabled={index === total - 1}
            onClick={onMoveDown}
            className="p-1 rounded hover:bg-muted/60 text-muted-foreground disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            title="Move down"
          >
            <ChevronDown className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Collapse / remove */}
        <button
          type="button"
          onClick={() => setCollapsed((v) => !v)}
          className="p-1 rounded hover:bg-muted/60 text-muted-foreground transition-colors"
          title={collapsed ? "Expand" : "Collapse"}
        >
          <ChevronDown
            className={cn(
              "w-3.5 h-3.5 transition-transform",
              collapsed && "rotate-180"
            )}
          />
        </button>
        {total > 1 && (
          <button
            type="button"
            onClick={onRemove}
            className="p-1 rounded hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors"
            title="Remove section"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Fields */}
      <AnimatePresence initial={false}>
        {!collapsed && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 400, damping: 32 }}
            className="overflow-hidden"
          >
            <div className="p-4 space-y-3">
              {/* Heading */}
              <div>
                <label className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">
                  Heading
                </label>
                <input
                  type="text"
                  value={section.heading}
                  onChange={(e) => onChange({ ...section, heading: e.target.value })}
                  placeholder="e.g. Full Code Review"
                  className="w-full px-3 py-2 text-sm rounded-lg border border-border/50 bg-background/60 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring/40 transition-all"
                />
              </div>

              {/* Description */}
              <div>
                <label className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">
                  Description
                </label>
                <input
                  type="text"
                  value={section.description}
                  onChange={(e) => onChange({ ...section, description: e.target.value })}
                  placeholder="What does this specific prompt do?"
                  className="w-full px-3 py-2 text-sm rounded-lg border border-border/50 bg-background/60 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring/40 transition-all"
                />
              </div>

              {/* Prompt text */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">
                    Prompt Text *
                  </label>
                  <span className="text-[10px] text-muted-foreground/50">
                    {section.prompt.length} chars
                  </span>
                </div>
                <textarea
                  value={section.prompt}
                  onChange={(e) => onChange({ ...section, prompt: e.target.value })}
                  placeholder="The full prompt text users will copy…"
                  rows={7}
                  className="w-full px-3 py-2.5 text-sm rounded-lg border border-border/50 bg-background/60 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring/40 transition-all font-mono resize-none leading-relaxed"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/* ──────────────────────────────────────────────
   Add / Edit modal
──────────────────────────────────────────────── */
type FormData = Omit<Prompt, "id" | "createdAt">;

function PromptFormModal({
  initial,
  onSave,
  onClose,
}: {
  initial?: Prompt;
  onSave: (data: FormData) => void;
  onClose: () => void;
}) {
  const [form, setForm] = useState<FormData>(
    initial
      ? {
          title: initial.title,
          description: initial.description,
          sections: initial.sections,
          category: initial.category,
          tags: initial.tags,
          image: initial.image,
        }
      : {
          title: "",
          description: "",
          sections: [{ ...EMPTY_SECTION }],
          category: "Development",
          tags: [],
          image: "",
        }
  );
  const [tagInput, setTagInput] = useState("");
  const [catOpen, setCatOpen] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const fileRef = useRef<HTMLInputElement>(null);

  /* ── validation ── */
  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.title.trim()) e.title = "Title is required";
    if (!form.description.trim()) e.description = "Description is required";
    form.sections.forEach((s, i) => {
      if (!s.prompt.trim()) e[`section_${i}_prompt`] = `Section ${i + 1}: Prompt text is required`;
    });
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  /* ── image ── */
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) =>
      setForm((f) => ({ ...f, image: ev.target?.result as string }));
    reader.readAsDataURL(file);
  };

  /* ── tags ── */
  const addTag = () => {
    const t = tagInput.trim().toLowerCase();
    if (t && !form.tags.includes(t))
      setForm((f) => ({ ...f, tags: [...f.tags, t] }));
    setTagInput("");
  };
  const removeTag = (tag: string) =>
    setForm((f) => ({ ...f, tags: f.tags.filter((t) => t !== tag) }));

  /* ── sections ── */
  const updateSection = (i: number, s: PromptSection) =>
    setForm((f) => {
      const sections = [...f.sections];
      sections[i] = s;
      return { ...f, sections };
    });

  const addSection = () =>
    setForm((f) => ({ ...f, sections: [...f.sections, { ...EMPTY_SECTION }] }));

  const removeSection = (i: number) =>
    setForm((f) => ({
      ...f,
      sections: f.sections.filter((_, idx) => idx !== i),
    }));

  const moveSection = (i: number, dir: -1 | 1) =>
    setForm((f) => {
      const sections = [...f.sections];
      const j = i + dir;
      if (j < 0 || j >= sections.length) return f;
      [sections[i], sections[j]] = [sections[j], sections[i]];
      return { ...f, sections };
    });

  const handleSubmit = () => {
    if (!validate()) return;
    onSave(form);
  };

  return (
    // Outer: scrollable backdrop
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 overflow-y-auto bg-background/80 backdrop-blur-md"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      {/* Inner: flex centering wrapper */}
      <div
        className="flex min-h-full items-start justify-center p-4 sm:p-6"
        onClick={(e) => e.target === e.currentTarget && onClose()}
      >
      <motion.div
        initial={{ scale: 0.95, y: 16, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.95, y: 8, opacity: 0 }}
        transition={{ type: "spring", stiffness: 380, damping: 30 }}
        className="w-full max-w-2xl bg-card border border-border/50 rounded-2xl shadow-2xl shadow-black/10 dark:shadow-black/40 my-6 flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal header — stays pinned */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border/30 shrink-0">
          <h2 className="font-space-grotesk text-lg font-semibold text-foreground">
            {initial ? "Edit Prompt" : "New Prompt"}
          </h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-muted/60 text-muted-foreground hover:text-foreground transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable content area */}
        <div className="flex-1 overflow-y-auto">
        <div className="p-6 space-y-6">
          {/* ── Image ── */}
          <div>
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 block">
              Thumbnail Image
            </label>
            <div
              className="relative w-full aspect-[16/6] rounded-xl border-2 border-dashed border-border/50 bg-muted/20 flex items-center justify-center cursor-pointer hover:border-border hover:bg-muted/30 transition-all duration-200 overflow-hidden group"
              onClick={() => fileRef.current?.click()}
            >
              {form.image ? (
                <>
                  <Image src={form.image} alt="Thumbnail" fill className="object-cover rounded-xl" />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-xl">
                    <Upload className="w-6 h-6 text-white" />
                    <span className="text-white text-sm ml-2">Change image</span>
                  </div>
                </>
              ) : (
                <div className="flex flex-col items-center gap-2 text-muted-foreground">
                  <Upload className="w-6 h-6" />
                  <span className="text-xs">Click to upload image</span>
                  <span className="text-[10px] opacity-50">PNG, JPG, GIF up to 4MB</span>
                </div>
              )}
            </div>
            <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
            {form.image && (
              <button
                onClick={() => setForm((f) => ({ ...f, image: "" }))}
                className="mt-1.5 text-xs text-muted-foreground hover:text-destructive transition-colors flex items-center gap-1"
              >
                <X className="w-3 h-3" /> Remove image
              </button>
            )}
          </div>

          {/* ── Title ── */}
          <div>
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 block">
              Card Title *
            </label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
              placeholder="e.g. Senior Code Reviewer"
              className={cn(
                "w-full px-4 py-2.5 text-sm rounded-xl border bg-background/60 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring/40 transition-all",
                errors.title ? "border-destructive/60" : "border-border/50"
              )}
            />
            {errors.title && (
              <p className="text-xs text-destructive mt-1 flex items-center gap-1">
                <AlertTriangle className="w-3 h-3" /> {errors.title}
              </p>
            )}
          </div>

          {/* ── Card Description ── */}
          <div>
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 block">
              Card Description *
            </label>
            <input
              type="text"
              value={form.description}
              onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
              placeholder="Short description shown on the card"
              className={cn(
                "w-full px-4 py-2.5 text-sm rounded-xl border bg-background/60 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring/40 transition-all",
                errors.description ? "border-destructive/60" : "border-border/50"
              )}
            />
            {errors.description && (
              <p className="text-xs text-destructive mt-1 flex items-center gap-1">
                <AlertTriangle className="w-3 h-3" /> {errors.description}
              </p>
            )}
          </div>

          {/* ── Category ── */}
          <div>
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 block">
              Category *
            </label>
            <div className="relative">
              <button
                type="button"
                onClick={() => setCatOpen((v) => !v)}
                className="w-full px-4 py-2.5 text-sm rounded-xl border border-border/50 bg-background/60 text-foreground focus:outline-none focus:ring-2 focus:ring-ring/40 transition-all text-left flex items-center justify-between"
              >
                <span className={cn("px-2 py-0.5 rounded-md text-xs font-medium border", CATEGORY_COLORS[form.category])}>
                  {form.category}
                </span>
                <ChevronDown className={cn("w-4 h-4 text-muted-foreground transition-transform", catOpen && "rotate-180")} />
              </button>
              <AnimatePresence mode="popLayout">
                {catOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -6, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.97 }}
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    className="absolute top-full mt-1 left-0 right-0 z-10 bg-card border border-border/50 rounded-xl shadow-lg overflow-hidden"
                  >
                    {CATEGORIES.map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => { setForm((f) => ({ ...f, category: cat })); setCatOpen(false); }}
                        className={cn("w-full px-4 py-2.5 text-left text-sm flex items-center gap-2 hover:bg-muted/60 transition-colors", form.category === cat && "bg-muted/40")}
                      >
                        <span className={cn("px-2 py-0.5 rounded-md text-xs font-medium border", CATEGORY_COLORS[cat])}>
                          {cat}
                        </span>
                        {form.category === cat && <Check className="w-3.5 h-3.5 text-muted-foreground ml-auto" />}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* ── Tags ── */}
          <div>
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 block">
              Tags
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addTag(); } }}
                placeholder="Add a tag and press Enter…"
                className="flex-1 px-4 py-2.5 text-sm rounded-xl border border-border/50 bg-background/60 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring/40 transition-all"
              />
              <button type="button" onClick={addTag} className="px-4 py-2.5 text-sm rounded-xl border border-border/50 bg-muted/40 text-foreground hover:bg-muted/60 transition-colors">
                Add
              </button>
            </div>
            {form.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-2">
                {form.tags.map((tag) => (
                  <span key={tag} className="flex items-center gap-1 text-xs px-2.5 py-1 rounded-full bg-muted/60 text-muted-foreground border border-border/30">
                    {tag}
                    <button onClick={() => removeTag(tag)} className="hover:text-destructive transition-colors">
                      <X className="w-2.5 h-2.5" />
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* ── Sections ── */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <div>
                <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
                  Prompt Sections *
                </label>
                <p className="text-[10px] text-muted-foreground/60 mt-0.5">
                  Each section has its own heading, description, and prompt text with a copy button.
                </p>
              </div>
              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={addSection}
                className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border border-border/50 bg-muted/30 text-foreground hover:bg-muted/50 transition-all shrink-0"
              >
                <Plus className="w-3 h-3" />
                Add Section
              </motion.button>
            </div>

            <div className="space-y-3">
              <AnimatePresence mode="popLayout">
                {form.sections.map((section, i) => (
                  <SectionEditor
                    key={i}
                    section={section}
                    index={i}
                    total={form.sections.length}
                    onChange={(s) => updateSection(i, s)}
                    onRemove={() => removeSection(i)}
                    onMoveUp={() => moveSection(i, -1)}
                    onMoveDown={() => moveSection(i, 1)}
                  />
                ))}
              </AnimatePresence>

              {/* Error for sections */}
              {Object.entries(errors)
                .filter(([k]) => k.startsWith("section_"))
                .map(([k, v]) => (
                  <p key={k} className="text-xs text-destructive flex items-center gap-1">
                    <AlertTriangle className="w-3 h-3" /> {v}
                  </p>
                ))}
            </div>
          </div>
        </div>
        </div>{/* end scrollable content */}

        {/* Footer — stays pinned */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-border/30 shrink-0">
          <p className="text-xs text-muted-foreground">
            {form.sections.length} section{form.sections.length !== 1 ? "s" : ""}
          </p>
          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="px-5 py-2 text-sm rounded-xl border border-border/50 text-muted-foreground hover:text-foreground hover:bg-muted/40 transition-all"
            >
              Cancel
            </button>
            <motion.button
              onClick={handleSubmit}
              whileTap={{ scale: 0.97 }}
              className="px-5 py-2 text-sm rounded-xl bg-foreground text-background font-medium hover:opacity-90 transition-all flex items-center gap-2"
            >
              <Check className="w-3.5 h-3.5" />
              {initial ? "Save Changes" : "Create Prompt"}
            </motion.button>
          </div>
        </div>
      </motion.div>
      </div>{/* end centering wrapper */}
    </motion.div>
  );
}

/* ──────────────────────────────────────────────
   Delete confirm dialog
──────────────────────────────────────────────── */
function DeleteConfirm({
  prompt,
  onConfirm,
  onCancel,
}: {
  prompt: Prompt;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-md"
      onClick={onCancel}
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        transition={{ type: "spring", stiffness: 380, damping: 30 }}
        className="bg-card border border-border/50 rounded-2xl shadow-xl p-6 max-w-sm w-full"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 rounded-xl bg-destructive/10">
            <AlertTriangle className="w-5 h-5 text-destructive" />
          </div>
          <div>
            <h3 className="font-space-grotesk font-semibold text-foreground text-sm">Delete prompt?</h3>
            <p className="text-xs text-muted-foreground mt-0.5">This cannot be undone.</p>
          </div>
        </div>
        <p className="text-sm text-muted-foreground mb-5">
          &ldquo;{prompt.title}&rdquo; will be permanently removed.
        </p>
        <div className="flex gap-2">
          <button onClick={onCancel} className="flex-1 px-4 py-2.5 text-sm rounded-xl border border-border/50 text-muted-foreground hover:text-foreground hover:bg-muted/40 transition-all">
            Cancel
          </button>
          <button onClick={onConfirm} className="flex-1 px-4 py-2.5 text-sm rounded-xl bg-destructive text-white font-medium hover:opacity-90 transition-all">
            Delete
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ──────────────────────────────────────────────
   Admin list card
──────────────────────────────────────────────── */
function AdminCard({
  prompt,
  onEdit,
  onDelete,
}: {
  prompt: Prompt;
  onEdit: () => void;
  onDelete: () => void;
}) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ type: "spring", stiffness: 380, damping: 30 }}
      className="flex items-start gap-4 p-4 rounded-2xl border border-border/40 bg-card/50 hover:border-border/60 transition-all duration-200 group"
    >
      {/* Thumbnail */}
      <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-muted/40 shrink-0">
        {prompt.image ? (
          <Image src={prompt.image} alt={prompt.title} fill className="object-cover" />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-2xl opacity-30">📝</div>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-sm font-semibold text-foreground truncate font-space-grotesk">
              {prompt.title}
            </p>
            <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">{prompt.description}</p>
          </div>
          <span className={cn("text-[10px] px-2 py-0.5 rounded-full border font-medium shrink-0", CATEGORY_COLORS[prompt.category])}>
            {prompt.category}
          </span>
        </div>
        <div className="flex items-center gap-2 mt-2 flex-wrap">
          <span className="text-[10px] text-muted-foreground/60">
            {new Date(prompt.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
          </span>
          <span className="text-[10px] px-1.5 py-0.5 rounded bg-muted/50 text-muted-foreground border border-border/20">
            {prompt.sections.length} section{prompt.sections.length !== 1 ? "s" : ""}
          </span>
          {prompt.tags.slice(0, 2).map((t) => (
            <span key={t} className="text-[10px] px-1.5 py-0.5 rounded bg-muted/50 text-muted-foreground border border-border/20">
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-1 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
        <button onClick={onEdit} className="p-2 rounded-lg hover:bg-muted/60 text-muted-foreground hover:text-foreground transition-colors" title="Edit">
          <Pencil className="w-3.5 h-3.5" />
        </button>
        <button onClick={onDelete} className="p-2 rounded-lg hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors" title="Delete">
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>
    </motion.div>
  );
}

/* ──────────────────────────────────────────────
   Main admin page
──────────────────────────────────────────────── */
export default function AdminPage() {
  const [authed, setAuthed] = useState(false);
  const [pwInput, setPwInput] = useState("");
  const [pwError, setPwError] = useState(false);

  const [prompts, setPrompts] = useState<Prompt[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingPrompt, setEditingPrompt] = useState<Prompt | undefined>();
  const [deletingPrompt, setDeletingPrompt] = useState<Prompt | undefined>();

  useEffect(() => {
    if (authed) setPrompts(getPrompts());
  }, [authed]);

  const reload = () => setPrompts(getPrompts());

  const handleLogin = () => {
    if (pwInput === ADMIN_PASSWORD) {
      setAuthed(true);
      setPwError(false);
    } else {
      setPwError(true);
      setPwInput("");
    }
  };

  const handleSave = (data: FormData) => {
    if (editingPrompt) {
      updatePrompt(editingPrompt.id, data);
    } else {
      addPrompt(data);
    }
    reload();
    setModalOpen(false);
    setEditingPrompt(undefined);
  };

  const handleDelete = () => {
    if (deletingPrompt) {
      deletePrompt(deletingPrompt.id);
      reload();
      setDeletingPrompt(undefined);
    }
  };

  /* ── Login gate ── */
  if (!authed) {
    return (
      <Container noAnimation className="py-20 px-4 sm:px-6 bg-background/65">
        <div className="max-w-sm mx-auto space-y-6">
          <div className="text-center space-y-2">
            <div className="mx-auto w-12 h-12 rounded-2xl bg-muted/50 border border-border/40 flex items-center justify-center">
              <Lock className="w-5 h-5 text-muted-foreground" />
            </div>
            <h1 className="font-space-grotesk text-2xl font-bold text-foreground">Admin Access</h1>
            <p className="text-sm text-muted-foreground">Enter your password to manage prompts.</p>
          </div>
          <div className="space-y-3">
            <input
              type="password"
              value={pwInput}
              onChange={(e) => { setPwInput(e.target.value); setPwError(false); }}
              onKeyDown={(e) => e.key === "Enter" && handleLogin()}
              placeholder="Password"
              className={cn(
                "w-full px-4 py-3 text-sm rounded-xl border bg-background/60 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring/40 transition-all",
                pwError ? "border-destructive/60 ring-2 ring-destructive/20" : "border-border/50"
              )}
              autoFocus
            />
            {pwError && (
              <p className="text-xs text-destructive flex items-center gap-1.5">
                <AlertTriangle className="w-3 h-3" /> Incorrect password. Try again.
              </p>
            )}
            <motion.button
              whileTap={{ scale: 0.97 }}
              onClick={handleLogin}
              className="w-full py-3 text-sm font-medium rounded-xl bg-foreground text-background hover:opacity-90 transition-all"
            >
              Sign in
            </motion.button>
          </div>
          <div className="text-center">
            <Link href="/prompts" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
              ← Back to prompts
            </Link>
          </div>
        </div>
      </Container>
    );
  }

  /* ── Dashboard ── */
  return (
    <>
      <Container noAnimation className="py-12 px-4 sm:px-6 bg-background/65">
        <div className="max-w-3xl mx-auto space-y-8">
          {/* Header */}
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-muted-foreground" />
                <h1 className="font-space-grotesk text-2xl sm:text-3xl font-bold text-foreground">
                  Prompts Admin
                </h1>
              </div>
              <p className="text-sm text-muted-foreground">
                {prompts.length} prompt{prompts.length !== 1 ? "s" : ""} ·{" "}
                {prompts.reduce((acc, p) => acc + p.sections.length, 0)} total sections
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Link href="/prompts" className="px-3 py-2 text-xs rounded-xl border border-border/50 text-muted-foreground hover:text-foreground hover:bg-muted/40 transition-all">
                View page ↗
              </Link>
              <motion.button
                whileTap={{ scale: 0.96 }}
                onClick={() => { setEditingPrompt(undefined); setModalOpen(true); }}
                className="flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-xl bg-foreground text-background hover:opacity-90 transition-all"
              >
                <Plus className="w-4 h-4" />
                New Prompt
              </motion.button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {(["Development", "Design", "SEO", "Other"] as const).map((cat) => {
              const count = prompts.filter((p) =>
                cat === "Other"
                  ? !["Development", "Design", "SEO"].includes(p.category)
                  : p.category === cat
              ).length;
              return (
                <div key={cat} className="rounded-xl border border-border/30 bg-muted/20 p-3 space-y-1">
                  <p className="text-xs text-muted-foreground">{cat === "Other" ? "Others" : cat}</p>
                  <p className="font-space-grotesk text-2xl font-bold text-foreground">{count}</p>
                </div>
              );
            })}
          </div>

          {/* Prompts list */}
          <div className="space-y-3">
            <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              All Prompts
            </h2>
            {prompts.length === 0 ? (
              <div className="text-center py-16 text-muted-foreground">
                <div className="text-4xl mb-3">✨</div>
                <p className="text-sm">No prompts yet</p>
                <p className="text-xs mt-1 opacity-60">Click &ldquo;New Prompt&rdquo; to add your first one</p>
              </div>
            ) : (
              <motion.div className="space-y-2">
                <AnimatePresence mode="popLayout">
                  {prompts.map((p) => (
                    <AdminCard
                      key={p.id}
                      prompt={p}
                      onEdit={() => { setEditingPrompt(p); setModalOpen(true); }}
                      onDelete={() => setDeletingPrompt(p)}
                    />
                  ))}
                </AnimatePresence>
              </motion.div>
            )}
          </div>
        </div>
      </Container>

      {/* Modals */}
      <AnimatePresence mode="popLayout">
        {modalOpen && (
          <PromptFormModal
            key="form-modal"
            initial={editingPrompt}
            onSave={handleSave}
            onClose={() => { setModalOpen(false); setEditingPrompt(undefined); }}
          />
        )}
        {deletingPrompt && (
          <DeleteConfirm
            key="delete-modal"
            prompt={deletingPrompt}
            onConfirm={handleDelete}
            onCancel={() => setDeletingPrompt(undefined)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
