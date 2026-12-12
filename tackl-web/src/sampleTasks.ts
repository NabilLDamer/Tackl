import type { Task } from "./types"
// Array of five tasks
export const sampleTasksArray: Task[] = [
     {id: "t1", name:"Brush Teeth", description: "Brush your teeth in the morning", priority: "urgent", scheduledOn: "2026-10-15T14:30:00Z", deadlineDate:"2026-10-15T14:30:00Z", prerequisiteTasks: ["t2"], completed: false},
     {id: "t2", name:"Wake Up", description: "Wake up and get out of bed", priority: "urgent", scheduledOn: "2026-10-15T14:30:00Z", deadlineDate:"2026-10-15T14:30:00Z", prerequisiteTasks: [], completed: false},
     {id: "t3", name:"Wear clothes", description: "Put on clean clothes for the day", priority: "high", deadlineDate:"2026-10-15T14:30:00Z", prerequisiteTasks: ["t1", "t2"], completed: false},
     {id: "t4", name:"Have breakie", description: "Eat a healthy breakfast", priority: "high", deadlineDate:"2026-10-15T14:30:00Z", prerequisiteTasks: [], completed: false},
     {id: "t5", name:"Go to school", priority: "high", prerequisiteTasks: [], completed: false},
     {id: "t6", name:"Have lunch", description: "Eat a nutritious lunch at school", priority: "medium", deadlineDate:"2026-10-15T14:30:00Z", prerequisiteTasks: ["t5"], completed: false},
     {id: "t7", name:"Do homework", priority: "low", deadlineDate:"2026-10-15T14:30:00Z", prerequisiteTasks: ["t6"], completed: false}
]

export const sampleTasksArray2: Task[] = [
];