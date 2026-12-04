import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import type { SyntheticEvent } from "react";
import { Link, useNavigate } from "react-router";
import ChipGroup from "../components/ChipGroup";
import { PRIORITY_OPTIONS } from "../constants/options";
import { useTasks } from "../context/TasksContext";
import type { TaskDraft } from "../types/task";
import { today } from "../utils/dates";

const onPurple = "w-full border-b border-white/60 bg-transparent py-2 text-white outline-none placeholder:text-white/70 focus:border-white";
const onWhite = "w-full border-b border-ink/20 bg-transparent py-2 outline-none placeholder:text-ink/40 focus:border-brand";

export default function CreateTaskPage() {
  const { addTask } = useTasks();
  const navigate = useNavigate();
  const [draft, setDraft] = useState<TaskDraft>({ title: "", description: "", dueDate: today(), priority: "medium" });


  const set = <K extends keyof TaskDraft>(key: K, value: TaskDraft[K]) => setDraft((d) => ({ ...d, [key]: value }));

  const submit = (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
    const title = draft.title.trim();
    if (!title) return;
    addTask({ ...draft, title });
    navigate("/"); // back to the list
  };

  return (
    <form onSubmit={submit} className="flex flex-1 flex-col bg-brand text-white">
      <div className="px-6 pb-8 pt-8">
        <div className="mb-8 flex items-center gap-4">
          <Link to="/" aria-label="Back to tasks" className="rounded-lg p-1 hover:bg-white/15">
            <ArrowLeft />
          </Link>
          <h1 className="text-xl font-medium">Create New Task</h1>
        </div>

        <div className="flex flex-col gap-6">
          <label className="block">
            <span className="text-sm text-white/80">Title</span>
            <input required value={draft.title} onChange={(e) => set("title", e.target.value)} placeholder="What needs doing?" className={onPurple} />
          </label>
          <label className="block">
            <span className="text-sm text-white/80">Due date</span>
            <input required type="date" value={draft.dueDate} onChange={(e) => set("dueDate", e.target.value)} className={`${onPurple} scheme-dark`} />
          </label>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-6 rounded-t-4xl bg-white p-6 text-ink">
        <label className="block">
          <span className="text-sm text-ink/60">Description</span>
          <textarea rows={3} value={draft.description} onChange={(e) => set("description", e.target.value)} placeholder="Optional" className={onWhite} />
        </label>

        <div>
          <p className="mb-3 text-lg font-medium">Priority</p>
          <ChipGroup label="Priority" options={PRIORITY_OPTIONS} value={draft.priority} onChange={(value) => set("priority", value)} />
        </div>

        <button className="mt-auto rounded-full bg-brand py-4 text-lg font-semibold text-white shadow-lg shadow-brand/30">
          Create Task
        </button>
      </div>
    </form>
  );
}
