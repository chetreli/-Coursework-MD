import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import AdminDashboard from "./pages/AdminDashboard";
import ClientDashboard from "./pages/ClientDashboard";
import HallsPage from "./pages/HallsPage";
import SubscriptionsPage from "./pages/SubscriptionsPage";
import EmployeesPage from "./pages/EmployeesPage";
import FinancePage from "./pages/FinancePage";
import AdminTrainings from "./pages/AdminTrainings";
import AdminClients from "./pages/AdminClients";
import AdminHalls from "./pages/AdminHalls";
import AdminHallForm from "./pages/AdminHallForm";
import AdminInventory from "./pages/AdminInventory";
import AdminInventoryForm from "./pages/AdminInventoryForm";
import AdminStaff from "./pages/AdminStaff";
import AdminStaffForm from "./pages/AdminStaffForm";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/dashboard" element={<ClientDashboard />} />
        <Route path="/halls" element={<HallsPage />} />
        <Route path="/subscriptions" element={<SubscriptionsPage />} />
        <Route path="/staff" element={<EmployeesPage />} />
        <Route path="/admin/finance" element={<FinancePage />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/trainigs" element={<AdminTrainings />} />
        <Route path="/admin/clients" element={<AdminClients />} />
        <Route path="/admin/halls" element={<AdminHalls />} />
        <Route path="/admin/halls" element={<AdminHalls />} />
        <Route path="/admin/halls/create" element={<AdminHallForm />} />
        <Route path="/admin/halls/:id" element={<AdminHallForm />} />
        <Route path="/admin/inventory" element={<AdminInventory />} />
        <Route path="/admin/inventory/create" element={<AdminInventoryForm />} />
        <Route path="/admin/inventory/:id" element={<AdminInventoryForm />} />
        <Route path="/admin/staff/" element={<AdminStaff />} />
        <Route path="/admin/staff" element={<AdminStaff />} />
      <Route path="/admin/staff/add" element={<AdminStaffForm />} />
      <Route path="/admin/staff/:staff_id" element={<AdminStaffForm />} />
      </Routes>
    </Router>
  );
}

export default App;
