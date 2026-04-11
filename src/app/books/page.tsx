"use client";

import Container from "@/components/common/Container";
import Image from "next/image";

interface Book {
    title: string;
    author: string;
    cover: string;
}

interface BookSection {
    label: string;
    icon: string;
    books: Book[];
}

const bookSections: BookSection[] = [
    {
        label: "Reading",
        icon: "📖",
        books: [
            {
                title: "Atomic Habits",
                author: "James Clear",
                cover: "/books/atomic-habits.jpg",
            },
        ],
    },
    {
        label: "Read",
        icon: "📚",
        books: [
            {
                title: "Deep Work",
                author: "Cal Newport",
                cover: "/books/deep-work.jpg",
            },
            {
                title: "The Psychology of Money",
                author: "Morgan Housel",
                cover: "/books/psychology-of-money.jpg",
            },
        ],
    },
    {
        label: "To Read",
        icon: "📋",
        books: [
            {
                title: "The Pragmatic Programmer",
                author: "David Thomas & Andrew Hunt",
                cover: "/books/pragmatic-programmer.jpg",
            },
            {
                title: "The Almanack of Naval Ravikant",
                author: "Eric Jorgenson",
                cover: "/books/almanack-naval.jpg",
            },
        ],
    },
];

function BookCard({ book }: { book: Book }) {
    return (
        <div className="group relative aspect-[2/3] w-full overflow-hidden rounded-xl border border-border/30 bg-muted/30 dark:border-white/8 transition-all duration-300 hover:shadow-lg hover:border-border dark:hover:border-white/20">
            <Image
                src={book.cover}
                alt={book.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 640px) 45vw, (max-width: 768px) 30vw, 180px"
            />
            {/* Hover overlay */}
            <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/85 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-3 sm:p-4">
                <h3 className="font-space-grotesk text-sm sm:text-base font-semibold text-white leading-tight">
                    {book.title}
                </h3>
                <p className="text-xs sm:text-sm text-white/70 mt-0.5">
                    {book.author}
                </p>
            </div>
        </div>
    );
}

export default function BooksPage() {
    return (
        <Container className="py-16 px-4 sm:px-6 bg-background/65">
            <div className="max-w-3xl mx-auto space-y-10">
                {/* Header */}
                <div className="space-y-2">
                    <h1 className="font-space-grotesk text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
                        Books
                    </h1>
                    <p className="text-muted-foreground text-sm sm:text-base leading-relaxed max-w-xl">
                        A collection of books that made me pause, think, and see things differently.
                        Some for growth, some for curiosity, and some that just stayed with me.
                    </p>
                </div>

                {/* Sections */}
                {bookSections.map((section) => (
                    <div key={section.label} className="space-y-4">
                        <div className="flex items-center gap-2">
                            <span className="text-base">{section.icon}</span>
                            <h2 className="font-space-grotesk text-sm sm:text-base font-semibold text-foreground">
                                {section.label}
                            </h2>
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
                            {section.books.map((book) => (
                                <BookCard key={book.title} book={book} />
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </Container>
    );
}
