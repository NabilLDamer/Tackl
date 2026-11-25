import type { JSX } from "react/jsx-runtime";
import type {PriorityTag} from "../types";


type PriorityBadgeProps = {
    priority: PriorityTag;
};

export function PriorityBadge({priority}: PriorityBadgeProps): JSX.Element
{
    return <span>Priority: {priority}</span>;
}