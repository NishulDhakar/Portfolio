
export interface PageMeta {
    title: string;
    description: string;
    keywords?: string[];
    image?: string;
    twitterCard?: 'summary' | 'summary_large_image';
}

export const siteConfig = {
    name: "Nishul Dhakar",
    title: "Nishul Dhakar",
    description: "Nishul Dhakar is a Machine Learning Engineer and full-stack developer building AI products, LLM/RAG systems and web apps with Python, FastAPI, LangChain and Next.js.",
    url: process.env.NEXT_PUBLIC_URL || 'https://www.nishul.dev',
    image: '/meta/og-hero.webp',
    author: {
        name: 'Nishul Dhakar',
        twitter: "@NishulDhakar",
        github: "NishulDhakar",
        linkedin: "nishuldhakar",
        email: "nishuldhakar123@gmail.com"
    },
    keywords: [
        'Nishul Dhakar',
        'machine learning engineer',
        'AI engineer',
        'full-stack developer',
        'LLM',
        'RAG',
        'LangChain',
        'FastAPI',
        'Next.js',
        'portfolio',
    ],
};

const page = (title: string, description: string): PageMeta => ({
    title: `${title} | ${siteConfig.name}`,
    description,
});

export const pageMetaData: Record<string, PageMeta> = {
    '/': {
        title: `${siteConfig.name} - Machine Learning Engineer & Full-Stack Developer`,
        description: siteConfig.description,
        image: '/meta/og-hero.webp',
        twitterCard: 'summary_large_image',
    },
    '/projects': page('Projects', 'AI products, SaaS apps, Telegram bots and web projects built by Nishul Dhakar, including Blync (10k+ users), Vizzy and Drova Studio.'),
    '/blogs': page('Blogs', 'Articles by Nishul Dhakar on problem solving, Next.js, AI and building products.'),
    '/resume': page('Resume', 'Resume of Nishul Dhakar, Machine Learning Engineer and full-stack developer.'),
    '/work-experience': page('Work Experience', 'Work experience of Nishul Dhakar across machine learning and full-stack engineering roles.'),
    '/about': page('About', 'About Nishul Dhakar: engineer, developer and builder from India.'),
    '/books': page('Books', 'Books Nishul Dhakar is reading and recommends.'),
    '/movies': page('Movies', 'Movies on Nishul Dhakar\'s watchlist, watched and to watch.'),
    '/favourite': page('Favourites', 'Tools, apps and things Nishul Dhakar uses and likes.'),
    '/prompts': page('Prompts', 'A collection of useful AI prompts curated by Nishul Dhakar.'),
}

// Helper function to get metadata for a specific page
export function getPageMetadata(pathname: string): PageMeta {
    return pageMetaData[pathname] || pageMetaData['/'];
}

// Helper function to generate complete metadata object for Next.js
export function generateMetadata(pathname: string) {
    const pageMeta = getPageMetadata(pathname);

    return {
        metadataBase: new URL(siteConfig.url),
        title: pageMeta.title,
        description: pageMeta.description,
        keywords: (pageMeta.keywords || siteConfig.keywords).join(', '),
        authors: [{ name: siteConfig.author.name }],
        creator: siteConfig.author.name,
        openGraph: {
            type: 'website',
            url: `${siteConfig.url}${pathname}`,
            title: pageMeta.title,
            description: pageMeta.description,
            siteName: siteConfig.name,
            images: [
                {
                    url: pageMeta.image || siteConfig.image,
                    width: 1200,
                    height: 630,
                    alt: pageMeta.title,
                },
            ],
        },
        twitter: {
            card: pageMeta.twitterCard || 'summary_large_image',
            title: pageMeta.title,
            description: pageMeta.description,
            creator: siteConfig.author.twitter,
            images: [pageMeta.image || siteConfig.image],
        },
        robots: {
            index: true,
            follow: true,
            googleBot: {
                index: true,
                follow: true,
                'max-video-preview': -1,
                'max-image-preview': 'large',
                'max-snippet': -1,
            },
        },
        alternates: {
            canonical: `${siteConfig.url}${pathname}`,
        },
    };
}