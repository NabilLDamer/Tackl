import { type JSX } from "react";
import type { Task } from "../types";
import { ScheduleCard } from "./ScheduleCard";

type ScheduleDisplayProps = {
    order_number: number;
    task: Task;
    unlocks: string[];
    onDone: (id:string)=> void;
    onDelete: (id:string) => void;
};

export function ScheduleDisplay({order_number, task, unlocks, onDone, onDelete}: ScheduleDisplayProps) : JSX.Element
{
    return (   
        <div>
            <ScheduleCard task={task} order_number={order_number} priority_tag={task.priority} onDone={onDone} onDelete={onDelete}/>
                {   unlocks.length > 0 && 
                    (
                        <div className="connector">Unlocks {unlocks.join(" + ")}</div>
                    )
                }
            
        </div>
    )
}


