import type { JSX } from "react/jsx-runtime";
import "../App.css";
import type { Task } from "../types";
import { PriorityBadge } from "./PriorityBadge";

type ScheduleCardProps = {
    task: Task;
    order_number: number;
};

export function ScheduleCard({task, order_number}: ScheduleCardProps): JSX.Element
{
    return (
        <div className="schedule-item-card">
            <div className="row">
                <div className="circle_number">
                    <p className="bold_title" style={{ color: "var(--ink-colour)" }}>{order_number}</p>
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