# Taskly
 
A typed task manager with priorities, due dates, and filters. Built with React, Tailwind CSS, and TypeScript, with a mobile-first purple design.
  
![Taskly task list](./screenshot.png)
 
## Features
 
- Add tasks with a title, due date, priority (low, medium, high), and an optional description
- Date strip showing the next 14 days, with a dot on days that have tasks. Tap a day to filter, tap it again to clear
- Filter by status (all, to do, done) and by priority. All filters work together
- Mark tasks done or delete them
- Overdue tasks are highlighted automatically
- Tasks are saved in `localStorage`
- Phone-width layout that fills the screen on mobile and sits in a centered card on desktop
 
## Tech stack
 
- [React 19](https://react.dev)
- [TypeScript](https://www.typescriptlang.org) in strict mode
- [Tailwind CSS v4](https://tailwindcss.com)
- [React Router](https://reactrouter.com) (using `HashRouter`)
- [Vite](https://vite.dev)
- [Lucide](https://lucide.dev) icons
 
## Getting started
 
Requires [Node.js](https://nodejs.org) 18 or newer.
 
```bash
npm install
npm run dev
```
 
Open the URL Vite prints.
 
## Project structure
 
```
src/
├── types/
│   └── task.ts               # Priority, Task, TaskDraft, and filter types
├── constants/
│   └── options.ts            # Badge colors and chip options
├── utils/
│   └── dates.ts              # Date helpers (formatting, overdue check)
├── data/
│   └── seedTasks.ts          # Starter tasks with dates relative to today
├── context/
│   └── TasksContext.tsx      # Reducer, Context, and localStorage
├── hooks/
│   └── useTaskFilters.ts     # Filter state and the filtered list
├── components/
│   ├── AppShell.tsx          # Phone-width layout
│   ├── ChipGroup.tsx         # Generic single-choice chips
│   ├── DateStrip.tsx         # Scrollable date filter
│   └── TaskItem.tsx          # One task row
├── pages/
│   ├── TasksPage.tsx         # List, filters, date strip
│   └── CreateTaskPage.tsx    # New task form
├── App.tsx
├── main.tsx
└── index.css                 # Tailwind import and design tokens
```
 
## What this project demonstrates
 
**Union types.** `Priority`, `StatusFilter`, and `PriorityFilter` are unions of exact strings, so a typo is a compile error instead of a silent bug.
 
**Interfaces and utility types.** `Task` describes a task, and `TaskDraft = Omit<Task, "id" | "done">` describes what the form collects. The app adds the id and the `done` flag itself.
 
**Exhaustive records.** `Record<Priority, string>` forces an entry for every priority, so adding a new one shows everywhere that needs updating.
 
**Discriminated unions.** Reducer actions are `{ type: "add" | "toggle" | "delete", ... }`. TypeScript uses `type` to know which other fields exist and checks that every action is handled.
 
**Typed Context.** The context starts as `null`, and the `useTasks` hook throws if the provider is missing, which also narrows the type so components never check for null.
 
**Generics.** `ChipGroup<T extends string>` is one component used for priority, status, and priority filters, with a correctly typed `onChange` each time. `set<K extends keyof TaskDraft>(key, value)` in the form makes the value match the type of the key.
 
**Typed props and events.** Components declare prop interfaces, and the submit handler uses `SyntheticEvent<HTMLFormElement>`.
 
**Dates without a library.** Due dates are stored as `"YYYY-MM-DD"` strings, which sort correctly with a plain `<`. `toLocaleDateString("en-CA")` produces that format in the user's own time zone, because `toISOString()` converts to UTC and can give the wrong day.
 
## Limitations
 
- There is no edit screen, only add, complete, and delete.
- Tasks are stored in one browser's `localStorage`, so they don't sync across devices.
- Data read from `localStorage` is cast with `as Task[]`, which TypeScript does not verify at runtime.
 
## Ideas for improvement
 
- An edit action in the reducer
- Start and end times on tasks
- Validate saved data with [Zod](https://zod.dev) 

## Author
 
[Excellent-Okoyanor] · [GitHub](https://github.com/funexlite) · [Portfolio](https://funexlite.github.io)
 