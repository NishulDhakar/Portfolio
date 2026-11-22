import { generateMetadata as getMetadata } from "@/config/Meta";

export const metadata = getMetadata("/work-experience");

import Container from "@/components/common/Container";
import { ExperienceList } from "@/components/experience/ExperienceList";
import { Separator } from "@/components/ui/separator";
import { experiences } from "@/config/Experience";

export default function WorkExperiencePage() {
    return (
        <Container className="py-16 px-2 bg-background">
            <div className="space-y-8">
                {/* Header */}
                <div className="space-y-4 text-center">
                    <h1 className="text-4xl font-bold tracking-tight lg:text-5xl">
                        Work Experience
                    </h1>
                    <p className="text-muted-foreground mx-auto max-w-2xl text-lg">
                        My work experiences across different companies and roles.
                    </p>
                </div>

                <Separator />

                {/* Work Experiences */}
                <div className="space-y-6">
                    <div className="flex items-center justify-between">
                        <h2 className="text-2xl font-semibold">
                            All Experiences
                            {experiences.length > 0 && (
                                <span className="text-muted-foreground ml-2 text-sm font-normal">
                                    ({experiences.length}{' '}
                                    {experiences.length === 1 ? 'experience' : 'experiences'})
                                </span>
                            )}
                        </h2>
                    </div>

                    <ExperienceList experiences={experiences} />
                </div>
            </div>
        </Container>
    );
}