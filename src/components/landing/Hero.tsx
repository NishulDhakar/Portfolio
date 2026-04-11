import React from "react";
import { HeroConfig } from "@/config/Hero";
import { Link } from "next-view-transitions";
import Container from "@/components/common/Container";
import CV from "../svgs/CV";
import SendIcon from "../svgs/SendIcon";
import { Button } from "../ui/button";
import SpotifyNowPlaying from "./SpotifyNowPlaying";
import Image from "next/image";
import { ThemeToggleButton } from "../common/ThemeSwitch";

export default function Hero() {
    const { badge, socialsData } = HeroConfig;
    return (
        <Container className="relative z-10 rounded-2xl border p-6 sm:p-8 md-6 pt-14 sm:pt-12 bg-white/60 border-black/8 dark:bg-white/2 dark:border-white/8 opacity-100 transform-none mx-auto max-w-3xl">
            <div className="mb-4 flex items-center justify-between">
                <div className="">
                    <div className="flex items-center gap-1 flex-wrap">
                        <h1 className="font-space-grotesk text-xl sm:text-2xl font-semibold text-foreground">Nishul dhakar</h1>
                        <Image
                        src="/checkverify.svg"
                        alt="badge"
                        width={24}
                        height={24}
                        className="h-5 w-5"
                    />
                    </div>
                    <div className="h-5 overflow-hidden">
                        <p className="sm:block text-muted-foreground text-sm">Engineer • Developer • Builder</p>
                    </div>
                </div>
                <div>
                    <ThemeToggleButton
                        className="rounded-lg border border-border/50 bg-background/80 text-foreground hover:bg-accent hover:text-accent-foreground dark:bg-white/10 dark:hover:bg-white/20"
                        blur={false}
                    />

                </div>
            </div>

            <p className="text-sm sm:text-base text-foreground/70 leading-relaxed mb-5 sm:mb-6">
                Hey, I’m Nishul Dhakar. I build end-to-end products from idea to production. Working across frontend, backend, and AI systems, I own the full lifecycle design build deploy iterate focused on shippingreal results.
            </p> {/* <p>
                Tech stacks don’t scare me. I learn whatever the project needs. I like modern tools, AI, and figuring things out fast basically a professional problem solver with a keyboard.
            </p> */}
            <div className="flex flex-wrap gap-2 sm:gap-3 mb-5 sm:mb-6">
<Button variant={'default'} className="px-4 sm:px-5 py-3 sm:py-2.5 text-xs sm:text-xs font-medium main-button transition-all duration-300 ease-in-out hover:shadow-lg hover:scale-101 dark:text-white">
                    <CV />
                    <Link href={`/resume`}>Resume / CV</Link>
                </Button>
                <Button variant={'outline'} className="px-4 sm:px-5 py-3 sm:py-2.5 text-xs sm:text-xs font-medium transition-all duration-300 ease-in-out hover:shadow-lg hover:scale-101 dark:text-white">
                    <SendIcon />
                    <Link href={`/projects`}>All Projects</Link>
                </Button>
            </div>
            <div className="mt-8 sm:mb-4">
                <p className="text-xs sm:text-sm mb-2 sm:mb-3 dark:text-foreground">Me on <strong>Internet!</strong></p>
                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {socialsData.map((social) => (
                        <a key={social.url} href={social.url} target="_blank">
                            <Button variant={"outline"} className="px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-xl text-sx sm:text-sm flex items-center">
                                {social.icon}
                                {social.name}
                            </Button>
                        </a>
                    ))}
                </div>
            </div>
            <SpotifyNowPlaying />
        </Container>
    )
}