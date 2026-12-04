import type { Task } from "../types/task";

export const toISODate = (date: Date): string => date.toLocaleDateString("en-CA");

export const today = (): string => toISODate(new Date());

export function addDay(date: Date, days: number): Date {
    const copy = new Date(date);
    copy.setDate(copy.getDate() + days);
    return copy;
}

// "T00:00" makes the browser read it as LOCAL midnight
export const formatDay = (iso: string): string =>
    new Date(`${iso}T00:00`).toLocaleDateString("en", {month: "short", day: "numeric"});

export const isOverdue = (task: Task): boolean => !task.done && task.dueDate < today();