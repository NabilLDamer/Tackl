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

    return (
    <div>
            <div className="row">
                <div className="schedule-item-card" style ={{backgroundColor: "var(--yellow-colour)", transform: "rotate(-5deg)", margin: "50px", width: "300px" }}>
                    <h1 className="schedule-title" style={{ color: "var(--ink-colour)" }}>TACKL</h1>
                </div>
                <h2>Your to-do list, but it knows that you cannot wear clothes before you wake up.</h2>
            
            </div>
        
        <div>
            {

            schedule.length === 0 ? 
            <p>No tasks scheduled</p> 
            : 
                <ol>
                    {schedule.map((task, index) => (
                        <ScheduleDisplay key={task.id} task={task} order_number={index + 1} />
                    ))}
                </ol>
            }
        </div>

    </div>
    
);
}            