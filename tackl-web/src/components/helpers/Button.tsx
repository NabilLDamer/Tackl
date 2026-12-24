import type { CSSProperties, JSX, ReactNode } from "react";


type ButtonProps ={
    text: string;
    icon?: ReactNode;          // shown before the text
    colour: string;            // text colour
    buttonColour: string;      // background colour
    onClick: () => void;
    className?: string;
    selected?: boolean;
    style?: CSSProperties;
}


export function Button({text, icon, colour, buttonColour, onClick, className = "schedule-item-card--button", selected, style}: ButtonProps): JSX.Element
{
    // line up the icon and text side by side, only when there is an icon
    const iconLayout: CSSProperties = icon ? { display: "inline-flex", flexDirection: "row", alignItems: "center", gap: "0.4rem" } : {};

    return (
        <button
            type="button"
            className={className}
            style={{ color: `var(${colour})`, backgroundColor: `var(${buttonColour})`, cursor: "pointer", ...iconLayout, ...style }}
            aria-pressed={selected}
            onClick={onClick}
        >
            {icon}
            {text}
        </button>
    )
}
