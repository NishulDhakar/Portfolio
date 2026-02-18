import JavaScript from "@/components/technologies/JavaScript";
import ReactIcon from "@/components/technologies/ReactIcon";
import TailwindCss from "@/components/technologies/TailwindCss";
import NodeJs from "@/components/technologies/NodeJs";
import Prisma from "@/components/technologies/Prisma";
import PostgreSQL from "@/components/technologies/PostgreSQL";
import Vercel from "@/components/technologies/Vercel";
import NextJs from "@/components/technologies/NextJs";
import MongoDB from "@/components/technologies/MongoDB";
import Html from "@/components/technologies/Html";
import CSS from "@/components/technologies/CSS";
import BootStrap from "@/components/technologies/BootStrap";
import Motion from "@/components/technologies/Motion";
import TypeScript from "@/components/technologies/TypeScript";
import ExpressJs from "@/components/technologies/ExpressJs";

export interface Technology {
    name: string;
    icon: React.ReactNode;
}

export interface Projects {
    name: string;
    description: string;
    image: string;
    gitHub?: string;
    liveLink?: string;
    technologies: Technology[];
    isCompleted: boolean;
}

export const projects: Projects[] = [
    {
        name: "Blync",
        description: "A brain games platform, designed to help students prepare for placement game rounds. Built with Next.js, TypeScript, and Tailwind CSS.",
        image: '/Projects/game.jpeg',
        isCompleted: true,
        gitHub: 'https://github.com/NishulDhakar/CognitiveGamesWeb',
        liveLink: 'https://games.nishul.dev/',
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
        description: "A simple investment tracker with real-time insights and automated email updates for market and watchlist stocks.",
        image: '/Projects/invest.jpeg',
        isCompleted: true,
        gitHub: 'https://github.com/NishulDhakar/Simple-Invest',
        liveLink: 'https://invest.nishul.dev/',
        technologies: [
            { name: "Next.js", icon: <NextJs /> },
            { name: "TypeScript", icon: <TypeScript /> },
            { name: "Tailwind CSS", icon: <TailwindCss /> },
            { name: "MongoDB", icon: <MongoDB /> },
        ]
    },
    {
        name: "Job Hunting",
        description: "A job hunting platform, designed to help fresher find jobs. Built with Next.js, TypeScript, and Tailwind CSS.",
        image: '/Projects/jobs.jpeg',
        isCompleted: true,
        gitHub: 'https://github.com/NishulDhakar/JobHunting',
        liveLink: 'https://jobshunting.vercel.app/',
        technologies: [
            { name: "Next.js", icon: <NextJs /> },
            { name: "TypeScript", icon: <TypeScript /> },
            { name: "Tailwind CSS", icon: <TailwindCss /> },
        ]
    },
    {
        name: "PostaVid",
        description: "A video-sharing platform where users can create accounts, upload, and share videos. Uses MongoDB and ImageKit for smooth video storage and streaming.",
        image: '/Projects/share.jpeg',
        isCompleted: true,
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
        name: "Uni Notes",
        description: "University notes and study platform with MDX-based content and a Notion-style interface for courses, subjects, syllabus, and PYQs.",
        image: '/Projects/notes.jpeg',
        isCompleted: false,
        gitHub: 'https://github.com/NishulDhakar/Uni-notes',
        liveLink: 'https://rgpvnotes.nishul.dev/',
        technologies: [
            { name: "Next.js", icon: <NextJs /> },
            { name: "TypeScript", icon: <TypeScript /> },
            { name: "Tailwind CSS", icon: <TailwindCss /> },
            { name: "Framer Motion", icon: <Motion /> },
        ]
    },
    {
        name: "SchoolOS",
        description: "A comprehensive school management system that centralizes administrative and academic workflows. Manage student data, attendance, class schedules, user roles, and communications.",
        image: '/Projects/schoolos.jpeg',
        isCompleted: true,
        gitHub: 'https://github.com/NishulDhakar/SchoolOS',
        liveLink: 'https://github.com/NishulDhakar/SchoolOS',
        technologies: [
            { name: "React", icon: <ReactIcon /> },
        ]
    },
    {
        name: "Business Buddy",
        description: "A modern landing page for Business Buddy designed to showcase features, benefits, and product value with smooth animations and a clean UI.",
        image: '/Projects/bb.jpeg',
        isCompleted: true,
        gitHub: 'https://github.com/NishulDhakar/Business-Buddy-landing',
        liveLink: 'https://businessbuddy-jade.vercel.app/',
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
        image: '/Projects/arc-logistics.jpeg',
        isCompleted: true,
        gitHub: 'https://github.com/NishulDhakar/ARC-logistics',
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
        description: "A project focused on advanced translation or language solutions. Built to assist users with multilingual text processing.",
        image: '/Projects/transnova.jpeg',
        isCompleted: true,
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
    {
        name: "KitHub",
        description: "This platform helps developers save time and boost creativity with curated resources for design, development, and deployment.",
        image: '/Projects/kithub.jpeg',
        isCompleted: false,
        gitHub: 'https://github.com/NishulDhakar/KitHub',
        liveLink: 'https://kithub.nishul.dev/',
        technologies: [
            { name: "Next.js", icon: <NextJs /> },
            { name: "TypeScript", icon: <TypeScript /> },
            { name: "Tailwind CSS", icon: <TailwindCss /> },
            { name: "Framer Motion", icon: <Motion /> },
        ]
    },
    {
        name: "Quick Pay",
        description: "A responsive mock payment app that simulates smooth, secure transactions for demos. Built with Next.js, TypeScript, Tailwind, Node.js, Express, and MongoDB.",
        image: '/Projects/pay.jpeg',
        isCompleted: true,
        gitHub: 'https://github.com/NishulDhakar/QuickPay',
        liveLink: 'https://pay.nishul.dev/',
        technologies: [
            { name: "React", icon: <ReactIcon /> },
            { name: "Tailwind CSS", icon: <TailwindCss /> },
            { name: "Node.js", icon: <NodeJs /> },
            { name: "MongoDB", icon: <MongoDB /> },
        ]
    },
    {
        name: "DropIthere",
        description: "Created a platform to organize content like Twitter threads and YouTube videos into custom playlists.",
        image: '/Projects/drop1.jpeg',
        isCompleted: true,
        gitHub: 'https://github.com/NishulDhakar/dropithere',
        liveLink: 'https://dropithere.nishul.dev/',
        technologies: [
            { name: "React", icon: <ReactIcon /> },
            { name: "Tailwind CSS", icon: <TailwindCss /> },
            { name: "Node.js", icon: <NodeJs /> },
            { name: "MongoDB", icon: <MongoDB /> },
        ]
    },
    {
        name: "Restaurant Website Template",
        description: "A modern and responsive restaurant website template designed to showcase menu items, special offers, meals, and contact details.",
        image: '/Projects/restro.jpeg',
        isCompleted: true,
        gitHub: 'https://github.com/NishulDhakar/Restaurant-website-template',
        liveLink: 'https://restaurant-web-layout.netlify.app',
        technologies: [
            { name: "HTML", icon: <Html /> },
            { name: "CSS", icon: <CSS /> },
            { name: "JavaScript", icon: <JavaScript /> },
        ]
    },
    {
        name: "Typing Practice Web",
        description: "An interactive typing practice platform that helps users improve their typing speed and accuracy through engaging real-time exercises.",
        image: '/Projects/typing.jpeg',
        isCompleted: true,
        gitHub: 'https://github.com/NishulDhakar/Typing-Practice-Web',
        liveLink: 'https://typing-game-lyart.vercel.app/',
        technologies: [
            { name: "HTML", icon: <Html /> },
            { name: "CSS", icon: <CSS /> },
            { name: "JavaScript", icon: <JavaScript /> },
        ]
    },
    {
        name: "DrumKit",
        description: "An interactive browser drum kit that plays sounds via keyboard key input, ideal for fun and learning JavaScript event handling.",
        image: '/Projects/drum.jpeg',
        isCompleted: true,
        gitHub: 'https://github.com/NishulDhakar/DrumKit',
        liveLink: 'https://drum-kit-eight-eta.vercel.app/',
        technologies: [
            { name: "HTML", icon: <Html /> },
            { name: "CSS", icon: <CSS /> },
            { name: "JavaScript", icon: <JavaScript /> },
        ]
    },
    {
        name: "Tindog",
        description: "A clean, responsive frontend landing page for a fictional dog dating app, demonstrating Bootstrap design and layout skills effectively.",
        image: '/Projects/dog.jpeg',
        isCompleted: true,
        gitHub: 'https://github.com/NishulDhakar/Tindog',
        liveLink: 'https://tindog-six-ashy.vercel.app/',
        technologies: [
            { name: "HTML", icon: <Html /> },
            { name: "CSS", icon: <CSS /> },
            { name: "Bootstrap", icon: <BootStrap /> },
        ]
    },
]