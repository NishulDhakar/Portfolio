import { GithubIcon } from "@/components/svgs/GitHub";
import { TwitterIcon } from "@/components/svgs/Twitter";
import { LinkedinIcon } from "@/components/svgs/Linkdedin";
import { AtSignIcon } from "@/components/svgs/Mail";
import { TelegramIcon } from "@/components/svgs/Telegram";
import { CalendarIcon, Instagram } from "lucide-react";

export const HeroConfig = {
    badge: '/assets/india-badge.png',
    socialsData: [
              {
            icon: <AtSignIcon />,
            url: 'mailto:nishuldhakar123@gmail.com',
            name: 'Email',
            emailDisplay: 'nishuldhakar123@gmail.com',
        },
        {
            icon: <GithubIcon />,
            url: 'https://github.com/NishulDhakar',
            name: 'GitHub',
            previewImage: '/Socials/GitHub1.webp',
        },
        {
            icon: <LinkedinIcon />,
            url: 'https://www.linkedin.com/in/nishuldhakar/',
            name: 'Linkedin',
            previewImage: '/Socials/Linkedin1.webp',
        },
        {
            icon: <TwitterIcon />,
            url: 'https://twitter.com/nishuldhakar',
            name: 'Twitter',
            previewImage: '/Socials/x.webp',
        },
        {
            icon: <Instagram />,
            url: 'https://www.instagram.com/nishul.dev/',
            name: 'Insta',
            previewImage: '/Socials/Instagram1.webp',
        },
          {
            icon: <TelegramIcon />,
            url: 'https://t.me/nishuldhakar',
            name: 'Telegram',
            usernameDisplay: '@nishuldhakar',
        },

        // {
        //     icon: <CalendarIcon />,
        //     url: 'https://cal.com/nishuldhakar/15min',
        //     name: 'Book a call',
        //     previewImage: '/Socials/Calendar.webp',
        // }
    ],
};