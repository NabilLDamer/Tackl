import React, { type JSX } from "react";
import type { Task } from "../types";
import { ScheduleItem } from "./ScheduleItem";

type ScheduleDisplayProps = {
    task: Task;
};

export function ScheduleDisplay({task}: ScheduleDisplayProps) : JSX.Element
{
    return (   <div>
            <ScheduleItem task={task} />
        </div>
    )
}


