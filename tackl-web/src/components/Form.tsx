import type { JSX } from "react/jsx-runtime";
import { Card } from "./helpers/Card";
import { Button } from "./helpers/Button";
import TextInputField from "./helpers/TextInputField";
import type { Task } from "../types";
import { DisplayTopThreeTasks } from "./helpers/DisplayTopThreeTasks";
import { useState } from "react";
import type { PriorityTag } from "../types";

import { formatDate } from "./helpers/dateFunction";
import { DisplayAllTasks } from "./helpers/DisplayAllTasks";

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
    
    function handleAdd() {
        if (name.trim() !== "") 
            {
                props.onAddTask({ id: crypto.randomUUID(), name, priority: priority, deadlineDate: formatDate(dueDate), prerequisiteTasks: [], completed: false, description: description });
                setName("");
                setDueDate("");
                setDescription("");
                setPriority("urgent");
        }
        else
        {
            return alert("Please enter a task name before adding.");
        }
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
                            <TextInputField placeholder="Nov 30" value={dueDate} onChange={setDueDate} />
                        </div>


                    </div>

                    <div style={{ width: "100%", position: "relative" }}>
                        <div className="row" style={{ justifyContent: "space-between", padding: "5px" }}>
                            <p style={{fontFamily: "Space Mono", fontSize: "1.25rem", fontWeight: "bold"}}>Needs First?</p>
                            <Button text={showAll ? "Close" : "Load more"} className="chip" colour="--ink-colour" buttonColour="--white-colour" onClick={() => setShowAll(!showAll)} />
                        </div>

                        <DisplayTopThreeTasks tasks={props.schedule.slice(0, 3)} />

                        {showAll && (
                            <div className="overlay">
                                <DisplayAllTasks tasks={props.schedule} />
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