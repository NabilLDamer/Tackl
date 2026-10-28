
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
    tasksUnlockedBy: Map<string, Task[]>;
}


function readyTasks(task_array: Task[]): Task[] {
    return task_array.filter((task) => task.prerequisiteTasks.length === 0)
}

function prettyPrint(task_object: Task): void {
    console.log(`ID: ${task_object.id}, Name: ${task_object.name}, Priority: ${task_object.priority}${task_object.scheduledOn !== undefined ? `, Scheduled On: ${task_object.scheduledOn},` : ""}${task_object.deadlineDate !== undefined ? `, Deadline: ${task_object.deadlineDate}` : ""}`)

}

const answer =  readyTasks(tasksArray);

answer.forEach(task=>{prettyPrint(task)})


// This function will build the indegree map
function buildMapsStructures(tasksArray: Task[]): StructureMaps 
{
    const inDegreeMap = new Map<string, number>();
    const tasksUnlockedBy = new Map<string, Task[]>();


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
            tasksUnlockedBy.get(prerequisite)?.push(task);
                
        }))
            
        
     })

    
    return {inDegreeMap, tasksUnlockedBy};


}

// const {inDegreeMap, tasksUnlockedBy } = buildMapsStructures(tasksArray);

// console.log(inDegreeMap);

// console.log(tasksUnlockedBy);

// Now write a function that returns the indivial rank

function returnRank(tag: PriorityTag): number {
    return RankTable[tag];
}

console.log(returnRank("urgent"));


// This is the comparator that we will use for distinguishing between tasks that will come first in the schedule.
// This ensures we have a correct min heap
// Notes Rules 3 and 4 re-check conditions that earlier steps already settled. After the “exactly one has a deadline” step, the remaining cases are “both have one” or “neither does”. You can use that knowledge and shorten your conditions. This is the payoff of the decide-or-pass design, since each step can trust the steps above it.
//  
function compare(taskOne: Task, taskTwo: Task): number
{
    const rankOne = returnRank(taskOne.priority);
    const rankTwo = returnRank(taskTwo.priority);

    if(rankOne<rankTwo)
    {
        return -1;
    }
    else if(rankTwo < rankOne)
    {
        return 1;
    }

    // If excatly one has a deadline
    if(taskOne?.deadlineDate !== undefined && taskTwo?.deadlineDate === undefined)
    {
        return -1;
    }
    else if(taskOne?.deadlineDate === undefined && taskTwo?.deadlineDate !== undefined)
    {
        return 1;
    }

    // Both have a deadline, and they are not the same
    if(taskOne?.deadlineDate !== undefined && taskTwo?.deadlineDate !== undefined && taskOne?.deadlineDate !== taskTwo?.deadlineDate)
    {
        if(taskOne.deadlineDate < taskTwo.deadlineDate)
        {
            return -1;
        }
        else if(taskTwo.deadlineDate < taskOne.deadlineDate)
        {
            return 1;
        }
    }
    // If they have no deadlines, or the same ones, check the id
    if((taskOne?.deadlineDate === undefined && taskTwo?.deadlineDate === undefined) || (taskOne?.deadlineDate === taskTwo?.deadlineDate))
    {
        // Check ID
        if(taskOne.id < taskTwo.id)
        {
            return -1;
        }
        else if(taskTwo.id < taskOne.id)
        {
            return 1;
        }
        else if(taskOne.id === taskTwo.id)
        {
            return 0;
        }
    }

    return 0;
}

console.log(compare(tasksArray[3], tasksArray[2]));
console.log(compare(tasksArray[2], tasksArray[3]));
console.log(compare(tasksArray[2], tasksArray[2]));

// Now I need to build the scheduling logic. 

function buildSchedule(task_array: Task[]): Task[]
{
    // Validate the input

    // Build the maps and indegree
    const {inDegreeMap, tasksUnlockedBy } = buildMapsStructures(task_array);

    // Need a copy of indegree 
    const inDegree = new Map([...inDegreeMap]); // Deep copy using the spread operator

    // Get the ready tasks
    const ready = readyTasks(task_array);

    // Define the schedule
    const schedule: Task[] = [];

    // While ready is not empty
    while (ready.length !== 0)
    {
        // Get the ready tasks
        ready.sort(compare); // Give the rule to the sort by the preexisting function that I defined. 

        const current = ready.shift(); // Use shift to get the first item

        if (current === undefined)
        {
            break; // This implies we have no task, and fixes the narrowness problem I was facing. 
        }
        schedule.push(current);

        


        const tasks_to_retrieve = tasksUnlockedBy.get(current.id) ?? [];
        
        
        
        tasks_to_retrieve.forEach((unlockedTask)=> {
        
            const old_count = (inDegree.get(unlockedTask.id)) ?? 0;

            const new_count = old_count - 1;

            inDegree.set(unlockedTask.id, new_count);

            // If there are no more incoming tasks, add this task to ready
            if(new_count === 0)
            {
                ready.push(unlockedTask);
            }

        })


    }

    return schedule;

}

// Build a function to pretty pritn a list of tasks
function prettyPrintList(listOfTasks: Task[]): string[] 
{
    const stringTasks: string[] = [];

    listOfTasks.forEach((task)=> 
        {
            
            stringTasks.push(prettyPrint(task))
        })

    return stringTasks;

    
}
console.log("Built Schedule")
console.log(prettyPrintList(buildSchedule(tasksArray)));