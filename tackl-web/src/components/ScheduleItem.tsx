import { type JSX } from "react";
import type { Task } from "../types";
import {PriorityBadge} from "./PriorityBadge";

// I think this will provide details about the task, such as name, priority, and scheduled time.

type scheduleItemProps = {
    task: Task;
};


export function ScheduleItem({task}: scheduleItemProps): JSX.Element
{
    return (
        <> 
            <li>
                <p>Task Name: {task.name}</p>
                <p>{PriorityBadge({ priority: task.priority })}</p>
                <p>Scheduled On: {task.scheduledOn ? new Date(task.scheduledOn).toLocaleString() : "Not scheduled"}</p>
                <p>Deadline: {task.deadlineDate ? new Date(task.deadlineDate).toLocaleString() : "No deadline"}</p>
                <p>Prerequisites: {task.prerequisiteTasks.length > 0 ? task.prerequisiteTasks.join(", ") : "None"}</p>
                <p>Status: {task.completed ? "Completed" : "Incomplete"}</p>
            </li>
        </>
    )
}   