import { useState, useMemo } from "react";
import type { PriorityFilter, StatusFilter, Task } from "../types/task";

// Holds the three filters and returns the tasks that pass all of them
export function useTaskFilters(tasks: Task[]) {
    const [status, setS] = useState<StatusFilter>("all");
    const [priority, setP] = useState<PriorityFilter>("all");
    const [date, setD] = useState<string | null>(null);

    const visible = useMemo(
        () => tasks.filter(
            (task) =>
                (status === "all" || (status === "done" ? task.done : !task.done)) &&
                (priority === "all" || task.priority === priority) &&
                (!date || task.dueDate === date)
        ).sort((a, b) => a.dueDate.localeCompare(b.dueDate)),

        [tasks, status, priority, date]
    );

    return {status, setS, priority, setP, date, setD, visible};
}