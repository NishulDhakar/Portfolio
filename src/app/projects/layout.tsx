import { generateMetadata as getMetadata } from "@/config/Meta";

export const metadata = getMetadata("/projects");

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
