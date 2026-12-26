import { buildSchedule } from "./scheduler";
import {sampleTasksArray} from "./sampleTasks";
// import {sampleTasksArray2} from "./sampleTasks";
import {ScheduleDisplay} from "./components/ScheduleList";
import { useState } from "react";
import type { Task } from "./types";

import "./App.css";
// import { Card } from "./components/helpers/Card";
import { Form } from "./components/Form";
import { Card } from "./components/helpers/Card";

console.log("Vite");
console.log(sampleTasksArray)

console.log("Built schedule")


export default function App()
{    
    const [tasks, setTasks] = useState<Task[]>(sampleTasksArray);
    const schedule= buildSchedule(tasks);

    function handleAddTask(newTask: Task) {
        setTasks([...tasks, newTask]);
    }

    function handleDone(id:string)
    {
        setTasks(tasks.map((t)=> (t.id === id ? { ...t, completed: true } : t)));
    }

    function handleDelete(id:string)
    {
        setTasks(tasks.filter((t) => t.id !== id));
    }

    return (
    <div>
            <div className="row">
                <div className="schedule-item-card" style ={{backgroundColor: "var(--yellow-colour)", transform: "rotate(-5deg)", margin: "50px", width: "300px" }}>
                    <h1 className="schedule-title header" style={{ color: "var(--ink-colour)", fontSize: "2.5rem", width: "25%", padding: "0px", gap: "0rem", margin: "0px" }}>TACKL</h1>
                </div>
                <h2 className="header">Your to-do list, but it knows that you cannot wear clothes before you wake up.</h2>
            
            </div>

            <main className="board">
                <section>
                    {schedule.length === 0 ? (<p>No tasks scheduled</p>) : (
                        
                        schedule.map((task, index) => (
                            <ScheduleDisplay key={task.id} task={task} order_number={index + 1} unlocks={schedule.filter((t) => t.prerequisiteTasks.includes(task.id)).map((t) => t.name)} onDone={handleDone} onDelete={handleDelete}/>
                        
                        ))
                        
                    )}

                </section>

                <aside>
                    <Form colour="--mint-colour" schedule={schedule} onAddTask={handleAddTask}/>
                    

                    <Card text="Peeled Off" colour="--white-colour" />
                </aside>
                
            </main>

    </div>
    
);
}            