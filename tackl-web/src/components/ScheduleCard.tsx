import type { JSX } from "react/jsx-runtime";
import "../App.css";
import type { PriorityTag, Task } from "../types";
import { PriorityBadge } from "./PriorityBadge";
import { getBackgroundColor } from "./helpers/BackGroundColourHelper";
type ScheduleCardProps = {
    task: Task;
    order_number: number; 
    priority_tag: PriorityTag
};


//Rework priority badge to tell us what the background of the card should be; that way we can ensure dynamic styling of the card based on priority.

export function ScheduleCard({task, order_number, priority_tag}: ScheduleCardProps): JSX.Element
{
    return (
        <div className="schedule-item-card" style={{ backgroundColor: getBackgroundColor({ PriorityTag: priority_tag }) }}>
            <div className="row">
                <div className="circle_number">
                    <p className="bold_title" style={{ color: "var(--ink-colour)"}}>{order_number}</p>
                </div>
                <div>
                    <div className="row">
                        <p className="bold_title">{task.name}</p>
                        <p><PriorityBadge priority={task.priority} /></p>
                        <p>{task.deadlineDate ? new Date(task.deadlineDate).toLocaleString() : "No deadline"}</p>
                    </div>
                </div>    

            </div>
            </div>
    )
}