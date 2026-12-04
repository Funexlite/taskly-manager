import { Check, FileText, Trash2 } from "lucide-react";
import { PRIORITY_BADGE } from "../constants/options";
import type { Task } from "../types/task";
import { formatDay, isOverdue } from "../utils/dates";

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function TaskItem({ task, onToggle, onDelete }: TaskItemProps) {
  const overdue = isOverdue(task);

  return (
    <li className="flex items-center gap-3 rounded-2xl bg-white p-3 shadow-sm shadow-brand/10">
      <button
        type="button"
        onClick={() => onToggle(task.id)}
        aria-pressed={task.done}
        aria-label={`${task.done ? "Mark as to do" : "Mark as done"}: ${task.title}`}
        className={`grid size-11 shrink-0 place-items-center rounded-xl text-white transition ${task.done ? "bg-emerald-500" : "bg-brand"}`}
      >
        {task.done ? <Check size={20} /> : <FileText size={20} />}
      </button>

      <div className="min-w-0 flex-1">
        <p className={`truncate font-medium ${task.done ? "text-ink/40 line-through" : ""}`}>{task.title}</p>
        {task.description && <p className="truncate text-xs text-ink/50">{task.description}</p>}
        <p className={`text-xs ${overdue ? "font-medium text-rose-600" : "text-ink/50"}`}>
          {overdue ? "Overdue · " : "Due "}
          {formatDay(task.dueDate)}
        </p>
      </div>

      <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${PRIORITY_BADGE[task.priority]}`}>
        {task.priority}
      </span>
      <button
        type="button"
        onClick={() => onDelete(task.id)}
        aria-label={`Delete: ${task.title}`}
        className="rounded-lg p-1.5 text-ink/40 hover:bg-rose-50 hover:text-rose-600"
      >
        <Trash2 size={18} />
      </button>
    </li>
  );
}
