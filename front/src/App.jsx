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
import ProtectedRoute from "./components/ProtectedRoute";


function App() {
  return (
    <Router>
      <Routes>
        {/* Публичная главная страница */}
        <Route path="/" element={<HomePage />} />

        {/* Страницы для авторизованных пользователей */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <ClientDashboard />
            </ProtectedRoute>
          }
        />

        {/* Публичные страницы */}
        <Route path="/halls" element={<HallsPage />} />
        <Route path="/subscriptions" element={<SubscriptionsPage />} />
        <Route path="/staff" element={<EmployeesPage />} />

        {/* Административные страницы */}
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute requiredRole="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/finance"
          element={
            <ProtectedRoute requiredRole="admin">
              <FinancePage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/trainigs"
          element={
            <ProtectedRoute requiredRole="admin">
              <AdminTrainings />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/clients"
          element={
            <ProtectedRoute requiredRole="admin">
              <AdminClients />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/halls"
          element={
            <ProtectedRoute requiredRole="admin">
              <AdminHalls />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/halls/create"
          element={
            <ProtectedRoute requiredRole="admin">
              <AdminHallForm />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/halls/:id"
          element={
            <ProtectedRoute requiredRole="admin">
              <AdminHallForm />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/inventory"
          element={
            <ProtectedRoute requiredRole="admin">
              <AdminInventory />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/inventory/create"
          element={
            <ProtectedRoute requiredRole="admin">
              <AdminInventoryForm />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/inventory/:id"
          element={
            <ProtectedRoute requiredRole="admin">
              <AdminInventoryForm />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/staff"
          element={
            <ProtectedRoute requiredRole="admin">
              <AdminStaff />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/staff/add"
          element={
            <ProtectedRoute requiredRole="admin">
              <AdminStaffForm />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/staff/:staff_id"
          element={
            <ProtectedRoute requiredRole="admin">
              <AdminStaffForm />
            </ProtectedRoute>
          }
        />

      </Routes>
    </Router>
  );
}

export default App;