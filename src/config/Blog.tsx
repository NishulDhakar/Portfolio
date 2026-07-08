export interface BlogFrontmatter {
    title: string;
    description: string;
    image: string;
    date: string;
    isPublished: boolean;
}

export interface BlogPost {
    slug: string;
    frontmatter: BlogFrontmatter;
    content: string;
}

export interface Blogs {
    slug: string;
    frontmatter: BlogFrontmatter;
}

export const blogs: Blogs[] = [
    {
        slug: "https://medium.com/@nishuldhakar/game-based-aptitude-overview-8a160ad8a3f7",
        frontmatter: {
            title: "Game-Based Aptitude Overview",
            description: "A comprehensive guide to understanding game-based cognitive assessments used by companies like Capgemini and Cognizant.",
            image: "/blog/games.png",
            date: "2026-07-08",
            isPublished: true
        }
    },
    {
        slug: "https://nishuldev.substack.com/p/how-to-fix-dark-mode-flicker-in-nextjs",
        frontmatter: {
            title: "How to Fix Dark Mode Flicker in Next.js",
            description: "Fixing the annoying dark mode flicker in Next.js applications.",
            image: "/blog/theme.png",
            date: "2026-02-21",
            isPublished: true
        }
    },
]