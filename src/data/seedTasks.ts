import type { Task } from "../types/task";
import { addDay, toISODate } from "../utils/dates";

const inDays = (n: number): string => toISODate(addDay(new Date(), n));

export const seedTasks = (): Task[] => [
    { id: "1", title: "Back End Development", description: "Build the REST API routes", dueDate: inDays(0), priority: "high", done: false },
    { id: "2", title: "Team meeting prep", description: "Slides for the Monday standup", dueDate: inDays(1), priority: "medium", done: false },
    { id: "3", title: "Study React Router", description: "", dueDate: inDays(3), priority: "low", done: false },
    { id: "4", title: "Send CV to three companies", description: "", dueDate: inDays(-1), priority: "high", done: false },
    { id: "5", title: "Push project to GitHub", description: "", dueDate: inDays(0), priority: "medium", done: true },
]