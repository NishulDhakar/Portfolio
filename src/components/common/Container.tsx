import React from 'react';

export default function Container({
    children,
    className,
    noAnimation = false,
    ...props
}: {
    children: React.ReactNode;
    className?: string;
    noAnimation?: boolean;
}) {
    return (
        <div
            className={`relative container mx-auto max-w-3xl ${noAnimation ? '' : 'animate-fade-in-blur'} ${className}`}
            {...props}
        >
            {children}
        </div>
    )
}
