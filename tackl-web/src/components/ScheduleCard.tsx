import type { JSX } from "react/jsx-runtime";
import "../App.css";
import type { PriorityTag, Task } from "../types";
import { Tag } from "./Tag";
import { getBackgroundColor } from "./helpers/BackGroundColourHelper";
import { Card } from "./helpers/Card";
import { BinIcon, CheckIcon, LockIcon, PencilIcon } from "./helpers/Icons";
type ScheduleCardProps = {
    task: Task;
    order_number: number; 
    priority_tag: PriorityTag
    onDone: (id:string)=> void;
    onDelete: (id:string) => void;
};


//Rework priority badge to tell us what the background of the card should be; that way we can ensure dynamic styling of the card based on priority.

export function ScheduleCard({task, order_number, priority_tag, onDone, onDelete}: ScheduleCardProps): JSX.Element
{
    // Declaring constants here for easier and cleaner access to the task properties
        const deadlineLabel = task.deadlineDate
        ? `Due ${new Date(task.deadlineDate).toLocaleDateString("en-US", { month: "short", day: "numeric" })}`
        : "No deadline";

        const descLabel = task.description ? task.description : "No description";

        const prerequisiteLabel = task.prerequisiteTasks.length > 0 ? `Waiting on ${task.prerequisiteTasks.length > 1 ? `${task.prerequisiteTasks.length} tasks` : `1 task`}` : "Nothing blocks it";

        const waitingOnValue = task.prerequisiteTasks.length > 0;

    return (
        <div  className={waitingOnValue
                ? "schedule-item-card schedule-item-card--task schedule-item-card--locked"
                : "schedule-item-card schedule-item-card--task"}
            style={{ backgroundColor: getBackgroundColor({ PriorityTag: priority_tag }) }} >
            {order_number === 1 && <div className="tape"></div>}
            <div className="row">
                <div className="circle_number">
                    <p className="bold_title" style={{ color: "var(--ink-colour)", fontSize: "2rem" }}>{order_number}</p>
                </div>
                
                <div className="task-details">
                    <div className="row">
                        <Tag label={task.priority} />
                        <Tag label={deadlineLabel} />
                        <Tag label={prerequisiteLabel} waitingOn={waitingOnValue} />
                    </div>
                    <p className="task-title">{task.name}</p>
                    <p className="description">{descLabel}</p>
                    <div className="row">
                        <Card text={waitingOnValue ? `Locked until ${task.prerequisiteTasks.length} tasks are done` : "Done"} icon={waitingOnValue ? <LockIcon/> : <CheckIcon />} colour="--black-colour" textColour="--white-colour" onClick={() => { if (!waitingOnValue) onDone(task.id)}}/>
                        <Card text="Edit" icon={<PencilIcon />} colour="--white-colour" onClick={()=>{}} />
                        <Card text="Delete" icon={<BinIcon />} colour="--white-colour" onClick={()=> onDelete(task.id)} />
                    </div>
                </div>

            </div>
            </div>
    )
}