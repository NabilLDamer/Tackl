import type { JSX } from "react/jsx-runtime";
import { Card } from "./helpers/Card";
import { Button } from "./helpers/Button";
import TextInputField from "./helpers/TextInputField";
import type { Task } from "../types";
import { DisplayTopThreeTasks } from "./helpers/DisplayTopThreeTasks";

type FormProps = {
    colour: string;
    schedule: Task[];

}

export function Form(props: FormProps): JSX.Element
{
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
                            <TextInputField placeholder="Shower" />
                        </div>
                    </div>

                    <div>
                        <p style={{fontFamily: "Space Mono", fontSize: "1.25rem", fontWeight: "bold"}}>How big a deal?</p>
                        <div className="row" style={{gap: "0.5rem", marginTop: "0.5rem"}}>
                            <Card text="Urgent" colour="--pink-colour" />
                            <Card text="High" colour="--yellow-colour" />
                            <Card text="Medium" colour="--blue-colour" />
                            <Card text="Low" colour="--white-colour" />
                        </div>
                    </div>

                    <div style={{display: "flex", flexDirection: "column", gap: "0.5rem", alignItems: "flex-start", width: "100%"}}>

                        <p style={{fontFamily: "Space Mono", fontSize: "1.25rem", fontWeight: "bold"}}>By When?</p>

                        <div style={{display: "flex", alignItems: "center", flexDirection: "column", alignSelf: "center", gap: "0.5rem", fontFamily: "Space Mono", fontSize: "1rem", fontWeight: "bold"}}>
                            <TextInputField placeholder="Nov 30" />
                        </div>


                    </div>




                    <div>

                        <p style={{fontFamily: "Space Mono", fontSize: "1.25rem", fontWeight: "bold"}}>Needs First?</p>

                        <DisplayTopThreeTasks tasks={props.schedule} />



                    </div>


                    <div style={{alignSelf: "center", marginTop: "1rem"}}>
                        <Button text="Add to Board" colour="--white-colour" onClick={()=>{}} buttonColour="--black-colour"/>    
                    </div>
            </div>
        
        
        
        
        
        
        </div>
    )
}