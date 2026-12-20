import type { JSX } from "react/jsx-runtime";
import type { Task } from "../types";
import { Tag } from "./Tag";
import { Card } from "./helpers/Card";
import { Button } from "./helpers/Button";


type FormProps = {
    colour: string;

}

export function Form(props: FormProps): JSX.Element
{
    return (
        <div className="schedule-item-card" style={{ backgroundColor: `var(${props.colour})`, height: "40rem" }}>
            
            <div>    
                <text style={{fontFamily: "Space Mono", fontSize: "1.25rem", fontWeight: "bold" }}>Stick a Task on</text>
            </div>

            <div className="column" style={{gap: "0.5rem", marginTop: "1rem", alignItems: "flex-start"}}>
                    
                    <div className="column" style={{gap: "0.5rem", alignItems: "flex-start", width: "100%"}}>
                        <text style={{fontFamily: "Space Mono", fontSize: "1.25rem", fontWeight: "bold"}}>What?</text>
                        <div style={{display: "flex", alignItems: "center", flexDirection: "column", alignSelf: "stretch", gap: "0.5rem", fontFamily: "Space Mono", fontSize: "1rem", fontWeight: "bold"}}>
                            <Tag label="Task Name" />
                        </div>
                    </div>

                    <div>
                        <text style={{fontFamily: "Space Mono", fontSize: "1.25rem", fontWeight: "bold"}}>How big a deal?</text>
                        <div className="row" style={{gap: "0.5rem", marginTop: "0.5rem"}}>
                            <Card text="Urgent" colour="--pink-colour" />
                            <Card text="High" colour="--yellow-colour" />
                            <Card text="Medium" colour="--blue-colour" />
                            <Card text="Low" colour="--white-colour" />
                        </div>
                    </div>

                    <div>

                        <text style={{fontFamily: "Space Mono", fontSize: "1.25rem", fontWeight: "bold"}}>By When?</text>


                    </div>




                    <div>

                        <text style={{fontFamily: "Space Mono", fontSize: "1.25rem", fontWeight: "bold"}}>Needs First?</text>



                    </div>



                    <div>

                        <Button text="Add to Board" colour="--white-colour" onClick={function (): void {
                        throw new Error("Function not implemented.");
                    } } buttonColour="--black-colour" />






                    </div>
            </div>
        
        
        
        
        
        
        </div>
    )
}