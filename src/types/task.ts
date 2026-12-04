export type Priority = "low" | "medium" | "high";
export type StatusFilter = "all" | "todo" | "done";
export type PriorityFilter = Priority | "all";


export interface Task {
    id: string,
    title: string,
    description: string,
    dueDate: string,
    priority: Priority,
    done: Boolean
}

export type TaskDraft = Omit<Task, "id" | "done">;