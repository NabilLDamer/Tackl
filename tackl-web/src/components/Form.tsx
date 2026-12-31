import type { JSX } from "react/jsx-runtime";
import { Card } from "./helpers/Card";
import { Button } from "./helpers/Button";
import TextInputField from "./helpers/TextInputField";
import type { Task } from "../types";
// import { DisplayTopThreeTasks } from "./helpers/DisplayTopThreeTasks";
import { useState } from "react";
import type { PriorityTag } from "../types";

// import { DisplayAllTasks } from "./helpers/DisplayAllTasks";
import { TaskChips } from "./helpers/TaskChip";

type FormProps = {
    colour: string;
    schedule: Task[];
    onAddTask: (task: Task) => void;

}

export function Form(props: FormProps): JSX.Element
{
    const [name, setName] = useState("");
    const [dueDate, setDueDate] = useState("");
    const [description, setDescription] = useState("");
    const [priority, setPriority] = useState<PriorityTag>("urgent");
    const [showAll, setShowAll] = useState<boolean>(false)
    const [prerequisites, setPrerequisites] = useState<string[]>([]);
    
    function handleAdd() 
    {
        const today = new Date().toLocaleDateString("en-CA"); // "YYYY-MM-DD"

        if (name.trim() === "") 
        {
                return alert("Please enter a task name before adding.");
        }
        else if (dueDate && dueDate < today)        
        {
                return alert("Please enter a valid date for this task (This year onwards).");
        }
        else
        {
            
                const deadlineDate = dueDate ? `${dueDate}T23:59:00` : undefined
                props.onAddTask({ id: crypto.randomUUID(), name, priority: priority, deadlineDate: deadlineDate, prerequisiteTasks: prerequisites, completed: false, description: description });
                setName("");
                setDueDate("");
                setDescription("");
                setPriority("urgent");
                setPrerequisites([]);

        }
    }


    function handleTaskDependency(id:string) {
        setPrerequisites(
            prerequisites.includes(id) ? prerequisites.filter((p)=> p !== id) 
            : [...prerequisites, id]
        );
    }
    return (
        <div className="schedule-item-card" style={{ backgroundColor: `var(${props.colour})`, height: "40rem" }}>
            <div className="tape"></div>
            <div>    
                <p style={{fontFamily: "Space Mono", fontSize: "1.25rem", fontWeight: "bold" }}>Stick a Task on</p>
            </div>

            <div className="column" style={{gap: "0.5rem", marginTop: "1rem", alignItems: "flex-start"}}>
                    
                    <div className="column" style={{gap: "0.5rem", alignItems: "flex-start", width: "100%"}}>
                        <label htmlFor="task-name" style={{fontFamily: "Space Mono", fontSize: "1.25rem", fontWeight: "bold"}}>What?</label>
                        <div style={{display: "flex", alignItems: "center", flexDirection: "column", alignSelf: "stretch", gap: "0.5rem", fontFamily: "Space Mono", fontSize: "1rem", fontWeight: "bold"}}>
                            <TextInputField id="task-name" placeholder="Shower" value={name} onChange={setName} /> 
                        </div>
                    </div>

                    <div>
                        <p style={{fontFamily: "Space Mono", fontSize: "1.25rem", fontWeight: "bold"}}>How big a deal?</p>
                        <div className="row" style={{gap: "0.5rem", marginTop: "0.5rem"}}>
                            
                            <Card text="Urgent" colour="--pink-colour"   selected={priority === "urgent"} onClick={() => setPriority("urgent")} />
                            <Card text="High" colour="--yellow-colour" selected={priority === "high"} onClick={() => setPriority("high")} />
                            <Card text="Medium" colour="--blue-colour" selected={priority === "medium"} onClick={() => setPriority("medium")} />
                            <Card text="Low" colour="--white-colour" selected={priority === "low"} onClick={() => setPriority("low")} />

                        </div>
                    </div>

                    <div style={{display: "flex", flexDirection: "column", gap: "0.5rem", alignItems: "flex-start", width: "100%"}}>

                        <p style={{fontFamily: "Space Mono", fontSize: "1.25rem", fontWeight: "bold"}}>By When?</p>

                        <div style={{display: "flex", alignItems: "center", flexDirection: "column", alignSelf: "center", gap: "0.5rem", fontFamily: "Space Mono", fontSize: "1rem", fontWeight: "bold"}}>
                            <TextInputField placeholder="Nov 30" value={dueDate} onChange={setDueDate} type="date" />
                        </div>


                    </div>

                    <div style={{ width: "100%", position: "relative" }}>
                        <div className="row" style={{ justifyContent: "space-between", padding: "5px" }}>
                            <p style={{fontFamily: "Space Mono", fontSize: "1.25rem", fontWeight: "bold"}}>Needs First?</p>
                            <Button text={showAll ? "Close" : "Load more"} className="chip" colour="--ink-colour" buttonColour="--white-colour" style={{backgroundColor: 'transparent'}} onClick={() => setShowAll(!showAll)} />
                        </div>

                        <TaskChips tasks={props.schedule.slice(0, 3)} selectedIds={prerequisites} onToggle={handleTaskDependency} />

                        {showAll && (
                            <div className="overlay">
                                <TaskChips tasks={props.schedule} selectedIds={prerequisites} onToggle={handleTaskDependency} />
                            </div>
                        )}
                    </div>

                    <div style={{display: "flex", flexDirection: "column", gap: "0.5rem", alignItems: "flex-start", width: "100%", padding: "10px"}}>


                        <p style={{fontFamily: "Space Mono", fontSize: "1.25rem", fontWeight: "bold"}}>Description</p>
                        <div style={{display: "flex", alignItems: "center", flexDirection: "column", alignSelf: "center", gap: "0.5rem", fontFamily: "Space Mono", fontSize: "1rem", fontWeight: "bold"}}>
                            <TextInputField id="task-description" placeholder="Describe the task..." value={description} onChange={setDescription}/> 
                        </div>

                    </div>


                    <div style={{alignSelf: "center", marginTop: "1rem"}}>
                        <Button text="Add to Board" colour="--white-colour" onClick={handleAdd} buttonColour="--black-colour"/>    
                    </div>
            </div>
        
        </div>
    )
}