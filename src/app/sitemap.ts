import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/Meta";

const routes = ["", "/projects", "/blogs", "/resume", "/work-experience", "/about", "/books", "/movies", "/favourite"];

export default function sitemap(): MetadataRoute.Sitemap {
    return routes.map((route) => ({
        url: `${siteConfig.url}${route}`,
        lastModified: new Date(),
        priority: route === "" ? 1 : 0.7,
    }));
}
