import React from "react";
import { type Education, educations } from "@/config/Education";
import Container from "@/components/common/Container";

export default function Education() {
    return (
        <Container className="mt-7 relative z-10 rounded-2xl border p-4 sm:p-8 md-6 pt-8 sm:pt-8 bg-white/60 border-black/8 dark:bg-white/2 dark:border-white/8 opacity-100 transform-none mx-auto max-w-3xl">
            <h1 className="font-space-grotesk text-lg sm:text-xl font-semibold text-foreground">Education</h1>
            <div className="mt-4 flex flex-col gap-6">
                {educations.map((edu: Education) => (
                    <div key={edu.institution} className="flex flex-col gap-1">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                            <h2 className="font-space-grotesk text-sm sm:text-base font-medium text-foreground">
                                {edu.institution}
                            </h2>
                            <span className="text-xs sm:text-sm text-muted-foreground whitespace-nowrap">
                                {edu.startDate} – {edu.endDate}
                            </span>
                        </div>
                        <p className="text-xs sm:text-sm text-foreground/70">{edu.degree}</p>
                        <p className="text-xs sm:text-sm text-muted-foreground">{edu.location}</p>
                    </div>
                ))}
            </div>
        </Container>
    );
}
