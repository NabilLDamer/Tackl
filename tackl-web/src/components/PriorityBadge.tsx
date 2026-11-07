import type { JSX } from "react/jsx-runtime";
import type {PriorityTag} from "../types";



type PriorityBadgeProps = {
    priority: PriorityTag;
};

export function PriorityBadge({priority}: PriorityBadgeProps): JSX.Element
{
    let badgeColor: string;
    switch(priority)
    {
        case "urgent":
            badgeColor = "red";
            break;
        case "high":
            badgeColor = "orange";
            break;
        case "medium":
            badgeColor = "yellow";
            break;
        case "low":
            badgeColor = "green";
            break;
        default:
            badgeColor = "gray";
    }
    return <span style={{ backgroundColor: badgeColor }}>Priority: {priority}</span>;
}