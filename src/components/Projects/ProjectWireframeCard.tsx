import { type Projects } from "@/config/Projects";
import Link from "next/link";

interface ProjectWireframeCardProps {
  project: Projects;
}

export function ProjectWireframeCard({ project }: ProjectWireframeCardProps) {
  return (
    <div className="group relative flex flex-col overflow-hidden border-sketchy bg-transparent text-foreground hover:scale-[1.01] transition-transform duration-300">
      
      {/* Sketchy Image Placeholder */}
      <div className="relative h-44 w-full border-b-2 border-foreground/60 overflow-hidden flex items-center justify-center bg-foreground/[0.02]">
        {/* Wireframe Diagonal Lines */}
        <svg className="absolute inset-0 w-full h-full text-foreground/20" preserveAspectRatio="none">
          <line x1="0" y1="0" x2="100%" y2="100%" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />
          <line x1="100%" y1="0" x2="0" y2="100%" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />
        </svg>
        
        <span className="font-wireframe text-xs text-muted-foreground z-10 bg-background px-2 py-0.5 border border-dashed border-foreground/30 rounded">
          [ {project.name} Image ]
        </span>

        {/* In Progress Flag */}
        {!project.isCompleted && (
          <div className="absolute top-2 left-2 border-sketchy-sm bg-amber-200 dark:bg-amber-950 text-foreground px-2 py-0.5 text-[11px] font-bold font-wireframe">
            [ In Progress ]
          </div>
        )}

        {project.badge && (
          <div className="absolute top-0 right-0 w-32 h-32 overflow-hidden pointer-events-none z-10">
            <div className="absolute top-5 -right-10 w-40 rotate-45 bg-yellow-400 text-black text-[10px] font-bold font-wireframe py-0.5 text-center shadow border-y border-dashed border-black/40 flex items-center justify-center gap-1">
              <span className="size-1.5 rounded-full bg-teal-600 animate-pulse" />
              <span>{project.badge}</span>
            </div>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col gap-3 p-4 flex-1">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-base font-bold font-wireframe tracking-tight text-foreground">
            {project.name}
          </h3>

          <div className="flex gap-2">
            {project.liveLink && (
              <Link
                href={project.liveLink}
                target="_blank"
                className="border-sketchy-sm px-2 py-0.5 text-xs text-muted-foreground hover:text-foreground font-wireframe hover:bg-foreground/[0.03] transition-colors"
              >
                * Live
              </Link>
            )}

            {project.gitHub && (
              <Link
                href={project.gitHub}
                target="_blank"
                className="border-sketchy-sm px-2 py-0.5 text-xs text-muted-foreground hover:text-foreground font-wireframe hover:bg-foreground/[0.03] transition-colors"
              >
                &lt;/&gt; Code
              </Link>
            )}
          </div>
        </div>

        {/* Description */}
        <p className="text-xs font-wireframe leading-relaxed text-muted-foreground line-clamp-3 flex-1">
          {project.description}
        </p>

        {/* Tech tags as sketchy boxes */}
        <div className="flex flex-wrap gap-1.5 pt-2 border-t border-dashed border-foreground/20">
          {project.technologies.map((tech, index) => (
            <span
              key={index}
              className="border-sketchy-sm px-1.5 py-0.5 text-[9px] font-wireframe font-bold text-foreground/80"
            >
              #{tech.name.toLowerCase().replace(/\s+/g, '')}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
