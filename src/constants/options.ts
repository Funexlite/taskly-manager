import type { Option } from "../components/ChipGroup";
import type { Priority, PriorityFilter, StatusFilter } from "../types/task";

// Record<Priority, string> forces an entry for every priority
export const PRIORITY_BADGE: Record<Priority, string> = {
    low: "bg-emerald-100 text-emerald-700",
    medium: "bg-amber-100 text-amber-700",
    high: "bg-rose-100 text-rose-700",
};

export const PRIORITY_OPTIONS: Option<Priority>[] = [
    { value: "low", label: "Low" },
    { value: "medium", label: "Medium" },
    { value: "high", label: "High" },
];

export const PRIORITY_FILTERS: Option<PriorityFilter>[] = [
    { value: "all", label: "All" }, ...PRIORITY_OPTIONS];

export const STATUS_FILTERS: Option<StatusFilter>[] = [
    { value: "all", label: "All" },
    { value: "todo", label: "To do" },
    { value: "done", label: "Done" },
];
