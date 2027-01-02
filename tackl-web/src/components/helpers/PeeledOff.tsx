import type { Task } from "../../types";
import { Button } from "../helpers/Button";

type PeeledOffProps = {
    tasks: Task[];
    onPutBack: (id: string) => void;
};

export function PeeledOff({ tasks, onPutBack }: PeeledOffProps) {
    return (
        <div className="schedule-item-card" style={{ fontFamily: "var(--font-family)", backgroundColor: "var(--white-colour)" }}>
            <p style={{ fontSize: "1.25rem", fontWeight: "bold" }}>Peeled Off ({tasks.length})</p>

            {tasks.length === 0 ? (
                <p>Nothing yet</p>
            ) : (
                tasks.map((task) => (
                    <div key={task.id} className="row" style={{ width: "100%", justifyContent: "space-between" }}>
                        <span style={{ textDecoration: "line-through" }}>{task.name}</span>
                        <Button text="Put back" className="chip" colour="--ink-colour" buttonColour="--white-colour" onClick={() => onPutBack(task.id)} />
                    </div>
                ))
            )}
        </div>
    );
}