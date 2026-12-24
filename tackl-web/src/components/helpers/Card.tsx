import type { CSSProperties, JSX, ReactNode } from "react";
import { Button } from "./Button";


type CardProps = {
    text: string;
    icon?: ReactNode;
    colour: string;            // background colour
    textColour?: string;
    selected?: boolean;
    onClick?: () => void;
    style?: CSSProperties;     // extra styling for the button
};


export function Card({text, icon, colour, textColour = "--ink-colour", selected, onClick, style}: CardProps): JSX.Element
{
    if (!onClick) {
        return (
            <div className="schedule-item-card" style={{ backgroundColor: `var(${colour})` }}>
                <span>{text}</span>
            </div>
        )
    }

    return (
        <Button
            text={text}
            icon={icon}
            colour={textColour}
            buttonColour={colour}
            className={selected ? "priority-button priority-button--selected" : "priority-button"}
            selected={selected}
            style={style}
            onClick={onClick}
        />
    )
}
