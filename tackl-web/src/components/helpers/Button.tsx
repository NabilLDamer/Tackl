import type { JSX } from "react/jsx-runtime";


type ButtonProps ={
    text: string;
    colour: string;
    onClick: () => void;
    buttonColour: string;
}


export function Button({text, colour, onClick, buttonColour}: ButtonProps): JSX.Element
{
    return (
        <div className="schedule-item-card--button" style={{ backgroundColor: `var(${buttonColour})`, cursor: "pointer" }} onClick={onClick}>
            <text style={{ color: `var(${colour})` }}>{text}</text>
        </div>
    )
}