import type { JSX } from "react/jsx-runtime";


type ButtonProps ={
    text: string;
    colour: string;
    onClick: () => void;
    buttonColour: string;
    style?: React.CSSProperties | React.ClassAttributes<HTMLDivElement>;
}


export function Button({text, colour, onClick, buttonColour, style}: ButtonProps): JSX.Element
{
    return (
        <div className="schedule-item-card--button" style={{ backgroundColor: `var(${buttonColour})`, cursor: "pointer", ...style }} onClick={onClick}>
            <text style={{ color: `var(${colour})` }}>{text}</text>
        </div>
    )
}