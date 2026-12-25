import type { JSX, ReactNode } from "react";

// Shared settings for every icon. currentColor = same colour as the button text.
function Icon({ children }: { children: ReactNode }): JSX.Element {
    return (
        <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor"
             strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {children}
        </svg>
    );
}

export function CheckIcon(): JSX.Element {
    return <Icon><path d="M4 12.5l5 5L20 6.5" /></Icon>;
}

export function PencilIcon(): JSX.Element {
    return <Icon><path d="M4 20l1-5L16 4l4 4L9 19l-5 1zM14 6l4 4" /></Icon>;
}

export function BinIcon(): JSX.Element {
    return <Icon><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5" /></Icon>;
}

export function LockIcon(): JSX.Element {
    return <Icon><path d="M6 11h12a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1zM8 11V7a4 4 0 0 1 8 0v4" /></Icon>;
}
