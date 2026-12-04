import { Plus } from "lucide-react";
import { Link } from "react-router";
import ChipGroup from "../components/ChipGroup";
import DateStrip from "../components/DateStrip";
import TaskItem from "../components/TaskItem";
import { PRIORITY_FILTERS, STATUS_FILTERS } from "../constants/options";
import { useTasks } from "../context/TasksContext";
import { useTaskFilters } from "../hooks/useTaskFilters";
import { formatDay } from "../utils/dates";

function TasksPage() {
    const { tasks, toggleTask, deleteTask } = useTasks();
    const { status, setS, priority, setP, date, setD, visible } = useTaskFilters(tasks);

    return (
        <div className="px-6 pb-10 pt-8">
            <div className="mb-5 flex items-center justify-between">
                <h1 className="text-3xl font-bold">{date ? formatDay(date) : "All tasks"}</h1>
                <Link
                    to="/new"
                    className="flex items-center gap-1.5 rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand/30"
                >
                    <Plus size={18} /> Add task
                </Link>
            </div>

            <DateStrip selected={date} onSelect={setD} marked={new Set(tasks.map((task) => task.dueDate))} />

            <div className="mt-4 flex flex-col gap-3">
                <ChipGroup label="Status" options={STATUS_FILTERS} value={status} onChange={setS} />
                <ChipGroup label="Priority" options={PRIORITY_FILTERS} value={priority} onChange={setP} />
            </div>

            <h2 className="mb-3 mt-6 text-lg font-semibold">
                Tasks <span className="text-sm font-normal text-ink/50">({visible.length})</span>
            </h2>

            {visible.length === 0 ? (
                <p className="rounded-2xl bg-white p-6 text-center text-ink/60">No tasks match these filters.</p>
            ) : (
                <ul className="flex flex-col gap-3">
                    {visible.map((task) => (
                        <TaskItem key={task.id} task={task} onToggle={toggleTask} onDelete={deleteTask} />
                    ))}
                </ul>
            )}
        </div>
    );
}

export default TasksPage