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
        <Container className="py-16 px-2 bg-background/65">
            <div className="space-y-8">
                {/* Header */}
                <div className="space-y-4 text-center">
                    <h1 className="text-4xl font-bold tracking-tight lg:text-5xl">
                        Projects
                    </h1>
                    <p className="text-muted-foreground mx-auto max-w-2xl text-lg">
                        My projects and work across different technologies and domains.
                    </p>
                </div>

                <Separator />

                {/* Category Filter Tabs */}
                <div className="flex items-center justify-center">
                    <div className="inline-flex items-center gap-1 rounded-full border border-black/10 dark:border-white/10 bg-white/60 dark:bg-white/3 backdrop-blur-sm p-1.5">
                        {categories.map((cat) => {
                            const isActive = activeCategory === cat.value;
                            const count = getCount(cat.value);

                            return (
                                <button
                                    key={cat.value}
                                    onClick={() => setActiveCategory(cat.value)}
                                    className={`
                                        relative px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 cursor-pointer
                                        ${
                                            isActive
                                                ? "bg-foreground text-background shadow-lg"
                                                : "text-muted-foreground hover:text-foreground hover:bg-black/5 dark:hover:bg-white/5"
                                        }
                                    `}
                                >
                                    {cat.label}
                                    <span
                                        className={`
                                            ml-1.5 text-xs tabular-nums transition-colors duration-300
                                            ${isActive ? "text-background/60" : "text-muted-foreground/50"}
                                        `}
                                    >
                                        {count}
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Projects */}
                <div className="space-y-6">
                    <div className="flex items-center justify-between">
                        <h2 className="text-2xl font-semibold">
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
                        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-5">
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