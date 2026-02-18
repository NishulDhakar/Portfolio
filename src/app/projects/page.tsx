import Container from "@/components/common/Container";
import { Separator } from "@/components/ui/separator";
import { ProjectList } from "@/components/Projects/ProjectGrid";
import { Projects, projects } from "@/config/Projects";
import { ProjectCard } from "@/components/Projects/ProjectCard";

export default function ProjectsPage() {
    return (
        <Container className="py-16 px-2 bg-background">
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

                {/* Projects */}
                <div className="space-y-6">
                    <div className="flex items-center justify-between">
                        <h2 className="text-2xl font-semibold">
                            All Projects
                            {projects.length > 0 && (
                                <span className="text-muted-foreground ml-2 text-sm font-normal">
                                    ({projects.length}{' '}
                                    {projects.length === 1 ? 'project' : 'projects'})
                                </span>
                            )}
                        </h2>
                    </div>

                         <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-5">
                                   {projects.map((project: Projects) => (
                                       <ProjectCard key={project.name} project={project} />
                                   ))}
                               </div>
                </div>
            </div>
        </Container>
    );
}