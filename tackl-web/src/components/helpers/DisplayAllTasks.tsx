import "react/jsx-runtime";

import type { JSX } from "react/jsx-runtime";
import type { Task } from "../../types";
// import { Card } from "./Card";

type DisplayAllTasksProps = {
    tasks: Task[];
}

export function DisplayAllTasks(props: DisplayAllTasksProps): JSX.Element
{
    return (

        <div className="schedule-item-card">

            <div className="chip-row">
            {props.tasks.map((task, index) => (
                <div key={index} className="chip">
                    {task.name}
                </div>
            ))}

        </div>


            

        </div>
    
    );

}
