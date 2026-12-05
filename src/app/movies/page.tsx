import Container from "@/components/common/Container";
import { movies, type Movie, type MovieStatus } from "@/config/Movies";

const sections: { status: MovieStatus; label: string; icon: string }[] = [
    { status: "watched", label: "Watched", icon: "🎬" },
    { status: "to-watch", label: "To Watch", icon: "🍿" },
];

function MovieCard({ movie, index }: { movie: Movie; index: number }) {
    const watched = movie.status === "watched";
    return (
        <div className="group relative flex aspect-[2/3] w-full flex-col justify-between overflow-hidden rounded-xl border border-border/30 bg-muted/30 p-3 sm:p-4 dark:border-white/8 transition-all duration-300 hover:shadow-lg hover:border-border dark:hover:border-white/20">
            <div className="flex items-center justify-between text-[11px] font-medium text-muted-foreground">
                <span className="tabular-nums">{String(index + 1).padStart(2, "0")}</span>
                <span
                    className={
                        watched
                            ? "rounded-full bg-emerald-500/10 px-2 py-0.5 text-emerald-600 dark:text-emerald-400"
                            : "rounded-full bg-foreground/5 px-2 py-0.5"
                    }
                >
                    {watched ? "Watched" : "To watch"}
                </span>
            </div>
            <div className="space-y-1">
                <h3 className="font-space-grotesk text-base sm:text-lg font-semibold leading-tight text-foreground transition-transform duration-300 group-hover:-translate-y-0.5">
                    {movie.title}
                </h3>
                <p className="text-xs text-muted-foreground">
                    {movie.year} · {movie.director}
                </p>
            </div>
        </div>
    );
}

export default function MoviesPage() {
    return (
        <Container className="py-16 px-4 sm:px-6 bg-background/65">
            <div className="max-w-3xl mx-auto space-y-10">
                <div className="space-y-2">
                    <h1 className="font-space-grotesk text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
                        Movies
                    </h1>
                    <p className="text-muted-foreground text-sm sm:text-base leading-relaxed max-w-xl">
                        Movies on my list, gonna watch or watched. Mostly stories about obsession,
                        craft, and people who refuse to quit.
                    </p>
                </div>

                {sections.map((section) => {
                    const list = movies.filter((m) => m.status === section.status);
                    if (list.length === 0) return null;
                    return (
                        <div key={section.status} className="space-y-4">
                            <div className="flex items-center gap-2">
                                <span className="text-base">{section.icon}</span>
                                <h2 className="font-space-grotesk text-sm sm:text-base font-semibold text-foreground">
                                    {section.label}
                                </h2>
                                <span className="text-xs text-muted-foreground">{list.length}</span>
                            </div>
                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
                                {list.map((movie) => (
                                    <MovieCard key={movie.title} movie={movie} index={movies.indexOf(movie)} />
                                ))}
                            </div>
                        </div>
                    );
                })}
            </div>
        </Container>
    );
}
