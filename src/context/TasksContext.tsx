import { createContext, useContext, useEffect, useReducer } from "react";
import type { ReactNode } from "react";
import { seedTasks } from "../data/seedTasks";
import type { Task, TaskDraft } from "../types/task";

const KEY = "taskly-manager";


type Action =
  | { type: "add"; task: Task }
  | { type: "toggle"; id: string }
  | { type: "delete"; id: string };


function reducer(tasks: Task[], action: Action): Task[] {
  switch (action.type) {
    case "add":
      return [action.task, ...tasks];
    case "toggle":
      return tasks.map((task) => (task.id === action.id ? { ...task, done: !task.done } : task));
    case "delete":
      return tasks.filter((task) => task.id !== action.id);
  }
}

function load(): Task[] {
  try {
    const saved = localStorage.getItem(KEY);
    return saved ? (JSON.parse(saved) as Task[]) : seedTasks();
  } catch {
    return seedTasks();
  }
}

interface TasksContextValue {
  tasks: Task[];
  addTask: (draft: TaskDraft) => void;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
}

// null until a provider exists
const TasksContext = createContext<TasksContextValue | null>(null);

export function TasksProvider({ children }: { children: ReactNode }) {
  const [tasks, dispatch] = useReducer(reducer, null, load);

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(tasks));
  }, [tasks]);

  const value: TasksContextValue = {
    tasks,
    // The id is made here, not in the reducer
    addTask: (draft) => dispatch({ type: "add", task: { ...draft, id: crypto.randomUUID(), done: false } }),
    toggleTask: (id) => dispatch({ type: "toggle", id }),
    deleteTask: (id) => dispatch({ type: "delete", id }),
  };

  return <TasksContext.Provider value={value}>{children}</TasksContext.Provider>;
}

export function useTasks(): TasksContextValue {
  const context = useContext(TasksContext);
  if (!context) throw new Error("useTasks must be used inside <TasksProvider>");
  return context; // the check above narrows the type from "value | null" to "value"
}
