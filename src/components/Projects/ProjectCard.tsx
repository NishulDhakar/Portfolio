import { type Projects } from "@/config/Projects";
import Link from "next/link";
import Image from "next/image";

import { LinkIcon } from "../svgs/Link";
import { GithubIcon } from "../svgs/GitHub";
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip";

interface ProjectCardProps {
  project: Projects;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="group relative flex flex-col overflow-hidden rounded-xl border border-black/5 dark:border-white/10 bg-white/60 dark:bg-white/[0.03] backdrop-blur-sm transition-all duration-300 hover:shadow-xl">

      {/* Image */}
      <div className="relative h-48 w-full overflow-hidden">
        <Image
          src={project.image}
          alt={project.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {!project.isCompleted && (
          <div className="absolute top-3 left-3 flex items-center gap-2 rounded-full bg-yellow-500/90 text-black text-xs font-medium px-3 py-1 shadow">
            <span className="size-2 rounded-full bg-black animate-pulse" />
            In Progress
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col gap-4 p-5">

        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-semibold tracking-tight text-foreground">
            {project.name}
          </h3>

          <div className="flex gap-2">
            {project.liveLink && (
              <Link
                href={project.liveLink}
                target="_blank"
                className="flex items-center gap-1 rounded-full border border-black/10 dark:border-white/10 bg-white/70 dark:bg-white/5 px-3 py-1 text-xs text-muted-foreground transition hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black"
              >
                <LinkIcon size={14} />
                Live
              </Link>
            )}

            {project.gitHub && (
              <Link
                href={project.gitHub}
                target="_blank"
                className="flex items-center gap-1 rounded-full border border-black/10 dark:border-white/10 bg-white/70 dark:bg-white/5 px-3 py-1 text-xs text-muted-foreground transition hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black"
              >
                <GithubIcon size={14} />
                Code
              </Link>
            )}
          </div>
        </div>

        {/* Description */}
        <p className="text-sm leading-relaxed text-muted-foreground line-clamp-3">
          {project.description}
        </p>

        {/* Technologies */}
        <div className="flex flex-wrap gap-3 pt-2 border-t border-black/5 dark:border-white/5">
          {project.technologies.map((technology, index) => (
            <Tooltip key={index}>
              <TooltipTrigger asChild>
                <div className="flex items-center justify-center size-6 mt-2 rounded-lg bg-white/70 dark:bg-white/5 border border-black/5 dark:border-white/10 transition hover:scale-110 hover:shadow-md cursor-pointer">
                  {technology.icon}
                </div>
              </TooltipTrigger>
              <TooltipContent>
                {technology.name}
              </TooltipContent>
            </Tooltip>
          ))}
        </div>

      </div>
    </div>
  );
}
