import React, { type JSX } from "react";
import type { Task } from "../types";
// import { ScheduleItem } from "./ScheduleItem";
import { ScheduleCard } from "./ScheduleCard";

type ScheduleDisplayProps = {
    order_number: number;
    task: Task;
};

export function ScheduleDisplay({order_number, task}: ScheduleDisplayProps) : JSX.Element
{
    return (   <div>
            <ScheduleCard task={task} order_number={order_number} priority_tag={task.priority} />
        </div>
    )
}


