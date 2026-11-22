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
        slug: "https://medium.com/@nishuldhakar/a-simple-4-step-plan-for-solving-any-problem-7bcf53413d4f",
        frontmatter: {
            title: "A Simple 4-Step Plan for Solving Any Problem",
            description: "What to do when you have no idea what to do: understand, plan, do, look back, and why a few minutes of planning saves hours of debugging.",
            image: "/blog/step4.png",
            date: "2026-11-21",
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