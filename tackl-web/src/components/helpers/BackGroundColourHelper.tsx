import type { PriorityTag } from "../../types";




export function getBackgroundColor({ PriorityTag }: { PriorityTag: PriorityTag })
 {
    switch(PriorityTag) {
        case "urgent":
            return "#FF7AA8";
        case "high":
            return "#FFD93D";
        case "medium":
            return "#8FB0FF";
        case "low":
            return "#FFFFFF";
        default:
            return "#E4E0FF";
    }
}