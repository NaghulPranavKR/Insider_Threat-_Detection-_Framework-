import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import EmployeeDashboard from "./pages/EmployeeDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import ManagerDashboard from "./pages/ManagerDashboard";
import TeamLeadDashboard from "./pages/TeamLeadDashboard";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* 🔐 LOGIN */}
        <Route path="/" element={<Login />} />

        {/* 👨‍💻 EMPLOYEE */}
        <Route
          path="/employee"
          element={<EmployeeDashboard />}
        />

        {/* 🛡 ADMIN */}
        <Route
          path="/admin"
          element={<AdminDashboard />}
        />

        {/* 👨‍💼 MANAGER */}
        <Route
          path="/manager"
          element={<ManagerDashboard />}
        />

        {/* 🧑‍💻 TEAM LEAD */}
        <Route
          path="/team-lead"
          element={<TeamLeadDashboard />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;