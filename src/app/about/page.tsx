import { generateMetadata as getMetadata } from "@/config/Meta";

export const metadata = getMetadata("/about");

export default function About() {
  return (
    <main className="min-h-screen bg-white dark:bg-black">
      <div className="container mx-auto px-4 py-20">
        <h1 className="text-4xl font-bold mb-8">About</h1>
        <p className="text-lg text-gray-700 dark:text-gray-300">
          Hi I am Nishul - I am writing this page so explore more pages now
        </p>
      </div>
    </main>
  );
}
