import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { useSelector } from "react-redux";

import "./App.css";

import Login from "./pages/Login";
import Register from "./components/Register.jsx";

import Dashboard from "./pages/Dashboard";
import DoctorDashboard from "./pages/DoctorDashboard";
import AdminDashboard from "./pages/AdminDashboard";

import AdminDoctorsPage from "./pages/AdminDoctorsPage";
import AdminPatientsPage from "./pages/AdminPatientsPage";

const getRole = (user) => {
  if (!user) return null;

  let role =
    user.role ||
    user.userRole ||
    user.roleName ||
    user.authority ||
    user.authorities?.[0]?.authority ||
    user.authorities?.[0] ||
    null;

  if (typeof role === "object") {
    role =
      role.name ||
      role.role ||
      role.authority ||
      "";
  }

  if (!role) return null;

  role = String(role).trim().toUpperCase();

  if (role.startsWith("ROLE_")) {
    role = role.substring(5);
  }

  return role;
};

const isAuthenticated = (user) => {
  return Boolean(user?.token);
};

function LoadingScreen() {
  return (
    <div className="route-loading">
      <div className="loading-logo">+</div>
      <h2>CareLink</h2>
      <div className="loading-spinner" />
      <p>Loading your healthcare portal...</p>
    </div>
  );
}

function ProtectedRoute({ children }) {
  const { user, isLoading } = useSelector(
    (state) => state.auth || {}
  );

  if (isLoading) {
    return <LoadingScreen />;
  }

  if (!isAuthenticated(user)) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

function RoleRoute({ allowedRoles, children }) {
  const { user } = useSelector(
    (state) => state.auth || {}
  );

  const role = getRole(user);

  if (!role) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles.includes(role)) {
    return children;
  }

  if (role === "DOCTOR") {
    return <Navigate to="/doctor-dashboard" replace />;
  }

  if (role === "CLINIC_ADMIN" || role === "ADMIN") {
    return <Navigate to="/admin-dashboard" replace />;
  }

  if (role === "PATIENT") {
    return <Navigate to="/patient-dashboard" replace />;
  }

  return <Navigate to="/login" replace />;
}

function RoleDashboardRedirect() {
  const { user } = useSelector(
    (state) => state.auth || {}
  );

  if (!isAuthenticated(user)) {
    return <Navigate to="/login" replace />;
  }

  const role = getRole(user);

  if (role === "DOCTOR") {
    return <Navigate to="/doctor-dashboard" replace />;
  }

  if (role === "CLINIC_ADMIN" || role === "ADMIN") {
    return <Navigate to="/admin-dashboard" replace />;
  }

  if (role === "PATIENT") {
    return <Navigate to="/patient-dashboard" replace />;
  }

  return <Navigate to="/login" replace />;
}

function PatientPage() {
  return (
    <ProtectedRoute>
      <RoleRoute allowedRoles={["PATIENT"]}>
        <Dashboard />
      </RoleRoute>
    </ProtectedRoute>
  );
}

function DoctorPage() {
  return (
    <ProtectedRoute>
      <RoleRoute allowedRoles={["DOCTOR"]}>
        <DoctorDashboard />
      </RoleRoute>
    </ProtectedRoute>
  );
}

function AdminPage() {
  return (
    <ProtectedRoute>
      <RoleRoute
        allowedRoles={["CLINIC_ADMIN", "ADMIN"]}
      >
        <AdminDashboard />
      </RoleRoute>
    </ProtectedRoute>
  );
}

function AdminDoctors() {
  return (
    <ProtectedRoute>
      <RoleRoute
        allowedRoles={["CLINIC_ADMIN", "ADMIN"]}
      >
        <AdminDoctorsPage />
      </RoleRoute>
    </ProtectedRoute>
  );
}

function AdminPatients() {
  return (
    <ProtectedRoute>
      <RoleRoute
        allowedRoles={["CLINIC_ADMIN", "ADMIN"]}
      >
        <AdminPatientsPage />
      </RoleRoute>
    </ProtectedRoute>
  );
}

function App() {
  const { user, isLoading } = useSelector(
    (state) => state.auth || {}
  );

  if (isLoading && !user) {
    return <LoadingScreen />;
  }

  return (
    <BrowserRouter>
      <Routes>

        <Route
          path="/"
          element={<RoleDashboardRedirect />}
        />

        <Route
          path="/login"
          element={
            user ? (
              <RoleDashboardRedirect />
            ) : (
              <Login />
            )
          }
        />

        <Route
          path="/register"
          element={
            user ? (
              <RoleDashboardRedirect />
            ) : (
              <Register />
            )
          }
        />

        <Route
          path="/dashboard"
          element={<RoleDashboardRedirect />}
        />

        <Route
          path="/patient-dashboard"
          element={<PatientPage />}
        />

        <Route
          path="/doctor-dashboard"
          element={<DoctorPage />}
        />

        <Route
          path="/admin-dashboard"
          element={<AdminPage />}
        />

        <Route
          path="/admin/doctors"
          element={<AdminDoctors />}
        />

        <Route
          path="/admin/patients"
          element={<AdminPatients />}
        />

        <Route
          path="*"
          element={<RoleDashboardRedirect />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;