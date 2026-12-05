import ReactIcon from "@/components/technologies/ReactIcon";
import TailwindCss from "@/components/technologies/TailwindCss";
import NodeJs from "@/components/technologies/NodeJs";
import PostgreSQL from "@/components/technologies/PostgreSQL";
import NextJs from "@/components/technologies/NextJs";
import MongoDB from "@/components/technologies/MongoDB";
import Motion from "@/components/technologies/Motion";
import TypeScript from "@/components/technologies/TypeScript";
import Zustand from "@/components/technologies/Zustand";
import Python from "@/components/technologies/Python";
import LangGraph from "@/components/technologies/LangGraph";
import FastAPI from "@/components/technologies/FastAPI";


export interface Technology {
    name: string;
    icon: React.ReactNode;
}

export type ProjectCategory = "mobile" | "telegram" | "design" | "product" | "AI Products" | "fun-projects";

export interface Projects {
    name: string;
    description: string;
    image: string;
    gitHub?: string;
    liveLink?: string;
    technologies: Technology[];
    isCompleted: boolean;
    category: ProjectCategory;
    badge?: string;
}

export const projects: Projects[] = [
    {
        name: "Vizzy",
        description: "An AI creative assistant that chats, generates images, and remembers you — built with a FastAPI backend, LangGraph agents, and a Next.js frontend.",
        image: '/Projects/pr1.png',
        isCompleted: true,
        category: "AI Products",
        gitHub: 'https://github.com/NishulDhakar/Vizzy',
        liveLink: 'https://vizzy.nishul.dev',
        technologies: [
            { name: "Python", icon: <Python /> },
            { name: "LangGraph", icon: <LangGraph /> },
            { name: "FastAPI", icon: <FastAPI /> },
            { name: "Next.js", icon: <NextJs /> },
            { name: "TypeScript", icon: <TypeScript /> },
            { name: "Tailwind CSS", icon: <TailwindCss /> },
        ]
    },
    {
        name: "Blync Web",
        description: "A brain games platform, designed to help students prepare for placement game rounds. Built with Next.js, TypeScript, and Tailwind CSS.",
        image: '/Projects/games.png',
        isCompleted: true,
        category: "product",
        gitHub: 'https://github.com/NishulDhakar/blyncWeb',
        liveLink: 'https://games.nishul.dev/',
        badge: "6,400+ users",
        technologies: [
            { name: "Next.js", icon: <NextJs /> },
            { name: "TypeScript", icon: <TypeScript /> },
            { name: "Tailwind CSS", icon: <TailwindCss /> },
            { name: "Framer Motion", icon: <Motion /> },
            { name: "PostgreSQL", icon: <PostgreSQL /> },
        ]
    },
    {
        name: "Simple Invest",
        description: "An investment tracker with real-time market data and AI-written daily news summaries and personalised emails, generated with Gemini and run as Inngest background jobs.",
        image: '/Projects/trade.png',
        isCompleted: true,
        category: "AI Products",
        gitHub: 'https://github.com/NishulDhakar/Simple-Invest',
        liveLink: 'https://invest.nishul.dev/',
        technologies: [
            { name: "Next.js", icon: <NextJs /> },
            { name: "TypeScript", icon: <TypeScript /> },
            { name: "Tailwind CSS", icon: <TailwindCss /> },
            { name: "MongoDB", icon: <MongoDB /> },
        ]
    },
    // Uni Notes is hidden for now. Uncomment to show it again.
    // {
    //     name: "Uni Notes",
    //     description: "University notes and study platform with MDX-based content and a Notion-style interface for courses, subjects, syllabus, and PYQs.",
    //     image: '/Projects/notes.png',
    //     isCompleted: true,
    //     category: "product",
    //     badge: "10k+ students",
    //     gitHub: 'https://github.com/NishulDhakar/Uni-notes',
    //     liveLink: 'https://rgpvnotes.nishul.dev/',
    //     technologies: [
    //         { name: "Next.js", icon: <NextJs /> },
    //         { name: "TypeScript", icon: <TypeScript /> },
    //         { name: "Tailwind CSS", icon: <TailwindCss /> },
    //         { name: "Framer Motion", icon: <Motion /> },
    //     ]
    // },
    {
    name: "Drova Studio",
    description: "Create marketing videos 10× faster with AI avatars, AI UGC creators, voice cloning, and automated content generation designed for creators, startups, and brands.",
    image: "/Projects/drova.jpg",
    isCompleted: false,
    category: "AI Products",
    gitHub: "https://github.com/NishulDhakar/Drova-Studio",
    liveLink: "https://drova.studio",
    technologies: [
        { name: "Next.js", icon: <NextJs /> },
        { name: "TypeScript", icon: <TypeScript /> },
        { name: "Tailwind CSS", icon: <TailwindCss /> },
        { name: "PostgreSQL", icon: <PostgreSQL /> },
    ]
},
    {
        name: "ToolScrolling",
        description: "A curated platform for discovering developer and design tools with search, filtering, likes, and an admin panel.",
        image: '/Projects/tools.png',
        isCompleted: true,
        category: "product",
        gitHub: 'https://github.com/NishulDhakar/toolscrolling',
        liveLink: 'https://toolscrolling.vercel.app/',
        technologies: [
            { name: "Next.js", icon: <NextJs /> },
            { name: "TypeScript", icon: <TypeScript /> },
            { name: "Tailwind CSS", icon: <TailwindCss /> },
        ]
    },
    {
    name: "Drova Bots",
    description: "Three Telegram bots used by channel owners (Auto Forward, Auto Approve, Auto Reaction), built in Python and showcased in one gallery with live links.",
    image: "/Projects/gallery.png",
    isCompleted: true,
    category: "telegram",
    gitHub: "https://github.com/NishulDhakar/Telegram-Bots-Store",
    liveLink: "https://bots.drova.studio",
    technologies: [
        { name: "Python", icon: <Python /> },
        { name: "Next.js", icon: <NextJs /> },
        { name: "TypeScript", icon: <TypeScript /> },
        { name: "Tailwind CSS", icon: <TailwindCss /> },
    ]
},
    {
        name: "Rewise",
        description: "A premium cyber-themed productivity suite with spaced repetition, task management, offline focus tracking, and analytics for building better memory and habits.",
        image: '/Projects/rewise.png',
        isCompleted: true,
        category: "fun-projects",
        gitHub: 'https://github.com/NishulDhakar/Rewise',
        liveLink: 'https://rewise.nishul.dev/',
        technologies: [
            { name: "Next.js", icon: <NextJs /> },
            { name: "TypeScript", icon: <TypeScript /> },
            { name: "Tailwind CSS", icon: <TailwindCss /> },
            { name: "Framer Motion", icon: <Motion /> },
        ]
    },
    {
        name: "PostaVid",
        description: "A video-sharing platform where users can create accounts, upload, and share videos. Uses MongoDB and ImageKit for smooth video storage and streaming.",
        image: '/Projects/youtube.png',
        isCompleted: true,
        category: "fun-projects",
        gitHub: 'https://github.com/NishulDhakar/playavid',
        liveLink: 'https://playavid.vercel.app/',
        technologies: [
            { name: "Next.js", icon: <NextJs /> },
            { name: "TypeScript", icon: <TypeScript /> },
            { name: "Tailwind CSS", icon: <TailwindCss /> },
            { name: "MongoDB", icon: <MongoDB /> },
        ]
    },
    {
        name: "Blync App",
        description: "A brain games app, designed to help students prepare for placement game rounds. Built with Next.js, TypeScript, and Tailwind CSS.",
        image: '/Projects/app.png',
        isCompleted: true,
        category: "mobile",
        gitHub: 'https://github.com/NishulDhakar/blyncApp',
        liveLink: 'https://github.com/NishulDhakar/blyncApp',
        technologies: [
            { name: "React Native", icon: <ReactIcon /> },
            { name: "TypeScript", icon: <TypeScript /> },
            { name: "Zustand", icon: <Zustand /> },
        ]
    },
    {
        name: "propsoch landingpage",
        description: "A modern landing page for propsoch designed to showcase features, benefits, and product value with smooth animations and a clean UI.",
        image: '/Projects/ps.png',
        isCompleted: true,
        category: "design",
        gitHub: 'https://github.com/NishulDhakar/propsoch_landingpage',
        liveLink: 'https://propsoch.nishul.dev/',
        technologies: [
            { name: "Next.js", icon: <NextJs /> },
            { name: "TypeScript", icon: <TypeScript /> },
            { name: "Tailwind CSS", icon: <TailwindCss /> },
            { name: "Framer Motion", icon: <Motion /> },
        ]
    },
    {
        name: "Arc Logistics",
        description: "A modern logistics management platform designed to streamline shipment tracking, fleet visibility, and operational workflows.",
        image: '/Projects/arc.png',
        isCompleted: true,
        category: "design",
        liveLink: 'https://arc-logistics.vercel.app/',
        technologies: [
            { name: "Next.js", icon: <NextJs /> },
            { name: "TypeScript", icon: <TypeScript /> },
            { name: "Tailwind CSS", icon: <TailwindCss /> },
            { name: "Framer Motion", icon: <Motion /> },
        ]
    },
    {
        name: "TransNova",
        description: "A website for a logistics company covering road, container, and air freight, warehousing, and shipment scheduling.",
        image: '/Projects/transnova.png',
        isCompleted: true,
        category: "design",
        gitHub: 'https://github.com/NishulDhakar/TransNova',
        liveLink: 'https://trans-nova.vercel.app/',
        technologies: [
            { name: "Next.js", icon: <NextJs /> },
            { name: "TypeScript", icon: <TypeScript /> },
            { name: "Tailwind CSS", icon: <TailwindCss /> },
            { name: "Node.js", icon: <NodeJs /> },
            { name: "PostgreSQL", icon: <PostgreSQL /> },
        ]
    },
]
