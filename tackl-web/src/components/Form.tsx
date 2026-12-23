import type { JSX } from "react/jsx-runtime";
import { Card } from "./helpers/Card";
import { Button } from "./helpers/Button";
import TextInputField from "./helpers/TextInputField";
import type { Task } from "../types";
import { DisplayTopThreeTasks } from "./helpers/DisplayTopThreeTasks";
import { useState } from "react";
import type { PriorityTag } from "../types";

import { formatDate } from "./helpers/dateFunction";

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
                            
                            <Button text="Urgent" colour="--ink-colour" onClick={setPriority.bind(null, "urgent")} buttonColour="--pink-colour" />    

                            <button onClick={() => setPriority("high")}>
                                <Card text="High" colour="--yellow-colour"/>
                            </button>
                            <button onClick={() => setPriority("medium")}>
                                <Card text="Medium" colour="--blue-colour"/>
                            </button>
                            <button onClick={() => setPriority("low")}>
                                <Card text="Low" colour="--white-colour"/>
                            </button>
                        </div>
                    </div>

                    <div style={{display: "flex", flexDirection: "column", gap: "0.5rem", alignItems: "flex-start", width: "100%"}}>

                        <p style={{fontFamily: "Space Mono", fontSize: "1.25rem", fontWeight: "bold"}}>By When?</p>

                        <div style={{display: "flex", alignItems: "center", flexDirection: "column", alignSelf: "center", gap: "0.5rem", fontFamily: "Space Mono", fontSize: "1rem", fontWeight: "bold"}}>
                            <TextInputField placeholder="Nov 30" value={dueDate} onChange={setDueDate} />
                        </div>


                    </div>

                    <div>

                        <p style={{fontFamily: "Space Mono", fontSize: "1.25rem", fontWeight: "bold"}}>Needs First?</p>

                        <DisplayTopThreeTasks tasks={props.schedule} />



                    </div>

                    <div style={{display: "flex", flexDirection: "column", gap: "0.5rem", alignItems: "flex-start", width: "100%"}}>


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