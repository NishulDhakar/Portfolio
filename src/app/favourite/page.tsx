import { generateMetadata as getMetadata } from "@/config/Meta";

export const metadata = getMetadata("/favourite");

import Container from "@/components/common/Container";
import { Separator } from "@/components/ui/separator";

const favourites = [
    {
        category: "Tools",
        items: [
            { name: "VS Code", description: "Primary code editor with extensive extension ecosystem." },
            { name: "Cursor", description: "AI-powered code editor for faster development." },
            { name: "Figma", description: "Collaborative design tool for UI/UX." },
            { name: "Notion", description: "All-in-one workspace for notes, docs, and planning." },
        ],
    },
    {
        category: "Tech Stack",
        items: [
            { name: "Next.js", description: "Full-stack React framework for production apps." },
            { name: "TypeScript", description: "Type-safe JavaScript for scalable codebases." },
            { name: "Tailwind CSS", description: "Utility-first CSS framework for rapid UI development." },
            { name: "MongoDB", description: "Flexible NoSQL database for modern applications." },
        ],
    },
    {
        category: "Daily Drivers",
        items: [
            { name: "Spotify", description: "Music streaming — lo-fi beats & Bollywood for coding." },
            { name: "GitHub", description: "Version control and open source collaboration." },
            { name: "ChatGPT", description: "AI assistant for brainstorming and problem solving." },
            { name: "Telegram", description: "Fast messaging and community engagement." },
        ],
    },
];

export default function FavouritePage() {
    return (
        <Container className="py-16 px-2 bg-background/65">
            <div className="space-y-8">
                {/* Header */}
                <div className="space-y-4 text-center">
                    <h1 className="text-4xl font-bold tracking-tight lg:text-5xl">
                        Favourites
                    </h1>
                    <p className="text-muted-foreground mx-auto max-w-2xl text-lg">
                        Tools, tech, and things I use and love every day.
                    </p>
                </div>

                <Separator />

                {/* Favourite sections */}
                <div className="mx-auto max-w-2xl space-y-8">
                    {favourites.map((section) => (
                        <div key={section.category} className="space-y-4">
                            <h2 className="font-space-grotesk text-xl font-semibold text-foreground">
                                {section.category}
                            </h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {section.items.map((item) => (
                                    <div
                                        key={item.name}
                                        className="rounded-2xl border border-border/50 bg-white/60 p-4 transition-all duration-300 hover:border-border hover:shadow-sm dark:bg-white/2 dark:border-white/8 dark:hover:border-white/16"
                                    >
                                        <h3 className="font-space-grotesk text-sm font-semibold text-foreground mb-1">
                                            {item.name}
                                        </h3>
                                        <p className="text-xs text-foreground/70 leading-relaxed">
                                            {item.description}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </Container>
    );
}
