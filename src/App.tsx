import { Routes, Route } from "react-router";
import AppShell from "./components/AppShell";

function App() {

  return (
    <>
      <AppShell >
        <Routes>
          <Route path="/"/>
        </Routes>
        
      </AppShell>
    </>
  )
}

export default App