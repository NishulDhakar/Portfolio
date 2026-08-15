"use client";

import CalendarHeatmap from "react-calendar-heatmap";
import Link from "next/link";
import type { SVGAttributes } from "react";
import { useEffect, useMemo, useState } from "react";
import { Tooltip } from "react-tooltip";

import { githubConfig } from "@/config/Github";
import { GithubIcon } from "@/components/svgs/GitHub";
import { Button } from "@/components/ui/button";

import "react-calendar-heatmap/dist/styles.css";
import Container from "../common/Container";

type ContributionItem = {
    date: string;
    count: number;
};

type CalendarValue = { date: string; count?: number } | undefined;
type TooltipAttrs = Omit<
    SVGAttributes<SVGSVGElement>,
    "key" | "width" | "height" | "x" | "y" | "className" | "onClick" | "onMouseOver" | "onMouseLeave"
>;

const activityYear = new Date().getFullYear();
const startDate = new Date(`${activityYear}-01-01`);
const endDate = new Date(`${activityYear}-12-31`);

function getTooltipAttrs(value: CalendarValue): TooltipAttrs {
    if (!value?.date) return { role: "img" };

    return {
        "data-tooltip-id": "github-tooltip",
        "data-tooltip-content": `${value.count ?? 0} contributions on ${value.date}`,
    } as unknown as TooltipAttrs;
}

export default function Github() {
    const [data, setData] = useState<ContributionItem[] | null>(null);
    const [error, setError] = useState(false);

    // Fetch data
    useEffect(() => {
        const controller = new AbortController();

        const fetchData = async () => {
            try {
                const params = new URLSearchParams({
                    username: githubConfig.username,
                    from: `${activityYear}-01-01`,
                    to: `${activityYear}-12-31`,
                });
                const res = await fetch(`/api/github-contributions?${params}`, {
                    signal: controller.signal,
                });

                if (!res.ok) throw new Error("Failed to fetch GitHub data");

                const json = await res.json();
                setData(json.contributions);
            } catch (e) {
                if ((e as Error).name !== "AbortError") {
                    console.error(e);
                    setError(true);
                }
            }
        };

        fetchData();

        return () => controller.abort();
    }, []);

    const total = useMemo(() => {
        if (!data) return 0;
        return data.reduce((acc, curr) => {
            const year = new Date(curr.date).getFullYear();
            return year === activityYear ? acc + curr.count : acc;
        }, 0);
    }, [data]);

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
                            <CalendarHeatmap
                                startDate={startDate}
                                endDate={endDate}
                                values={data}
                                classForValue={(value) => {
                                    if (!value || value.count === 0) return 'color-empty';
                                    if (value.count < 3) return 'color-scale-1';
                                    if (value.count < 6) return 'color-scale-2';
                                    if (value.count < 10) return 'color-scale-3';
                                    return 'color-scale-4';
                                }}
                                tooltipDataAttrs={getTooltipAttrs}
                                showWeekdayLabels={true}
                                gutterSize={3}
                            />
                            <Tooltip id="github-tooltip" className="z-50 !bg-card !text-card-foreground !border !border-border !rounded-md !px-3 !py-1 text-xs shadow-md" />
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-0 pt-4 border-t border-border/50 mt-4">
                        <div className="text-sm text-foreground/80 font-medium">
                            {total.toLocaleString()} activities in {activityYear}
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
