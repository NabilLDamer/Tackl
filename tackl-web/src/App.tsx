import { buildSchedule } from "./scheduler";
import {sampleTasksArray} from "./sampleTasks";

console.log("Vite");
console.log(sampleTasksArray)

console.log("Built schedule")
const schedule= buildSchedule(sampleTasksArray);

console.log(schedule);

export default function App()
{
    return <div>Hello</div>;
}