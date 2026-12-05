"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useLenis } from "lenis/react";
import {
    ArrowUpRight, Briefcase, ChevronLeft, FileText, Folder, FolderOpen,
    LayoutGrid, List, PenLine, Star, X, BookOpen, Heart, Clapperboard,
} from "lucide-react";

import { projects, type Projects, type ProjectCategory } from "@/config/Projects";
import { blogs } from "@/config/Blog";
import { experiences } from "@/config/Experience";
import { cn } from "@/lib/utils";
import { GithubIcon } from "@/components/svgs/GitHub";

/* ── data ─────────────────────────────────────────── */

const CATEGORY_LABEL: Record<ProjectCategory, string> = {
    "AI Products": "AI Products",
    product: "Products",
    telegram: "Telegram Bots",
    design: "Designs",
    mobile: "Mobile",
    "fun-projects": "Fun Projects",
};

type Item = {
    id: string;
    name: string;
    kind: "folder" | "file";
    image?: string;
    meta?: string;
    open?: Location; // folders
    preview?: Preview; // files
};

type Preview = {
    title: string;
    image?: string;
    subtitle?: string;
    body: string[];
    badges?: string[];
    links: { label: string; href: string; icon?: "live" | "code" }[];
};

type Location =
    | { id: "featured" }
    | { id: "projects" }
    | { id: "category"; category: ProjectCategory }
    | { id: "blogs" }
    | { id: "work" }
    | { id: "resume" }
    | { id: "tag"; tag: Tag };

type Tag = "AI" | "Live" | "In progress" | "Open source";
const TAGS: { tag: Tag; color: string }[] = [
    { tag: "AI", color: "bg-violet-500" },
    { tag: "Live", color: "bg-emerald-500" },
    { tag: "In progress", color: "bg-amber-500" },
    { tag: "Open source", color: "bg-sky-500" },
];

const projectFile = (p: Projects): Item => ({
    id: p.name,
    name: p.name,
    kind: "file",
    image: p.image,
    meta: CATEGORY_LABEL[p.category],
    preview: {
        title: p.name,
        image: p.image,
        subtitle: CATEGORY_LABEL[p.category],
        body: [p.description],
        badges: [p.badge, p.isCompleted ? undefined : "In progress"].filter(Boolean) as string[],
        links: [
            ...(p.liveLink ? [{ label: "Open live", href: p.liveLink, icon: "live" as const }] : []),
            ...(p.gitHub ? [{ label: "View code", href: p.gitHub, icon: "code" as const }] : []),
        ],
    },
});

const hasTag = (p: Projects, tag: Tag) =>
    tag === "AI" ? p.category === "AI Products"
        : tag === "Live" ? !!p.liveLink && p.isCompleted
            : tag === "In progress" ? !p.isCompleted
                : !!p.gitHub;

function itemsFor(loc: Location): Item[] {
    switch (loc.id) {
        case "featured":
            return projects.slice(0, 6).map(projectFile);
        case "projects":
            return (Object.keys(CATEGORY_LABEL) as ProjectCategory[])
                .map((category) => ({ category, count: projects.filter((p) => p.category === category).length }))
                .filter((c) => c.count > 0)
                .map(({ category, count }) => ({
                    id: category,
                    name: CATEGORY_LABEL[category],
                    kind: "folder",
                    meta: `${count} items`,
                    open: { id: "category", category },
                }));
        case "category":
            return projects.filter((p) => p.category === loc.category).map(projectFile);
        case "tag":
            return projects.filter((p) => hasTag(p, loc.tag)).map(projectFile);
        case "blogs":
            return blogs.map((b) => ({
                id: b.slug,
                name: b.frontmatter.title,
                kind: "file",
                image: b.frontmatter.image,
                meta: new Date(b.frontmatter.date).toLocaleDateString("en-US", { month: "short", year: "numeric" }),
                preview: {
                    title: b.frontmatter.title,
                    image: b.frontmatter.image,
                    subtitle: b.frontmatter.date,
                    body: [b.frontmatter.description],
                    links: [{ label: "Read article", href: b.slug, icon: "live" }],
                },
            }));
        case "work":
            return experiences.map((e) => ({
                id: e.company,
                name: e.company,
                kind: "file",
                image: e.image,
                meta: `${e.startDate} – ${e.endDate}`,
                preview: {
                    title: e.company,
                    image: e.image,
                    subtitle: `${e.position} · ${e.startDate} – ${e.endDate}`,
                    body: e.description.map((d) => d.replace(/\*/g, "")),
                    badges: e.technologies.map((t) => t.name),
                    links: e.website ? [{ label: "Company website", href: e.website, icon: "live" }] : [],
                },
            }));
        case "resume":
            return [{
                id: "resume",
                name: "resume.pdf",
                kind: "file",
                meta: "PDF",
                preview: {
                    title: "resume.pdf",
                    subtitle: "Nishul Dhakar · Resume",
                    body: ["My latest resume: experience, projects, skills and education."],
                    links: [{ label: "Open resume", href: "/resume", icon: "live" }],
                },
            }];
    }
}

function titleFor(loc: Location): string {
    if (loc.id === "category") return CATEGORY_LABEL[loc.category];
    if (loc.id === "tag") return loc.tag;
    return { featured: "Featured", projects: "Projects", blogs: "Blogs", work: "Experience", resume: "Resume" }[loc.id];
}

const SIDEBAR: { loc: Location; label: string; icon: React.ReactNode }[] = [
    { loc: { id: "featured" }, label: "Featured", icon: <Star className="size-4" /> },
    { loc: { id: "projects" }, label: "Projects", icon: <Folder className="size-4" /> },
    { loc: { id: "blogs" }, label: "Blogs", icon: <PenLine className="size-4" /> },
    { loc: { id: "work" }, label: "Experience", icon: <Briefcase className="size-4" /> },
    { loc: { id: "resume" }, label: "Resume", icon: <FileText className="size-4" /> },
];

const same = (a: Location, b: Location) => JSON.stringify(a) === JSON.stringify(b);

/* ── component ────────────────────────────────────── */

export default function Finder() {
    const [open, setOpen] = useState(false);
    const [history, setHistory] = useState<Location[]>([{ id: "featured" }]);
    const [view, setView] = useState<"grid" | "list">("grid");
    const [selected, setSelected] = useState<Item | null>(null);
    const closeRef = useRef<HTMLButtonElement>(null);
    const lenis = useLenis();

    const loc = history[history.length - 1];
    const items = itemsFor(loc);

    const go = (next: Location, reset = false) => {
        setSelected(null);
        setHistory((h) => (reset ? [next] : [...h, next]));
    };
    const back = () => {
        setSelected(null);
        setHistory((h) => (h.length > 1 ? h.slice(0, -1) : h));
    };

    // lock page scroll + Esc to close
    useEffect(() => {
        if (!open) return;
        lenis?.stop();
        document.body.style.overflow = "hidden";
        closeRef.current?.focus();
        const onKey = (e: KeyboardEvent) => {
            if (e.key !== "Escape") return;
            if (selected) setSelected(null);
            else setOpen(false);
        };
        window.addEventListener("keydown", onKey);
        return () => {
            lenis?.start();
            document.body.style.overflow = "";
            window.removeEventListener("keydown", onKey);
        };
    }, [open, selected, lenis]);

    const activate = (item: Item) => (item.kind === "folder" && item.open ? go(item.open) : setSelected(item));

    return (
        <>
            <button
                onClick={() => setOpen(true)}
                className="group inline-flex items-center gap-2 rounded-xl border border-border/80 bg-background px-5 py-2.5 text-sm font-medium shadow-xs transition hover:shadow-lg hover:border-foreground/30"
            >
                <FolderOpen className="size-4 transition-transform group-hover:-rotate-6" />
                Explore more
            </button>

            {typeof document !== "undefined" && createPortal(<AnimatePresence>
                {open && (
                    <motion.div
                        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/30 backdrop-blur-md sm:p-6"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setOpen(false)}
                    >
                        <motion.div
                            role="dialog"
                            aria-modal="true"
                            aria-label="Explore portfolio"
                            onClick={(e) => e.stopPropagation()}
                            initial={{ opacity: 0, scale: 0.94, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.96, y: 10 }}
                            transition={{ type: "spring", stiffness: 380, damping: 32 }}
                            className="relative flex h-full w-full max-w-5xl flex-col overflow-hidden border-border/60 bg-background/95 shadow-2xl backdrop-blur-2xl sm:h-[78vh] sm:rounded-2xl sm:border"
                        >
                            {/* Title bar */}
                            <div className="flex items-center gap-3 border-b border-border/60 px-4 py-3">
                                <div className="flex items-center gap-2">
                                    <button
                                        ref={closeRef}
                                        onClick={() => setOpen(false)}
                                        aria-label="Close"
                                        className="group grid size-3.5 place-items-center rounded-full bg-[#ff5f57] outline-offset-2"
                                    >
                                        <X className="size-2.5 text-black/60 opacity-0 group-hover:opacity-100" />
                                    </button>
                                    <span className="size-3.5 rounded-full bg-[#febc2e]" />
                                    <span className="size-3.5 rounded-full bg-[#28c840]" />
                                </div>
                                <button
                                    onClick={back}
                                    disabled={history.length < 2}
                                    aria-label="Back"
                                    className="rounded-md p-1 text-muted-foreground hover:bg-accent disabled:opacity-30"
                                >
                                    <ChevronLeft className="size-4" />
                                </button>
                                <h2 className="truncate font-space-grotesk text-sm font-semibold">{titleFor(loc)}</h2>
                                <div className="ml-auto flex rounded-lg border border-border/60 p-0.5">
                                    {(["grid", "list"] as const).map((v) => (
                                        <button
                                            key={v}
                                            onClick={() => setView(v)}
                                            aria-label={`${v} view`}
                                            aria-pressed={view === v}
                                            className={cn("rounded-md p-1.5 text-muted-foreground", view === v && "bg-accent text-foreground")}
                                        >
                                            {v === "grid" ? <LayoutGrid className="size-3.5" /> : <List className="size-3.5" />}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="flex min-h-0 flex-1 flex-col sm:flex-row">
                                {/* Sidebar (horizontal tabs on mobile) */}
                                <nav className="flex shrink-0 gap-1 overflow-x-auto border-b border-border/60 p-2 sm:w-48 sm:flex-col sm:overflow-y-auto sm:border-b-0 sm:border-r sm:p-3" data-lenis-prevent>
                                    <p className="hidden px-2 pb-1 text-[11px] font-medium text-muted-foreground sm:block">Favourites</p>
                                    {SIDEBAR.map((s) => (
                                        <SideButton key={s.label} active={same(history[0], s.loc)} onClick={() => go(s.loc, true)}>
                                            {s.icon}{s.label}
                                        </SideButton>
                                    ))}
                                    <p className="hidden px-2 pb-1 pt-4 text-[11px] font-medium text-muted-foreground sm:block">Pages</p>
                                    <SideLink href="/books"><BookOpen className="size-4" />Books</SideLink>
                                    <SideLink href="/movies"><Clapperboard className="size-4" />Movies</SideLink>
                                    <SideLink href="/favourite"><Heart className="size-4" />Favourites</SideLink>
                                    <p className="hidden px-2 pb-1 pt-4 text-[11px] font-medium text-muted-foreground sm:block">Tags</p>
                                    {TAGS.map(({ tag, color }) => (
                                        <SideButton key={tag} active={same(history[0], { id: "tag", tag })} onClick={() => go({ id: "tag", tag }, true)}>
                                            <span className={cn("size-2.5 rounded-full", color)} />{tag}
                                        </SideButton>
                                    ))}
                                </nav>

                                {/* Content */}
                                <div className="min-h-0 min-w-0 flex-1 overflow-y-auto p-4 sm:p-6" data-lenis-prevent onClick={() => setSelected(null)}>
                                    {view === "grid" ? (
                                        <div className="grid grid-cols-[repeat(auto-fill,minmax(7.5rem,1fr))] gap-4">
                                            {items.map((item) => (
                                                <button
                                                    key={item.id}
                                                    onClick={(e) => { e.stopPropagation(); activate(item); }}
                                                    className={cn(
                                                        "flex flex-col items-center gap-2 rounded-xl p-3 text-center transition hover:bg-accent/60",
                                                        selected?.id === item.id && "bg-accent",
                                                    )}
                                                >
                                                    <Icon item={item} size="lg" />
                                                    <span className="line-clamp-2 text-xs font-medium sm:text-sm">{item.name}</span>
                                                    {item.meta && <span className="-mt-1 text-[11px] text-muted-foreground">{item.meta}</span>}
                                                </button>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="flex flex-col">
                                            <div className="grid grid-cols-[1fr_auto] border-b border-border/60 px-3 pb-2 text-[11px] font-medium text-muted-foreground">
                                                <span>Name</span><span>Info</span>
                                            </div>
                                            {items.map((item, i) => (
                                                <button
                                                    key={item.id}
                                                    onClick={(e) => { e.stopPropagation(); activate(item); }}
                                                    className={cn(
                                                        "grid grid-cols-[1fr_auto] items-center gap-3 rounded-lg px-3 py-2 text-left text-sm hover:bg-accent/60",
                                                        i % 2 && "bg-foreground/[0.02]",
                                                        selected?.id === item.id && "bg-accent",
                                                    )}
                                                >
                                                    <span className="flex min-w-0 items-center gap-3">
                                                        <Icon item={item} size="sm" />
                                                        <span className="truncate">{item.name}</span>
                                                    </span>
                                                    <span className="text-xs text-muted-foreground">{item.meta}</span>
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                {/* Preview panel */}
                                <AnimatePresence>
                                    {selected?.preview && (
                                        <motion.aside
                                            key="preview"
                                            initial={{ opacity: 0, x: 24 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: 24 }}
                                            transition={{ duration: 0.2 }}
                                            data-lenis-prevent
                                            className="absolute inset-x-0 bottom-0 max-h-[70%] overflow-y-auto rounded-t-2xl border-t border-border/60 bg-background p-5 shadow-2xl sm:static sm:max-h-none sm:w-80 sm:shrink-0 sm:rounded-none sm:border-l sm:border-t-0 sm:shadow-none"
                                        >
                                            <PreviewPanel key={selected.id} preview={selected.preview} onClose={() => setSelected(null)} />
                                        </motion.aside>
                                    )}
                                </AnimatePresence>
                            </div>

                            {/* Status bar */}
                            <div className="flex items-center justify-between border-t border-border/60 px-4 py-2 text-[11px] text-muted-foreground">
                                <span className="truncate">nishul › {history.map(titleFor).join(" › ")}</span>
                                <span>{items.length} items</span>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>, document.body)}
        </>
    );
}

/* ── small pieces ─────────────────────────────────── */

const sideClass = (active: boolean) =>
    cn(
        "flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-sm text-foreground/80 transition hover:bg-accent/60",
        active && "bg-accent text-foreground font-medium",
    );

function SideButton({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
    return <button onClick={onClick} className={sideClass(active)}>{children}</button>;
}

function SideLink({ href, children }: { href: string; children: React.ReactNode }) {
    return <Link href={href} className={sideClass(false)}>{children}</Link>;
}

function Icon({ item, size }: { item: Item; size: "lg" | "sm" }) {
    const box = size === "lg" ? "size-20 sm:size-24" : "size-8";
    if (item.kind === "folder")
        return <Folder className={cn(box, "fill-sky-400/80 text-sky-500 stroke-[1.25]")} />;
    if (!item.image)
        return <FileText className={cn(box, "text-muted-foreground stroke-[1.25]")} />;
    return (
        <span className={cn("relative block overflow-hidden rounded-lg border border-border/60 bg-muted shadow-sm", box)}>
            <Image src={item.image} alt="" fill sizes="96px" className="object-cover" />
        </span>
    );
}

function PreviewPanel({ preview, onClose }: { preview: Preview; onClose: () => void }) {
    return (
        <div className="flex flex-col gap-4">
            <div className="flex items-start justify-between gap-2">
                <div>
                    <h3 className="font-space-grotesk text-lg font-semibold leading-tight">{preview.title}</h3>
                    {preview.subtitle && <p className="mt-1 text-xs text-muted-foreground">{preview.subtitle}</p>}
                </div>
                <button onClick={onClose} aria-label="Close preview" className="rounded-md p-1 text-muted-foreground hover:bg-accent">
                    <X className="size-4" />
                </button>
            </div>
            {preview.image && (
                <div className="relative aspect-video overflow-hidden rounded-xl border border-border/60">
                    <Image src={preview.image} alt={preview.title} fill sizes="320px" className="object-cover" />
                </div>
            )}
            <div className="flex flex-col gap-2 text-sm leading-relaxed text-foreground/80">
                {preview.body.map((b) => <p key={b}>{b}</p>)}
            </div>
            {!!preview.badges?.length && (
                <div className="flex flex-wrap gap-1.5">
                    {preview.badges.map((b) => (
                        <span key={b} className="rounded-full border border-border/60 px-2.5 py-0.5 text-[11px] text-muted-foreground">{b}</span>
                    ))}
                </div>
            )}
            <div className="flex flex-wrap gap-2">
                {preview.links.map((l) => (
                    <a
                        key={l.href}
                        href={l.href}
                        target={l.href.startsWith("/") ? undefined : "_blank"}
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-border/80 px-3 py-1.5 text-xs font-medium transition hover:bg-foreground hover:text-background"
                    >
                        {l.icon === "code" ? <GithubIcon size={14} /> : <ArrowUpRight className="size-3.5" />}
                        {l.label}
                    </a>
                ))}
            </div>
        </div>
    );
}
