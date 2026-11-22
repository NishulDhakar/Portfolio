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
import Zustand from "@/components/technologies/Zustand";
import Python from "@/components/technologies/Python";
import LangGraph from "@/components/technologies/LangGraph";
import FastAPI from "@/components/technologies/FastAPI";
import Git from "@/components/technologies/Git";
import OpenAi from "@/components/technologies/OpenAi";
import { Terminal, Code } from "lucide-react";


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
        name: "Blync Web",
        description: "A brain games platform, designed to help students prepare for placement game rounds. Built with Next.js, TypeScript, and Tailwind CSS.",
        image: '/Projects/games.png',
        isCompleted: true,
        category: "product",
        gitHub: 'https://github.com/NishulDhakar/blyncWeb',
        liveLink: 'https://games.nishul.dev/',
        badge: "10k+ active users",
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
//     {
//         name: "Laya Hub",
//         description: "Self-hosted inference gateway for the Laya decision model: API keys, per-key rate limits, p95 latency and usage analytics, and an admin dashboard. FastAPI + Next.js on a CPU-only VPS.",
//         image: "https://opengraph.githubassets.com/1/NishulDhakar/laya-wrapper",
//         isCompleted: true,
//         category: "AI Products",
//         gitHub: "https://github.com/NishulDhakar/laya-wrapper",
//         technologies: [
//         ]
//     },
// {
//     name: "Shell",
//     description: "A lightweight Python shell engine built for learning command parsing, process execution, and shell behavior through a simple and extensible terminal environment.",
//     image: "/Projects/shell.png",
//     isCompleted: false,
//     category: "product",
//     gitHub: "https://github.com/NishulDhakar/Shell",
//     liveLink: "",
//     technologies: [
//         { name: "Python", icon: <Python /> },
//         { name: "CLI", icon: <Terminal /> },
//         { name: "OOP", icon: <Code /> },
//         { name: "Git", icon: <Git /> },
//     ]
// },

    {
    name: "Bots gallery",
    description: "Access multiple AI bots in one place. Discover, compare, and choose the best bot for your specific use case, from content creation and coding to research and productivity.",
    image: "/Projects/gallery.png",
    isCompleted: false,
    category: "telegram",
    gitHub: "https://github.com/NishulDhakar/Telegram-Bots-Store",
    liveLink: "https://bots.drova.studio",
    technologies: [
        { name: "Next.js", icon: <NextJs /> },
        { name: "TypeScript", icon: <TypeScript /> },
        { name: "Tailwind CSS", icon: <TailwindCss /> },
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
        name: "Photo Studio",
        description: "A modern landing page for photo studios, showcasing services, galleries, and booking with a clean and elegant design.",
        image: '/Projects/pr2.png',
        isCompleted: true,
        category: "design",
        liveLink: 'https://photo-studio-ruddy-delta.vercel.app/',
        technologies: [
            { name: "Next.js", icon: <NextJs /> },
        ]
    },

    // {
    //     name: "Xarti",
    //     description: "Converts long X (Twitter) articles into audio format, making content consumption effortless on the go.",
    //     image: '/Projects/pr3.png',
    //     isCompleted: true,
    //     category: "AI Products",
    //     liveLink: 'https://xarti.drova.studio/',
    //     technologies: [
    //         { name: "Next.js", icon: <NextJs /> },
    //     ]
    // },

    {
        name: "Agency Landing Page",
        description: "A sleek and modern agency website landing page designed to highlight services, portfolio, and contact information.",
        image: '/Projects/pr5.png',
        isCompleted: true,
        category: "design",
        liveLink: 'https://agency-landingpage-df2n.vercel.app/',
        technologies: [
            { name: "React", icon: <ReactIcon /> },
            { name: "TypeScript", icon: <TypeScript /> },
            { name: "Tailwind CSS", icon: <TailwindCss /> },
        ]
    },

        {
        name: "Brahmand",
        description: "A space tourism landing page concept with immersive visuals and smooth animations, exploring the future of interplanetary travel.",
        image: '/Projects/pr4.png',
        isCompleted: true,
        category: "design",
        liveLink: 'https://brahmand-opal.vercel.app/',
        technologies: [
            { name: "React", icon: <ReactIcon /> },
            { name: "TypeScript", icon: <TypeScript /> },
            { name: "Tailwind CSS", icon: <TailwindCss /> },
        ]
    },

    

    {
        name: "Auto Forward Bot",
        description: "A professional Telegram bot designed to automatically forward messages from channels or chats to specified destinations with support for customizable message filtering, keyword rules, and template formatting.",
        image: '/Projects/forward.jpg',
        isCompleted: true,
        category: "telegram",
        gitHub: 'https://github.com/NishulDhakar/Auto-forward-bot',
        liveLink: 'https://t.me/Auto_Forwarder_Official_Bot',
        technologies: [
            { name: "Python", icon: <Python /> },
        ]
    },
    {
        name: "Auto Approve Bot",
        description: "A specialized Telegram bot that automatically processes and approves joining requests for channels or groups, enabling instant and friction-free user onboarding.",
        image: '/Projects/approve.jpg',
        isCompleted: true,
        category: "telegram",
        gitHub: 'https://github.com/NishulDhakar/Auto-approve-bot',
        liveLink: 'https://t.me/Auto_request_accept_pro_bot',
        technologies: [
            { name: "Python", icon: <Python /> },
        ]
    },
    {
        name: "Auto Reaction Bot",
        description: "An interactive Telegram bot that automatically appends pre-configured emoji reactions to new messages in channels or groups to drive higher engagement and activity.",
        image: '/Projects/reaction.jpg',
        isCompleted: true,
        category: "telegram",
        gitHub: 'https://github.com/NishulDhakar/Auto-Reaction-Bot',
        liveLink: 'https://t.me/ReactionSavvyBot',
        technologies: [
            { name: "Python", icon: <Python /> },
        ]
    },




        {
        name: "Business Buddy",
        description: "A modern landing page for Business Buddy designed to showcase features, benefits, and product value with smooth animations and a clean UI.",
        image: '/Projects/bb.png',
        isCompleted: true,
        category: "design",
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
        name: "ShipAuth",
        description: "A simple authentication system for multiple tech stacks.",
        image: '/Projects/shi.png',
        isCompleted: true,
        category: "product",
        liveLink: 'https://shipauth.vercel.app/',
        technologies: [
            { name: "Next.js", icon: <NextJs /> },
            { name: "TypeScript", icon: <TypeScript /> },
            { name: "Tailwind CSS", icon: <TailwindCss /> },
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

    //     {
    //     name: "Job Hunting",
    //     description: "A job hunting platform, designed to help fresher find jobs. Built with Next.js, TypeScript, and Tailwind CSS.",
    //     image: '/Projects/jobs.png',
    //     isCompleted: true,
    //     category: "AI Products",
    //     gitHub: 'https://github.com/NishulDhakar/JobHunting',
    //     liveLink: 'https://jobs.nishul.dev/',
    //     technologies: [
    //         { name: "Next.js", icon: <NextJs /> },
    //         { name: "TypeScript", icon: <TypeScript /> },
    //         { name: "Tailwind CSS", icon: <TailwindCss /> },
    //     ]
    // },

    {
        name: "Uni Notes",
        description: "University notes and study platform with MDX-based content and a Notion-style interface for courses, subjects, syllabus, and PYQs.",
        image: '/Projects/notes.png',
        isCompleted: true,
        category: "design",
        gitHub: 'https://github.com/NishulDhakar/Uni-notes',
        liveLink: 'https://rgpvnotes.nishul.dev/',
        technologies: [
            { name: "Next.js", icon: <NextJs /> },
            { name: "TypeScript", icon: <TypeScript /> },
            { name: "Tailwind CSS", icon: <TailwindCss /> },
            { name: "Framer Motion", icon: <Motion /> },
        ]
    },
    //     {
    //     name: "Visualization Dashboard",
    //     description: "A comprehensive data visualization dashboard built to present complex metrics in an intuitive, interactive layout.",
    //     image: '/Projects/desh.png',
    //     isCompleted: true,
    //     category: "design",
    //     gitHub: 'https://github.com/NishulDhakar/Visualization-Dashboard',
    //     liveLink: 'https://dashboard.nishul.dev',
    //     technologies: [
    //         { name: "React", icon: <ReactIcon /> },
    //         { name: "TypeScript", icon: <TypeScript /> },
    //         { name: "Tailwind CSS", icon: <TailwindCss /> },
    //     ]
    // },

        {
        name: "Hotel Booking",
        description: "A modern landing page for propsoch designed to showcase features, benefits, and product value with smooth animations and a clean UI.",
        image: '/Projects/hotel.png',
        isCompleted: true,
        category: "design",
        liveLink: 'https://hotel-web-mocha.vercel.app/',
        technologies: [
            { name: "Next.js", icon: <NextJs /> },
            { name: "TypeScript", icon: <TypeScript /> },
            { name: "Tailwind CSS", icon: <TailwindCss /> },
            { name: "Framer Motion", icon: <Motion /> },
        ]
    },

    // {
    //     name: "BiteAI",
    //     description: "BiteAI is an advanced application designed to enhance your dietary tracking experience. Log meals and snacks to effectively achieve nutritional goals.",
    //     image: '/Projects/b.png',
    //     isCompleted: true,
    //     gitHub: 'https://github.com/NishulDhakar/BiteAI',
    //     liveLink: 'https://github.com/NishulDhakar/BiteAI',
    //     technologies: [
    //         { name: "React", icon: <ReactIcon /> },
    //         { name: "TypeScript", icon: <TypeScript /> },
    //         { name: "Tailwind CSS", icon: <TailwindCss /> },
    //     ]
    // },
    // {
    //     name: "Pokedox",
    //     description: "A beautifully designed Pokedex application to search, filter and discover Pokemon with detailed stats.",
    //     image: '/Projects/p.png',
    //     isCompleted: true,
    //     gitHub: 'https://github.com/NishulDhakar/Pokedox',
    //     liveLink: 'https://github.com/NishulDhakar/Pokedox',
    //     technologies: [
    //         { name: "React", icon: <ReactIcon /> },
    //         { name: "TypeScript", icon: <TypeScript /> },
    //         { name: "Tailwind CSS", icon: <TailwindCss /> },
    //     ]
    // },
    // {
    //     name: "BESong Landing Page",
    //     description: "A modern, responsive landing page for BESong, designed to showcase its features and offerings with a clean UI.",
    //     image: '/Projects/b.png', // Placeholder image
    //     isCompleted: true,
    //     category: "design",
    //     gitHub: 'https://github.com/NishulDhakar/BESong-Landingpage',
    //     liveLink: 'https://besong-landingpage.vercel.app/', // Placeholder live link
    //     technologies: [
    //         { name: "Next.js", icon: <NextJs /> },
    //         { name: "TypeScript", icon: <TypeScript /> },
    //         { name: "Tailwind CSS", icon: <TailwindCss /> },
    //     ]
    // },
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
        description: "A project focused on advanced translation or language solutions. Built to assist users with multilingual text processing.",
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
    {
        name: "KitHub",
        description: "This platform helps developers save time and boost creativity with curated resources for design, development, and deployment.",
        image: '/Projects/k.png',
        isCompleted: true,
        category: "design",
        gitHub: 'https://github.com/NishulDhakar/KitHub',
        liveLink: 'https://kithub.nishul.dev/',
        technologies: [
            { name: "Next.js", icon: <NextJs /> },
            { name: "TypeScript", icon: <TypeScript /> },
            { name: "Tailwind CSS", icon: <TailwindCss /> },
            { name: "Framer Motion", icon: <Motion /> },
        ]
    },
    // {
    //     name: "SchoolOS",
    //     description: "A comprehensive school management system that centralizes administrative and academic workflows. Manage student data, attendance, class schedules, user roles, and communications.",
    //     image: '/Projects/school.png',
    //     isCompleted: true,
    //     category: "design",
    //     gitHub: 'https://github.com/NishulDhakar/SchoolOS',
    //     liveLink: 'https://github.com/NishulDhakar/SchoolOS',
    //     technologies: [
    //         { name: "React", icon: <ReactIcon /> },
    //     ]
    // },
    // {
    //     name: "o8m-Labs",
    //     description: "An innovative project from o8m-Labs focusing on advanced development and technical solutions.",
    //     image: '/Projects/giakaa.png',
    //     isCompleted: true,
    //     category: "design",
    //     gitHub: 'https://github.com/NishulDhakar/o8m-Labs',
    //     liveLink: 'https://o8m-labs-henna.vercel.app',
    //     technologies: [
    //         { name: "Next.js", icon: <NextJs /> },
    //         { name: "TypeScript", icon: <TypeScript /> },
    //         { name: "Tailwind CSS", icon: <TailwindCss /> },
    //     ]
    // },
    {
        name: "PlanYourMeal",
        description: "A cross-platform meal planning Mobile app. It helps users organize meals, generate shopping lists, and maintain a balanced diet.",
        image: '/Projects/meal.png',
        isCompleted: true,
        category: "mobile",
        gitHub: 'https://github.com/NishulDhakar/PlanYourMeal',
        liveLink: 'https://github.com/NishulDhakar/PlanYourMeal',
        technologies: [
            { name: "React Native", icon: <ReactIcon /> },
        ]
    },
    {
        name: "Quick Pay",
        description: "A responsive mock payment app that simulates smooth, secure transactions for demos. Built with Next.js, TypeScript, Tailwind, Node.js, Express, and MongoDB.",
        image: '/Projects/q.png',
        isCompleted: true,
        category: "fun-projects",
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
        image: '/Projects/d.png',
        isCompleted: true,
        category: "fun-projects",
        liveLink: 'https://dropithere.nishul.dev/',
        technologies: [
            { name: "React", icon: <ReactIcon /> },
            { name: "Tailwind CSS", icon: <TailwindCss /> },
            { name: "Node.js", icon: <NodeJs /> },
            { name: "MongoDB", icon: <MongoDB /> },
        ]
    },
    {
        name: "GetEvent",
        description: "A platform to discover and manage events easily. Users can explore upcoming events, view details, and stay updated.",
        image: '/Projects/event.png',
        isCompleted: true,
        category: "design",
        gitHub: 'https://github.com/NishulDhakar/GetEvent',
        liveLink: 'https://get-event.vercel.app/',
        technologies: [
            { name: "Next.js", icon: <NextJs /> },
            { name: "TypeScript", icon: <TypeScript /> },
            { name: "Tailwind CSS", icon: <TailwindCss /> },
        ]
    },
    // {
    //     name: "Course Selling Web",
    //     description: "A backend for a course selling platform with two roles admin and user with different permissions.",
    //     image: '/Projects/c.png',
    //     isCompleted: true,
    //     gitHub: 'https://github.com/NishulDhakar/Course-selling-backend',
    //     liveLink: 'https://github.com/NishulDhakar/Course-selling-backend',
    //     technologies: [
    //         { name: "Node.js", icon: <NodeJs /> },
    //         { name: "Express", icon: <ExpressJs /> },
    //         { name: "MongoDB", icon: <MongoDB /> },
    //     ]
    // },
    // {
    //     name: "Restaurant Website Template",
    //     description: "A modern and responsive restaurant website template designed to showcase menu items, special offers, meals, and contact details.",
    //     image: '/Projects/m.png',
    //     isCompleted: true,
    //     category: "design",
    //     gitHub: 'https://github.com/NishulDhakar/Restaurant-website-template',
    //     liveLink: 'https://restaurant-web-layout.netlify.app',
    //     technologies: [
    //         { name: "HTML", icon: <Html /> },
    //         { name: "CSS", icon: <CSS /> },
    //         { name: "JavaScript", icon: <JavaScript /> },
    //     ]
    // },
    // {
    //     name: "Typing Practice Web",
    //     description: "An interactive typing practice platform that helps users improve their typing speed and accuracy through engaging real-time exercises.",
    //     image: '/Projects/t.png',
    //     isCompleted: true,
    //     category: "design",
    //     gitHub: 'https://github.com/NishulDhakar/Typing-Practice-Web',
    //     liveLink: 'https://typing-game-lyart.vercel.app/',
    //     technologies: [
    //         { name: "HTML", icon: <Html /> },
    //         { name: "CSS", icon: <CSS /> },
    //         { name: "JavaScript", icon: <JavaScript /> },
    //     ]
    // },
    // {
    //     name: "DrumKit",
    //     description: "An interactive browser drum kit that plays sounds via keyboard key input, ideal for fun and learning JavaScript event handling.",
    //     image: '/Projects/d.png',
    //     isCompleted: true,
    //     category: "design",
    //     gitHub: 'https://github.com/NishulDhakar/DrumKit',
    //     liveLink: 'https://drum-kit-eight-eta.vercel.app/',
    //     technologies: [
    //         { name: "HTML", icon: <Html /> },
    //         { name: "CSS", icon: <CSS /> },
    //         { name: "JavaScript", icon: <JavaScript /> },
    //     ]
    // },
    {
        name: "Tindog",
        description: "A clean, responsive frontend landing page for a fictional dog dating app, demonstrating Bootstrap design and layout skills effectively.",
        image: '/Projects/dog.jpeg',
        isCompleted: true,
        category: "design",
        gitHub: 'https://github.com/NishulDhakar/Tindog',
        liveLink: 'https://tindog-six-ashy.vercel.app/',
        technologies: [
            { name: "HTML", icon: <Html /> },
            { name: "CSS", icon: <CSS /> },
            { name: "Bootstrap", icon: <BootStrap /> },
        ]
    },
]
