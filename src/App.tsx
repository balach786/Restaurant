import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import { AppProvider } from "./context/AppContext"
import Layout from "./components/Layout"
import Login from "./pages/Login"
import Dashboard from "./pages/Dashboard"
import Tables from "./pages/Tables"
import Order from "./pages/Order"
import Kitchen from "./pages/Kitchen"
import KOT from "./pages/KOT"
import Inventory from "./pages/Inventory"
import Waste from "./pages/Waste"
import Reports from "./pages/Reports"

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route element={<Layout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/tables" element={<Tables />} />
            <Route path="/order" element={<Order />} />
            <Route path="/kitchen" element={<Kitchen />} />
            <Route path="/kot" element={<KOT />} />
            <Route path="/inventory" element={<Inventory />} />
            <Route path="/waste" element={<Waste />} />
            <Route path="/reports" element={<Reports />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  )
}

export default App
