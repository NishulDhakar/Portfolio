"use client";

import { useState } from "react";
import { projects } from "@/config/Projects";
import { ProjectCard } from "@/components/Projects/ProjectCard";
import { ProjectWireframeCard } from "@/components/Projects/ProjectWireframeCard";

export default function ProjectsPage() {
    const [isWireframe] = useState(false);
    return (
        <div className={`relative w-full min-h-screen transition-all duration-500 ${
            isWireframe ? "bg-sketchy-grid text-foreground font-wireframe dark:[--color-border-grid:rgba(255,255,255,0.06)]" : "bg-transparent text-foreground"
        }`}>
            <div className="container mx-auto max-w-6xl py-12 sm:py-16 px-4 sm:px-6">
                <div className="space-y-8">
                    {/* Header and Toggle Block */}
                    <div className="flex flex-col md:flex-row justify-between items-center gap-6 border-b border-dashed border-foreground/10 pb-8">
                        <div className="space-y-3 text-center md:text-left">
                            <h1 className={`text-4xl sm:text-5xl font-extrabold tracking-tight transition-all duration-300 ${
                                isWireframe ? "font-wireframe text-foreground lowercase" : ""
                            }`}>
                                {isWireframe ? "all projecrts" : "Projects"}
                            </h1>
                            <p className={`max-w-xl text-sm sm:text-base text-muted-foreground transition-all duration-300 ${
                                isWireframe ? "font-wireframe text-foreground/80" : ""
                            }`}>
                                {isWireframe 
                                    ? "[ wireframe / mockup targeting view active ]" 
                                    : "My projects and work across different technologies and domains."}
                            </p>
                        </div>

                        {/* Wireframe View Toggle */}
                        {/* <button
                            onClick={() => setIsWireframe(!isWireframe)}
                            className={`flex items-center gap-3 px-4 py-2 cursor-pointer transition-all duration-300 ${
                                isWireframe 
                                    ? "border-sketchy-lg bg-amber-100 dark:bg-amber-950/20 text-foreground font-wireframe text-sm font-bold" 
                                    : "rounded-full border border-black/10 dark:border-white/10 bg-white/60 dark:bg-white/[0.03] text-sm font-medium hover:bg-black/5 dark:hover:bg-white/5 shadow-sm"
                            }`}
                        >
                            <span>{isWireframe ? "Standard Mode" : "Wireframe Mode"}</span>
                            <div className={`relative w-8 h-4 rounded-full transition-colors duration-300 ${
                                isWireframe ? "border border-foreground bg-foreground/10" : "bg-black/15 dark:bg-white/15"
                            }`}>
                                <span className={`absolute top-0.5 left-0.5 w-3 h-3 rounded-full transition-transform duration-300 ${
                                    isWireframe ? "translate-x-4 bg-foreground" : "bg-muted-foreground"
                                }`} />
                            </div>
                        </button> */}
                    </div>

                    {/* All projects in one mixed list, in config order */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {projects.map((project) => (
                            isWireframe ? (
                                <ProjectWireframeCard key={project.name} project={project} />
                            ) : (
                                <ProjectCard key={project.name} project={project} />
                            )
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}