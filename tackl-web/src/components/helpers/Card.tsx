import type { JSX } from "react/jsx-runtime";


type CardProps = {
    text: string;
    colour: string;
};


export function Card({text, colour}: CardProps): JSX.Element
{
    return (
        <div className="schedule-item-card" style={{ backgroundColor: `var(${colour})` }}>
            <text>{text}</text>
        </div>
    )
}