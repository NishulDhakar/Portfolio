"use client";

import { useState } from "react";
import Container from "@/components/common/Container";
import { Separator } from "@/components/ui/separator";
import { type Projects, type ProjectCategory, projects } from "@/config/Projects";
import { ProjectCard } from "@/components/Projects/ProjectCard";

type FilterValue = ProjectCategory | "all";

const categories: { label: string; value: FilterValue }[] = [
    { label: "All", value: "all" },
    { label: "Designs", value: "design" },
    { label: "Products", value: "product" },
     { label: "AI Products", value: "AI Products" },
    { label: "Mobile", value: "mobile" },
    { label: "Telegram Bots", value: "telegram" },
];

export default function ProjectsPage() {
    const [activeCategory, setActiveCategory] = useState<FilterValue>("all");

    const filteredProjects =
        activeCategory === "all"
            ? projects
            : projects.filter((p) => p.category === activeCategory);

    function getCount(value: FilterValue) {
        if (value === "all") return projects.length;
        return projects.filter((p) => p.category === value).length;
    }

    return (
        <Container className="py-12 sm:py-16 px-4 sm:px-2 bg-background/65">
            <div className="space-y-6 sm:space-y-8">
                {/* Header */}
                <div className="space-y-3 text-center">
                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
                        Projects
                    </h1>
                    <p className="text-muted-foreground mx-auto max-w-2xl text-base sm:text-lg">
                        My projects and work across different technologies and domains.
                    </p>
                </div>

                <Separator />

                {/* Category Filter Tabs — 3-col grid on mobile, single row on sm+ */}
                <div className="w-full">
                    {/* Mobile: 3-column grid */}
                    <div className="grid grid-cols-3 gap-2 sm:hidden">
                        {categories.map((cat) => {
                            const isActive = activeCategory === cat.value;
                            const count = getCount(cat.value);
                            return (
                                <button
                                    key={cat.value}
                                    onClick={() => setActiveCategory(cat.value)}
                                    className={`
                                        flex flex-col items-center justify-center gap-0.5 px-2 py-2 rounded-xl text-xs font-medium transition-all duration-300 cursor-pointer border
                                        ${
                                            isActive
                                                ? "bg-foreground text-background shadow-lg border-transparent"
                                                : "text-muted-foreground border-black/10 dark:border-white/10 bg-white/60 dark:bg-white/[0.03] hover:text-foreground hover:bg-black/5 dark:hover:bg-white/5"
                                        }
                                    `}
                                >
                                    <span className="truncate w-full text-center leading-tight">{cat.label}</span>
                                    <span className={`text-[10px] tabular-nums ${isActive ? "text-background/60" : "text-muted-foreground/50"}`}>
                                        {count}
                                    </span>
                                </button>
                            );
                        })}
                    </div>

                    {/* sm+: single pill row */}
                    <div className="hidden sm:flex items-center justify-center">
                        <div className="inline-flex items-center gap-1 rounded-full border border-black/10 dark:border-white/10 bg-white/60 dark:bg-white/[0.03] backdrop-blur-sm p-1.5">
                            {categories.map((cat) => {
                                const isActive = activeCategory === cat.value;
                                const count = getCount(cat.value);
                                return (
                                    <button
                                        key={cat.value}
                                        onClick={() => setActiveCategory(cat.value)}
                                        className={`
                                            relative whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 cursor-pointer
                                            ${
                                                isActive
                                                    ? "bg-foreground text-background shadow-lg"
                                                    : "text-muted-foreground hover:text-foreground hover:bg-black/5 dark:hover:bg-white/5"
                                            }
                                        `}
                                    >
                                        {cat.label}
                                        <span className={`ml-1.5 text-xs tabular-nums transition-colors duration-300 ${isActive ? "text-background/60" : "text-muted-foreground/50"}`}>
                                            {count}
                                        </span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* Projects */}
                <div className="space-y-4 sm:space-y-6">
                    <div className="flex items-center justify-between flex-wrap gap-2">
                        <h2 className="text-xl sm:text-2xl font-semibold">
                            {activeCategory === "all"
                                ? "All Projects"
                                : `${categories.find((c) => c.value === activeCategory)?.label}`}
                            {filteredProjects.length > 0 && (
                                <span className="text-muted-foreground ml-2 text-sm font-normal">
                                    ({filteredProjects.length}{' '}
                                    {filteredProjects.length === 1 ? 'project' : 'projects'})
                                </span>
                            )}
                        </h2>
                    </div>

                    {filteredProjects.length === 0 ? (
                        <div className="flex flex-col items-center justify-center py-20 text-center">
                            <div className="text-4xl mb-3">🔍</div>
                            <p className="text-muted-foreground text-sm">
                                No projects found in this category.
                            </p>
                        </div>
                    ) : (
                        <div className="mt-2 sm:mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                            {filteredProjects.map((project: Projects) => (
                                <ProjectCard key={project.name} project={project} />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </Container>
    );
}