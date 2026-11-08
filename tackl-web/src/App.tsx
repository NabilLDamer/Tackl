import { buildSchedule } from "./scheduler";
import {sampleTasksArray} from "./sampleTasks";
// import {sampleTasksArray2} from "./sampleTasks";
import {ScheduleDisplay} from "./components/ScheduleList";

import "./App.css";

console.log("Vite");
console.log(sampleTasksArray)

console.log("Built schedule")


export default function App()
{
    const schedule= buildSchedule(sampleTasksArray);

    return (<div>
        <h1>
            Schedule
        </h1>
        <div>
        {

        schedule.length === 0 ? 
        <p>No tasks scheduled</p> 
        : 
            <ol>
                {schedule.map((task) => (
                    <ScheduleDisplay key={task.id} task={task} />
                ))}
            </ol>
        }
        </div>




        <div>

        <div className="schedule-item-card">
            <li>Sample Tasks</li>
        </div>



        </div>
    </div>);
}            