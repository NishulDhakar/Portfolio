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