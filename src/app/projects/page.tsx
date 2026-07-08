"use client";

import { useState, useEffect } from "react";
import { projects } from "@/config/Projects";
import { ProjectCard } from "@/components/Projects/ProjectCard";
import { ProjectWireframeCard } from "@/components/Projects/ProjectWireframeCard";

// Grouping logic based on target categories
const workingOn = projects.filter((p) => !p.isCompleted);
const products = projects.filter(
    (p) => p.isCompleted && (p.category === "product" || p.category === "AI Products")
);
const designs = projects.filter((p) => p.isCompleted && p.category === "design");
const mobile = projects.filter((p) => p.isCompleted && p.category === "mobile");
const telegram = projects.filter((p) => p.isCompleted && p.category === "telegram");
const funProjects = projects.filter((p) => p.isCompleted && p.category === "fun-projects");

const sections = [
    { id: "working-on", label: "Working on", items: workingOn },
    { id: "products", label: "Products", items: products },
    { id: "designs", label: "Design & Landing Pages", items: designs },
    { id: "telegram", label: "Telegram Bots", items: telegram },
    { id: "fun-projects", label: "Fun Projects", items: funProjects },
    { id: "mobile", label: "Mobile", items: mobile },
];

export default function ProjectsPage() {
    const [isWireframe, setIsWireframe] = useState(false);
    const [activeSection, setActiveSection] = useState("working-on");

    // Track active section on scroll to highlight in sidebar
    useEffect(() => {
        const handleScroll = () => {
            const scrollPosition = window.scrollY + 180;
            for (const section of sections) {
                const el = document.getElementById(section.id);
                if (el) {
                    const top = el.offsetTop;
                    const height = el.offsetHeight;
                    if (scrollPosition >= top && scrollPosition < top + height) {
                        setActiveSection(section.id);
                        break;
                    }
                }
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const scrollToSection = (id: string) => {
        const el = document.getElementById(id);
        if (el) {
            const offset = 100; // offset for sticky header/navbar
            const bodyRect = document.body.getBoundingClientRect().top;
            const elementRect = el.getBoundingClientRect().top;
            const elementPosition = elementRect - bodyRect;
            const offsetPosition = elementPosition - offset;

            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth"
            });
            setActiveSection(id);
        }
    };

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

                    {/* Layout with sticky sidebar outline and main grid */}
                    <div className="flex flex-col lg:flex-row gap-8 items-start">
                        {/* Main Grid Content */}
                        <div className="flex-1 w-full space-y-12 sm:space-y-16">
                            {sections.map((section) => (
                                <section
                                    key={section.id}
                                    id={section.id}
                                    className="scroll-mt-28 space-y-4 sm:space-y-6"
                                >
                                    <div className="flex items-center gap-4">
                                        <h2 className={`text-xl sm:text-2xl font-bold tracking-tight text-foreground transition-all duration-300 ${
                                            isWireframe ? "font-wireframe border-b border-dashed border-foreground/45 pb-1 lowercase" : ""
                                        }`}>
                                            {isWireframe ? `## ${section.label.toLowerCase()}` : section.label}
                                            <span className={`ml-2 text-xs font-normal text-muted-foreground ${
                                                isWireframe ? "font-wireframe text-foreground/75" : ""
                                            }`}>
                                                ({section.items.length} {section.items.length === 1 ? 'project' : 'projects'})
                                            </span>
                                        </h2>
                                        <div className={`flex-1 border-t border-dashed border-foreground/10 ${isWireframe ? "border-foreground/30" : ""}`} />
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                        {section.items.map((project) => (
                                            isWireframe ? (
                                                <ProjectWireframeCard key={project.name} project={project} />
                                            ) : (
                                                <ProjectCard key={project.name} project={project} />
                                            )
                                        ))}
                                    </div>
                                </section>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}