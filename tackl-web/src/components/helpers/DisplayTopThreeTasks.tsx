import "react/jsx-runtime";

import type { JSX } from "react/jsx-runtime";
import type { Task } from "../../types";

type DisplayTopThreeTasksProps = {
    tasks: Task[];
}

export function DisplayTopThreeTasks(props: DisplayTopThreeTasksProps): JSX.Element
{
    return (

        <div className="chip-row">
            {props.tasks.slice(0, 3).map((task, index) => (
                <div key={index} className="chip">
                    {task.name}
                </div>
            ))}

        </div>


    );

}
