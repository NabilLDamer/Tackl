
// Created the priority tag, I used strings for usability preferences (better than 1 - 5 because they may be subjective)
export type PriorityTag = "urgent" | "high" | "medium" | "low"


// Modularisation, used fore string of ids, represents the tasks that NEED to be completed BEFORE accessing the current task
type PreRequisite = string[]

export type Task = {
    id: string;
    name: string;
    priority: PriorityTag;
    description?: string;
    scheduledOn?: string;
    deadlineDate?: string; // ISO 8601 timestamp
    prerequisiteTasks: PreRequisite;
    completed: boolean;

}

// discriminated union, with the discriminator being "kind"
// type Problem = 
// | {kind: "duplicate-id"; id:string}
// | {kind: "missing-prerequisite"; stepId: string, missingId: string};

// type PlanResult = 
// | {ok: true; plan: string[]}
// | {ok: false; problems: Problem[]};

// Return type for when building the Maps. 
export type StructureMaps = {
    inDegreeMap: Map<string, number>;
    tasksUnlockedBy: Map<string, Task[]>;
}


