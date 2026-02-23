import { ReactNode } from "react";

import AWS from "@/components/technologies/AWS";
import Docker from "@/components/technologies/Docker";
import BootStrap from "@/components/technologies/BootStrap";
import Bun from "@/components/technologies/Bun";
import NPM from "@/components/technologies/NPM";
import Html from "@/components/technologies/Html";
import CSS from "@/components/technologies/CSS";
import ExpressJs from "@/components/technologies/ExpressJs";
import JavaScript from "@/components/technologies/JavaScript";
import Cpp from "@/components/technologies/Cpp";
import Python from "@/components/technologies/Python";
import MongoDB from "@/components/technologies/MongoDB";
import Motion from "@/components/technologies/Motion";
import NextJs from "@/components/technologies/NextJs";
import Netlify from "@/components/technologies/Netlify";
import NodeJs from "@/components/technologies/NodeJs";
import PostgreSQL from "@/components/technologies/PostgreSQL";
import Prisma from "@/components/technologies/Prisma";
import Postman from "@/components/technologies/Postman";
import ReactIcon from "@/components/technologies/ReactIcon";
import TailwindCss from "@/components/technologies/TailwindCss";
import TypeScript from "@/components/technologies/TypeScript";
// import Vercel from "@/components/technologies/Vercel";
// import Shadcn from "@/components/technologies/Shadcn";
import Expo from "@/components/technologies/Expo";
import Java from "@/components/technologies/Java";
import Php from "@/components/technologies/Php";
import Laravel from "@/components/technologies/Laravel";
import MySQL from "@/components/technologies/MySQL";
import FastAPI from "@/components/technologies/FastAPI";
import NumPy from "@/components/technologies/NumPy";
import Pandas from "@/components/technologies/Pandas";
import LangChain from "@/components/technologies/LangChain";
import PyTorch from "@/components/technologies/PyTorch";
import ScikitLearn from "@/components/technologies/ScikitLearn";
import Git from "@/components/technologies/Git";
import Azure from "@/components/technologies/Azure";
import Inngest from "@/components/technologies/Inngest";
import Yfinance from "@/components/technologies/Yfinance";
import LangGraph from "@/components/technologies/LangGraph";
import WebSockets from "@/components/technologies/WebSockets";
import Zustand from "@/components/technologies/Zustand";

export type SkillItem = {
    name: string;
    icon: ReactNode;
};

export const skillsConfig: SkillItem[] = [
    {
        name: "HTML",
        icon: <Html />
    },
    {
        name: "CSS",
        icon: <CSS />
    },
    {
        name: "JavaScript",
        icon: <JavaScript />
    },
    {
        name: "TypeScript",
        icon: <TypeScript />
    },
    {
        name: "Java",
        icon: <Java />
    },
    {
        name: "PHP",
        icon: <Php />
    },
    {
        name: "Python",
        icon: <Python />
    },
    {
        name: "React",
        icon: <ReactIcon />
    },
    {
        name: "React Native",
        icon: <ReactIcon />
    },
    {
        name: "Expo",
        icon: <Expo />
    },
    {
        name: "Next.js",
        icon: <NextJs />
    },
    {
        name: "Tailwind CSS",
        icon: <TailwindCss />
    },
    {
        name: "Bootstrap",
        icon: <BootStrap />
    },
    {
        name: "AWS",
        icon: <AWS />
    },
    {
        name: "Docker",
        icon: <Docker />
    },
    {
        name: "Node.js",
        icon: <NodeJs />
    },
    {
        name: "Express.js",
        icon: <ExpressJs />
    },
    {
        name: "Laravel",
        icon: <Laravel />
    },
    {
        name: "FastAPI",
        icon: <FastAPI />
    },
    {
        name: "WebSockets",
        icon: <WebSockets />
    },
    {
        name: "MongoDB",
        icon: <MongoDB />
    },
    {
        name: "PostgreSQL",
        icon: <PostgreSQL />
    },
    {
        name: "MySQL",
        icon: <MySQL />
    },
    {
        name: "NumPy",
        icon: <NumPy />
    },
    {
        name: "Pandas",
        icon: <Pandas />
    },
    {
        name: "yfinance",
        icon: <Yfinance />
    },
    {
        name: "Prisma",
        icon: <Prisma />
    },
    {
        name: "Postman",
        icon: <Postman />
    },
    // {
    //     name: "Vercel",
    //     icon: <Vercel />
    // },
    {
        name: "Netlify",
        icon: <Netlify />
    },
    {
        name: "Bun",
        icon: <Bun />
    },
    {
        name: "npm",
        icon: <NPM />
    },
    {
        name: "LangChain",
        icon: <LangChain />
    },
    {
        name: "LangGraph",
        icon: <LangGraph />
    },
    {
        name: "PyTorch",
        icon: <PyTorch />
    },
    {
        name: "scikit-learn",
        icon: <ScikitLearn />
    },
    {
        name: "Azure",
        icon: <Azure />
    },
    {
        name: "Git",
        icon: <Git />
    },
    {
        name: "Inngest",
        icon: <Inngest />
    },
    {
        name: "Framer Motion",
        icon: <Motion />
    },
    {
        name: "Zustand",
        icon: <Zustand />
    }
    // {
    //     name: "Shadcn UI",
    //     icon: <Shadcn />
    // }
]