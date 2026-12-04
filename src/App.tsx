import { Routes, Route, Navigate } from "react-router";
import { TasksProvider } from "./context/TasksContext";
import AppShell from "./components/AppShell";
import TasksPage from "./pages/TasksPage";
import CreateTaskPage from "./pages/CreateTaskPage";

function App() {

  return (
    <>
      <TasksProvider>
        <AppShell >
          <Routes>
            <Route path="/" element={<TasksPage />} />
            <Route path="/new" element={<CreateTaskPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AppShell>
      </TasksProvider>
    </>
  )
}

export default App