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
        slug: "https://medium.com/@nishuldhakar/how-git-works-under-the-hood-c62433a1f64a",
        frontmatter: {
            title: "How Git Works Under the Hood",
            description: "A look inside the hidden .git folder: blobs, trees, commits and tags, how hashing, the staging area, branches and HEAD fit together, and merge vs rebase.",
            image: "/blog/git.png",
            date: "2026-12-02",
            isPublished: true
        }
    },
    {
        slug: "https://medium.com/@nishuldhakar/ai-jargons-6477473da0fe",
        frontmatter: {
            title: "AI Jargons",
            description: "A growing glossary of short, plain definitions for AI and ML terms, from core ML and transformers to agents, evaluation and security.",
            image: "/blog/ai-jargons.png",
            date: "2026-11-22",
            isPublished: true
        }
    },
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