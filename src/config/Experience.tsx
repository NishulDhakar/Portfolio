import NextJs from "@/components/technologies/NextJs";
import TailwindCss from "@/components/technologies/TailwindCss";
import TypeScript from "@/components/technologies/TypeScript";
import ReactIcon from "@/components/technologies/ReactIcon";
import NodeJs from "@/components/technologies/NodeJs";
import MongoDB from "@/components/technologies/MongoDB";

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
        company: 'Averoft',
        position: 'Software Engineering Intern',
        location: 'Bhopal, Madhya Pradesh, India',
        image: '/assets/averoft.jpeg',
        description: [
            "Contributing to full-stack development using Next.js, React, Node.js, Express.js, and MongoDB.",
            "Collaborated in a 5-member team to work on Skaio, a student social platform.",
            "Developed SchoolOS, a school management system.",
            "Built production features using React, Next.js, and Laravel.",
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
        x: '#'
    },
]