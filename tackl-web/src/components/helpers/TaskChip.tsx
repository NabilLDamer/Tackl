import type { Task } from "../../types";
import { Button } from "./Button";

type TaskChipsProps = {
    tasks: Task[];
    selectedIds: string[];
    onToggle: (id: string) => void;
};


export function TaskChips({ tasks, selectedIds, onToggle }: TaskChipsProps) {
    return (
        <div className="chip-row">
            {tasks.map((task) => {
                const selected = selectedIds.includes(task.id);
                return (
                    <Button
                        key={task.id}
                        text={task.name}
                        className="chip"
                        selected={selected}
                        colour={selected ? "--white-colour" : "--ink-colour"}
                        buttonColour={selected ? "--ink-colour" : "--white-colour"}
                        onClick={() => onToggle(task.id)}
                    />
                );
            })}
        </div>
    );
}