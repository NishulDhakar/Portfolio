import NextJs from "@/components/technologies/NextJs";
import TailwindCss from "@/components/technologies/TailwindCss";
import TypeScript from "@/components/technologies/TypeScript";
import ReactIcon from "@/components/technologies/ReactIcon";
import NodeJs from "@/components/technologies/NodeJs";
import MongoDB from "@/components/technologies/MongoDB";
import Figma from "@/components/technologies/Figma";
import Python from "@/components/technologies/Python";
import PyTorch from "@/components/technologies/PyTorch";
import OpenAi from "@/components/technologies/OpenAi";
import LangChain from "@/components/technologies/LangChain";
import FastAPI from "@/components/technologies/FastAPI";
import Laravel from "@/components/technologies/Laravel";

export interface Technology {
    name: string;
    href: string;
    icon: React.ReactNode;
}

export interface Experience {
    company: string;
    position: string;
    location: string;
    image: string;
    description: string[];
    startDate: string;
    endDate: string;
    website: string;
    x?: string;
    linkedin?: string;
    github?: string;
    technologies: Technology[];
    isCurrent: boolean;
    isBlur?: boolean;
}

export const experiences: Experience[] = [
    {
        isCurrent: true,
        isBlur: false,
        company: 'TheHouseKraft',
        position: 'Machine Learning Engineer',
        location: 'Bengaluru, Karnataka, India',
        image: '/hk.png',
        description: [
            "Building a multi-agent AI system that coordinates specialised agents to plan and carry out user tasks.",
            "Implementing the *AG-UI protocol* so agents can stream events and change the app's UI live, not just reply with text.",
            "Developing LLM, RAG and tool-calling workflows in Python and FastAPI, and integrating them into production.",
            "Working across the stack when needed: backend APIs and React/Next.js frontend for agent-driven features.",
        ],
        startDate: 'Aug 2026',
        endDate: 'Present',
       technologies: [
    {
        name: 'Python',
        href: 'https://www.python.org/',
        icon: <Python />,
    },
    {
        name: 'PyTorch',
        href: 'https://pytorch.org/',
        icon: <PyTorch />,
    },
    {
        name: 'OpenAI',
        href: 'https://openai.com/',
        icon: <OpenAi />,
    },
    {
        name: 'LangChain',
        href: 'https://www.langchain.com/',
        icon: <LangChain />,
    },
    // {
    //     name: 'LangGraph',
    //     href: 'https://www.langchain.com/langgraph',
    //     icon: <LangGraph />,
    // },
    {
        name: 'FastAPI',
        href: 'https://fastapi.tiangolo.com/',
        icon: <FastAPI />,
    },
    {
        name: 'React',
        href: 'https://react.dev/',
        icon: <ReactIcon />,
    },
    {
        name: 'Next.js',
        href: 'https://nextjs.org/',
        icon: <NextJs />,
    },
    // {
    //     name: 'RAG',
    //     href: '#',
    //     icon: <Rag />,
    // },
    // {
    //     name: 'AI Agents',
    //     href: '#',
    //     icon: <Bot />,
    // },
    // {
    //     name: 'Vector Databases',
    //     href: '#',
    //     icon: <Database />,
    // },
    // {
    //     name: 'Graph Databases',
    //     href: '#',
    //     icon: <Network />,
    // },
    // {
    //     name: 'Docker',
    //     href: 'https://www.docker.com/',
    //     icon: <Docker />,
    // },
],
        website: 'https://thehousekraft.com',
        github: '#',
        linkedin: 'https://www.linkedin.com/company/thehousekraft/'
    },
    // {
    //     isCurrent: false,
    //     isBlur: false,
    //     company: 'Tesa Labs',
    //     position: 'Full-stack Developer',
    //     location: 'Remote',
    //     image: '/tesalabs.jpeg',
    //     description: [
    //         "Contributed to building and optimizing scalable web and mobile applications using modern technologies.",
    //         "Designed mobile application UI/UX using Figma, focusing on intuitive and user-friendly interfaces.",
    //         "Worked on projects related to the United States Medical Licensing Examination (USMLE), contributing to development and content structuring.",
    //         "Developed and optimized web applications using Next.js for performance and scalability.",
    //         "Implemented SEO strategies to improve search visibility and organic traffic.",
    //         "Collaborated with the team to enhance product quality through testing and iterative improvements.",
    //     ],
    //     startDate: 'Feb 2026',
    //     endDate: 'Mar 2026',
    //     technologies: [
    //         {
    //             name: 'Next.js',
    //             href: 'https://nextjs.org/',
    //             icon: <NextJs />,
    //         },
    //         {
    //             name: 'React',
    //             href: 'https://react.dev/',
    //             icon: <ReactIcon />,
    //         },
    //         {
    //             name: 'TypeScript',
    //             href: 'https://typescriptlang.org/',
    //             icon: <TypeScript />,
    //         },
    //         {
    //             name: 'Tailwind CSS',
    //             href: 'https://tailwindcss.com/',
    //             icon: <TailwindCss />,
    //         },
    //         {
    //             name: 'Figma',
    //             href: 'https://www.figma.com/',
    //             icon: <Figma />,
    //         },
    //     ],
    //     website: 'https://www.tesalabs.io',
    //     github: '#',
    //     linkedin: 'https://www.linkedin.com/company/tl-inc/posts/?feedView=all'
    // },
    {
        isCurrent: false,
        isBlur: false,
        company: 'Averoft',
        position: 'Software Engineering Intern',
        location: 'Bhopal, Madhya Pradesh, India',
        image: '/assets/averoft.jpeg',
        description: [
            "Built full-stack production features with *React* on the frontend and *Laravel* on the backend.",
            "Developed SchoolOS, a school management system covering students, attendance, schedules and user roles.",
            "Worked in a 5-member team on Skaio, a student social platform, using Next.js, Node.js and MongoDB.",
        ],
        startDate: 'Aug 2025',
        endDate: 'Dec 2025',
        technologies: [
            {
                name: 'Next.js',
                href: 'https://nextjs.org/',
                icon: <NextJs />,
            },
            {
                name: 'React',
                href: 'https://react.dev/',
                icon: <ReactIcon />,
            },
            {
                name: 'Laravel',
                href: 'https://laravel.com/',
                icon: <Laravel />,
            },
            {
                name: 'Node.js',
                href: 'https://nodejs.org/',
                icon: <NodeJs />,
            },
            {
                name: 'MongoDB',
                href: 'https://www.mongodb.com/',
                icon: <MongoDB />,
            },
            {
                name: 'Tailwind CSS',
                href: 'https://tailwindcss.com/',
                icon: <TailwindCss />,
            },
            {
                name: 'TypeScript',
                href: 'https://typescriptlang.org/',
                icon: <TypeScript />,
            },
        ],
        website: 'https://averoft.com',
        github: '#',
        linkedin: 'https://www.linkedin.com/company/averoft/'
    },
]