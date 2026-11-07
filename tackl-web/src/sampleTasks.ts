import type { Task } from "./types"
// Array of five tasks
export const sampleTasksArray: Task[] = [
     {id: "t1", name:"Brush Teeth", priority: "urgent", scheduledOn: "2026-10-15T14:30:00Z", deadlineDate:"2026-10-15T14:30:00Z", prerequisiteTasks: ["t2"], completed: false},
     {id: "t2", name:"Wake Up", priority: "urgent", scheduledOn: "2026-10-15T14:30:00Z", deadlineDate:"2026-10-15T14:30:00Z", prerequisiteTasks: [], completed: false},
     {id: "t3", name:"Wear clothes", priority: "high", deadlineDate:"2026-10-15T14:30:00Z", prerequisiteTasks: ["t1", "t2"], completed: false},
     {id: "t4", name:"Have breakie", priority: "high", deadlineDate:"2026-10-15T14:30:00Z", prerequisiteTasks: [], completed: false},
     {id: "t5", name:"Go to school", priority: "high", prerequisiteTasks: [], completed: false}
]

export const sampleTasksArray2: Task[] = [
];