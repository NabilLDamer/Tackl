
// Array of five tasks
const tasksArray: Task[] = [
     {id: "t1", name:"Brush Teeth", priority: "urgent", scheduledOn: "2026-10-15T14:30:00Z", deadlineDate:"2026-10-15T14:30:00Z", prerequisiteTasks: ["t2"]},
     {id: "t2", name:"Wake Up", priority: "urgent", scheduledOn: "2026-10-15T14:30:00Z", deadlineDate:"2026-10-15T14:30:00Z", prerequisiteTasks: []},
     {id: "t3", name:"Wear clothes", priority: "high", deadlineDate:"2026-10-15T14:30:00Z", prerequisiteTasks: ["t1", "t2"]},
     {id: "t4", name:"Heave breakie", priority: "high", deadlineDate:"2026-10-15T14:30:00Z", prerequisiteTasks: []},
     {id: "t5", name:"Go to school", priority: "high", prerequisiteTasks: []}
]
