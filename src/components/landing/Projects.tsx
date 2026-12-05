import React from "react";

import { Button } from "../ui/button";
import Link from "next/link";
// import Finder from "../explore/Finder";
import Container from "@/components/common/Container";
import { type Projects, projects } from "@/config/Projects";
import { ProjectCard } from "../Projects/ProjectCard";

export default function Projects() {
    return (
        <Container className="mt-7 relative z-10 rounded-2xl border p-4 sm:p-8 md-6 pt-8 sm:pt-8 bg-white/60 border-black/8 dark:bg-white/2 dark:border-white/8 opacity-100 transform-none mx-auto max-w-3xl">
            <h1 className="font-space-grotesk text-lg sm:text-xl font-semibold text-foreground">Things I&apos;ve built</h1>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {projects.filter((p) => p.isCompleted).slice(0, 4).map((project: Projects) => (
                    <ProjectCard key={project.name} project={project} />
                ))}
            </div>
            <div className="mt-8 flex justify-center">
                {/* <Finder /> */}
                <Button variant="outline">
                    <Link href="/projects">Explore more</Link>
                </Button>
            </div>
        </Container>
    )
}