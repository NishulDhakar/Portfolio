"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useTheme } from "next-themes";
import { motion } from "framer-motion";
import { Tooltip } from "react-tooltip";

import { githubConfig } from "@/config/Github";
import { GithubIcon } from "@/components/svgs/GitHub";
import { Button } from "@/components/ui/button";

import "react-calendar-heatmap/dist/styles.css";
import Container from "../common/Container";
// import "@/styles/github-calendar.css"; // We will inject styles via globals or module

// Dynamically import CalendarHeatmap to avoid SSR issues
const CalendarHeatmap = dynamic(() => import("react-calendar-heatmap"), {
    ssr: false,
});

type ContributionItem = {
    date: string;
    count: number;
};

export default function Github() {
    const { theme } = useTheme();

    const [data, setData] = useState<ContributionItem[] | null>(null);
    const [error, setError] = useState(false);

    // Fetch data
    useEffect(() => {
        const controller = new AbortController();

        const fetchData = async () => {
            try {
                // Using a proxy or direct API? Assuming the config URL returns the structure
                const res = await fetch(
                    // Assuming this API returns the structure { contributions: [ [ { date, contributionCount } ] ] }
                    // If using github-contributions-api.deno.dev, it might need slight adjustment
                    `${githubConfig.apiUrl}/${githubConfig.username}.json?from=2025-01-01&to=2025-12-31`,
                    { signal: controller.signal, cache: "force-cache" }
                );

                if (!res.ok) throw new Error("Failed to fetch GitHub data");

                const json = await res.json();

                // Flatten the contribution calendar (it's usually nested by weeks)
                // Adjust based on actual API response structure. 
                // Example structure from some APIs: { total: number, contributions: [[Day, Day...], [Day...]] }

                // Let's assume the API returns a flat list or we flatten it.
                // If using https://github-contributions-api.deno.dev/{username}.json:
                // Response: { totalContributions: 1234, contributions: [ [ { date: "2024-01-01", contributionCount: 5, ... } ] ] }

                const flattened = json.contributions.flat().map((day: any) => ({
                    date: day.date,
                    count: day.contributionCount,
                }));

                setData(flattened);
            } catch (e) {
                if ((e as Error).name !== 'AbortError') {
                    console.error(e);
                    setError(true);
                }
            }
        };

        fetchData();

        return () => controller.abort();
    }, []);

    // Calculate total for 2025
    const total2025 = useMemo(() => {
        if (!data) return 0;
        return data.reduce((acc, curr) => {
            const year = new Date(curr.date).getFullYear();
            return year === 2025 ? acc + curr.count : acc;
        }, 0);
    }, [data]);

    // Define range for 2025
    const startDate = new Date("2024-12-31"); // Start just before to show full year correctly
    const endDate = new Date("2025-12-31");

    const loading = !data && !error;

    return (
        <Container className="mt-7 relative z-10 rounded-2xl border p-4 sm:p-8 md-6 pt-8 sm:pt-8 bg-white/60 border-black/8 dark:bg-white/2 dark:border-white/8 opacity-100 transform-none mx-auto max-w-3xl">
            <h1 className="font-space-grotesk text-lg sm:text-xl font-semibold text-foreground">Github Activity</h1>
            {/* Loading State */}
            {loading && (
                <div className="py-16 text-center animate-pulse text-sm text-muted-foreground border rounded-xl">
                    Loading activity...
                </div>
            )}

            {/* Error State */}
            {error && (
                <div className="p-2 text-center border-2 border-dashed rounded-xl bg-destructive/5">
                    <GithubIcon className="w-8 h-8 mx-auto mb-4 text-muted-foreground" />
                    <p className="mb-4 text-sm text-muted-foreground">Unable to load GitHub activity.</p>
                    <Button asChild variant="outline">
                        <Link href={`https://github.com/${githubConfig.username}`} target="_blank">
                            Visit GitHub Profile
                        </Link>
                    </Button>
                </div>
            )}

            {/* Calendar */}
            {!loading && !error && data && (
                <div className="rounded-xl border-none p-6">
                    <div className="github-calendar-wrapper w-full overflow-x-auto pb-2">
                        <div className="min-w-[600px]">
                            {/* @ts-ignore - dynamic import type issue handling */}
                            <CalendarHeatmap
                                startDate={startDate}
                                endDate={endDate}
                                values={data}
                                classForValue={(value: ContributionItem) => {
                                    if (!value || value.count === 0) return 'color-empty';
                                    if (value.count < 3) return 'color-scale-1';
                                    if (value.count < 6) return 'color-scale-2';
                                    if (value.count < 10) return 'color-scale-3';
                                    return 'color-scale-4';
                                }}
                                tooltipDataAttrs={(value: ContributionItem) => {
                                    if (!value || !value.date) return null;
                                    return {
                                        'data-tooltip-id': 'github-tooltip',
                                        'data-tooltip-content': `${value.count} contributions on ${value.date}`,
                                    };
                                }}
                                showWeekdayLabels={true}
                                gutterSize={3}
                            />
                            <Tooltip id="github-tooltip" className="z-50 !bg-card !text-card-foreground !border !border-border !rounded-md !px-3 !py-1 text-xs shadow-md" />
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-0 pt-4 border-t border-border/50 mt-4">
                        <div className="text-sm text-foreground/80 font-medium">
                            {total2025.toLocaleString()} activities in 2025
                        </div>

                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <span>Less</span>
                            <div className="flex gap-1">
                                <div className="w-3 h-3 rounded-sm bg-[#ebedf0] dark:bg-[#161b22]" /> {/* Empty */}
                                <div className="w-3 h-3 rounded-sm bg-[#9be9a8] dark:bg-[#0e4429]" /> {/* Level 1 */}
                                <div className="w-3 h-3 rounded-sm bg-[#40c463] dark:bg-[#006d32]" /> {/* Level 2 */}
                                <div className="w-3 h-3 rounded-sm bg-[#30a14e] dark:bg-[#26a641]" /> {/* Level 3 */}
                                <div className="w-3 h-3 rounded-sm bg-[#216e39] dark:bg-[#39d353]" /> {/* Level 4 */}
                            </div>
                            <span>More</span>
                        </div>
                    </div>
                </div>
            )}

            {/* Styled JSX for the heatmap colors */}
            <style jsx global>{`
        .react-calendar-heatmap text {
          font-size: 10px;
          fill: var(--muted-foreground);
        }
        
        .react-calendar-heatmap .color-empty { fill: #ebedf0; }
        .react-calendar-heatmap .color-scale-1 { fill: #9be9a8; }
        .react-calendar-heatmap .color-scale-2 { fill: #40c463; }
        .react-calendar-heatmap .color-scale-3 { fill: #30a14e; }
        .react-calendar-heatmap .color-scale-4 { fill: #216e39; }

        .dark .react-calendar-heatmap .color-empty { fill: #161b22; }
        .dark .react-calendar-heatmap .color-scale-1 { fill: #0e4429; }
        .dark .react-calendar-heatmap .color-scale-2 { fill: #006d32; }
        .dark .react-calendar-heatmap .color-scale-3 { fill: #26a641; }
        .dark .react-calendar-heatmap .color-scale-4 { fill: #39d353; }
      `}</style>
        </Container>
    );
}