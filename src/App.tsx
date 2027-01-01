// Import libraries
import { Toaster } from "sonner"
import Navbar from "./components/Navbar"
import PatientList from "./components/PatientList"

// Define main component
function App() {

  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      <Navbar/>
      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-4 py-5 md:py-10 transform-gpu">
        <PatientList/>
      </main>
      <Toaster richColors position="top-center" />
    </div>
  )
}

export default App
