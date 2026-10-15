
// Created the priority tag, I used strings for usability preferences (better than 1 - 5 because they may be subjective)
type PriorityTag = "urgent" | "high" | "medium" | "low"


// Creating a rank table to translate the tags into numerical values
const RankTable: Record<PriorityTag, number> = {
    urgent: 0,
    high: 1, 
    medium: 2, 
    low: 3,
};

// Modularisation, used fore string of ids, represents the tasks that NEED to be completed BEFORE accessing the current task
type PreRequisite = string[]

type Task = {
    id: string;
    name: string;
    priority: PriorityTag;
    scheduledOn?: string;
    deadlineDate?: string; // ISO 8601 timestamp
    prerequisiteTasks: PreRequisite;

}

// Array of five tasks
const tasksArray: Task[] = [
     {id: "t1", name:"Brush Teeth", priority: "urgent", scheduledOn: "2026-10-15T14:30:00Z", deadlineDate:"2026-10-15T14:30:00Z", prerequisiteTasks: ["t2"]},
     {id: "t2", name:"Wake Up", priority: "urgent", scheduledOn: "2026-10-15T14:30:00Z", deadlineDate:"2026-10-15T14:30:00Z", prerequisiteTasks: []},
     {id: "t3", name:"Wear clothes", priority: "high", deadlineDate:"2026-10-15T14:30:00Z", prerequisiteTasks: ["t1", "t2"]},
     {id: "t4", name:"Heave breakie", priority: "high", deadlineDate:"2026-10-15T14:30:00Z", prerequisiteTasks: []},
     {id: "t5", name:"Go to school", priority: "high", prerequisiteTasks: []}
]

// Return type for when building the Maps. 
type StructureMaps = {
    inDegreeMap: Map<string, number>;
    tasksUnlockedBy: Map<string, string[]>;
}


function readyTASKS(task_array: Task[]): Task[] {
    return task_array.filter((task) => task.prerequisiteTasks.length === 0)
}

function prettyPrint(task_object: Task): void {
    console.log(`ID: ${task_object.id}, Name: ${task_object.name}, Priority: ${task_object.priority}${task_object.scheduledOn !== undefined ? `, Scheduled On: ${task_object.scheduledOn},` : ""}${task_object.deadlineDate !== undefined ? `, Deadline: ${task_object.deadlineDate}` : ""}`)

}

const answer =  readyTASKS(tasksArray);

answer.forEach(task=>{prettyPrint(task)})


// This function will build the indegree map
function buildMapsStructures(tasksArray: Task[]): StructureMaps 
{
    const inDegreeMap = new Map<string, number>();
    const tasksUnlockedBy = new Map<string, string[]>();


    // For each task, set the indegree to the length of prerequisites needed
     tasksArray.forEach((task) => inDegreeMap.set(task.id, task.prerequisiteTasks.length));
     
     // Nested array accessing
     // For each task, access the prerequisite (if the length is greater than 0), and for each prerequisite add to the unlocks that unlock THIS task
     tasksArray.forEach((task)=> {


        task.prerequisiteTasks.forEach((prerequisite => {

            if(!tasksUnlockedBy.has(prerequisite))
            {
                tasksUnlockedBy.set(prerequisite, []);
            }        
            tasksUnlockedBy.get(prerequisite)?.push(task.id);
                
        }))
            
        
     })

    
    return {inDegreeMap, tasksUnlockedBy};


}

const {inDegreeMap, tasksUnlockedBy } = buildMapsStructures(tasksArray);

console.log(inDegreeMap);

console.log(tasksUnlockedBy);

// Now write a function that returns the indivial rank

function returnRank(tag: PriorityTag): number {
    return RankTable[tag];
}

console.log(returnRank("urgent"));

// Now writing the comparator - it takes two items, a & b, and returns negative if a is first, positive if b is first, and 0 if they're the same. 
function compare(taskOne: Task, taskTwo: Task): number
{
    const rankOne = returnRank(taskOne.priority);
    const rankTwo = returnRank(taskTwo.priority);

    if(rankOne < rankTwo)
    {
        console.log(`Do ${taskOne} first because its rank is ${rankOne}`);
        return -1;
    }
    else if(rankTwo < rankOne)
    {
        console.log(`Do ${taskTwo} first because its rank is ${rankTwo}`);
        return 1;
    }
    else if(rankOne == rankTwo)
    {
        // We compare via dates
        const deadlineDateOne = taskOne?.deadlineDate;
        const deadlineDateTwo = taskTwo?.deadlineDate;

        if (deadlineDateOne !== undefined)
        {
            if(deadlineDateTwo !== undefined)
            {
                return deadlineDateOne < deadlineDateTwo ? -1 : +1
            }
            else
            {
                return -1;
            }
        }
        if (deadlineDateOne === undefined && deadlineDateTwo !== undefined)
        {
            return +1;
        }
        
       
    }

    return 0;
}

console.log(compare(tasksArray[3], tasksArray[2]));