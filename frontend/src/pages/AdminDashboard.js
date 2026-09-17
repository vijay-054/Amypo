import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate, Navigate } from "react-router-dom";
import {
  LayoutDashboard,
  Stethoscope,
  Users,
  Calendar,
  BarChart3,
  Settings,
  LogOut,
  HeartPulse,
  MessageSquare,
  ArrowRight,
  ChevronRight,
  Bell,
  CalendarCheck,
  UserPlus,
} from "lucide-react";

import { logout } from "../store/slices/authSlice";
import "./Admin.css";

const AdminDashboard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth || {});

  const userName =
    user?.fullName ||
    user?.name ||
    user?.email?.split("@")[0] ||
    "System Administrator";

  let role =
    user?.role ||
    user?.userRole ||
    user?.roleName ||
    user?.authority ||
    user?.authorities?.[0]?.authority ||
    user?.authorities?.[0] ||
    "Clinic Admin";

  if (typeof role === "object") {
    role = role?.name || role?.role || role?.authority || "Clinic Admin";
  }

  const handleLogout = () => {
    const confirmLogout = window.confirm("Are you sure you want to log out?");
    if (!confirmLogout) return;

    dispatch(logout());
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    localStorage.removeItem("authToken");

    navigate("/login");
  };

  if (!user?.token) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="admin-page-container">
      {/* Ambient Floating Orbs */}
      <div className="ambient-background">
        <div className="ambient-orb ambient-orb-1" />
        <div className="ambient-orb ambient-orb-2" />
        <div className="ambient-orb ambient-orb-3" />
      </div>

      {/* ================= SIDEBAR ================= */}
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <div className="admin-logo">
            <HeartPulse size={22} />
          </div>
          <div>
            <h2>CareLink</h2>
            <span>Admin Console</span>
          </div>
        </div>

        <nav className="admin-navigation">
          <button
            className="admin-nav-item active"
            onClick={() => navigate("/admin-dashboard")}
          >
            <LayoutDashboard size={18} />
            <span>Dashboard</span>
          </button>

          <button
            className="admin-nav-item"
            onClick={() => navigate("/admin/doctors")}
          >
            <Stethoscope size={18} />
            <span>Doctors</span>
          </button>

          <button
            className="admin-nav-item"
            onClick={() => navigate("/admin/patients")}
          >
            <Users size={18} />
            <span>Patients</span>
          </button>

          <button
            className="admin-nav-item"
            onClick={() =>
              alert("Clinic appointments can be monitored from here.")
            }
          >
            <Calendar size={18} />
            <span>Appointments</span>
          </button>

          <button
            className="admin-nav-item"
            onClick={() => alert("Clinic performance analytics & audit reports.")}
          >
            <BarChart3 size={18} />
            <span>Reports</span>
          </button>

          <button
            className="admin-nav-item"
            onClick={() => alert("System settings and permissions.")}
          >
            <Settings size={18} />
            <span>Settings</span>
          </button>
        </nav>

        <button className="admin-logout" onClick={handleLogout}>
          <LogOut size={16} />
          <span>Sign Out</span>
        </button>
      </aside>

      {/* ================= MAIN CONTENT ================= */}
      <main className="admin-main">
        {/* Top Header */}
        <header className="admin-header">
          <span className="admin-header-title">ADMINISTRATION CONSOLE</span>

          <div className="admin-header-right">
            <div className="notification-wrapper">
              <button
                className="notification-button"
                aria-label="Notifications"
                onClick={() => alert("System status: All health services online.")}
              >
                <Bell size={18} />
                <span className="notification-dot" />
              </button>
            </div>

            <div className="admin-user">
              <div className="admin-avatar">
                {userName.charAt(0).toUpperCase()}
              </div>
              <div>
                <strong>{userName}</strong>
                <span>{String(role).replace("ROLE_", "")}</span>
              </div>
            </div>
          </div>
        </header>

        {/* Admin Content */}
        <div className="admin-content">
          {/* Welcome Heading */}
          <section className="admin-heading">
            <span>HEALTHCARE ECOSYSTEM</span>
            <h1>Welcome, {userName}! 👋</h1>
            <p>Monitor clinic operations, manage doctor registrations, and oversee patient accounts.</p>
          </section>

          {/* Hero Banner */}
          <section className="admin-hero">
            <div>
              <h2>CareLink Administration Hub</h2>
              <p>
                Manage healthcare personnel, streamline clinical workflows,
                and maintain data compliance across all departments.
              </p>
            </div>
            <div className="patient-hero-art">
              <HeartPulse size={64} />
            </div>
          </section>

          {/* KPI Stats */}
          <section className="admin-stats-grid">
            <div className="admin-stat-card">
              <div className="admin-stat-icon" style={{ background: "rgba(14, 165, 233, 0.15)", color: "var(--primary-600)" }}>
                <Stethoscope size={24} />
              </div>
              <div>
                <span>Total Doctors</span>
                <strong>12</strong>
                <small>Registered Specialists</small>
              </div>
            </div>

            <div className="admin-stat-card">
              <div className="admin-stat-icon" style={{ background: "rgba(16, 185, 129, 0.15)", color: "var(--emerald)" }}>
                <Users size={24} />
              </div>
              <div>
                <span>Total Patients</span>
                <strong>48</strong>
                <small>Active Accounts</small>
              </div>
            </div>

            <div className="admin-stat-card">
              <div className="admin-stat-icon" style={{ background: "rgba(245, 158, 11, 0.15)", color: "var(--amber)" }}>
                <CalendarCheck size={24} />
              </div>
              <div>
                <span>Appointments</span>
                <strong>24</strong>
                <small>Scheduled This Month</small>
              </div>
            </div>

            <div className="admin-stat-card">
              <div className="admin-stat-icon" style={{ background: "rgba(99, 102, 241, 0.15)", color: "var(--indigo)" }}>
                <MessageSquare size={24} />
              </div>
              <div>
                <span>Messages</span>
                <strong>8</strong>
                <small>Unread Inquiries</small>
              </div>
            </div>
          </section>

          {/* 2-Column Management Cards */}
          <section className="admin-two-column">
            <div className="admin-card">
              <h3>Doctor Management</h3>
              <p>Review registered doctors, verify credentials, and manage clinical privileges.</p>
              <button
                className="admin-action-btn"
                onClick={() => navigate("/admin/doctors")}
              >
                <span>Manage Doctors</span>
                <ArrowRight size={15} />
              </button>
            </div>

            <div className="admin-card">
              <h3>Patient Portal Control</h3>
              <p>Search patient records, view appointment history, and toggle account activation.</p>
              <button
                className="admin-action-btn"
                onClick={() => navigate("/admin/patients")}
              >
                <span>Manage Patients</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </section>

          {/* Quick Actions */}
          <section className="admin-card" style={{ marginBottom: "28px" }}>
            <h3 style={{ marginBottom: "18px" }}>Management Shortcuts</h3>
            <div className="admin-quick-grid">
              <button
                className="admin-quick-btn"
                onClick={() => navigate("/admin/doctors")}
              >
                <Stethoscope size={20} color="#0ea5e9" />
                <div>
                  <strong>Doctors</strong>
                  <small>Manage staff</small>
                </div>
              </button>

              <button
                className="admin-quick-btn"
                onClick={() => navigate("/admin/patients")}
              >
                <Users size={20} color="#10b981" />
                <div>
                  <strong>Patients</strong>
                  <small>Accounts & files</small>
                </div>
              </button>

              <button
                className="admin-quick-btn"
                onClick={() => alert("Appointment calendar view.")}
              >
                <Calendar size={20} color="#f59e0b" />
                <div>
                  <strong>Bookings</strong>
                  <small>View slots</small>
                </div>
              </button>

              <button
                className="admin-quick-btn"
                onClick={() => alert("Audit and clinic activity reports.")}
              >
                <BarChart3 size={20} color="#6366f1" />
                <div>
                  <strong>Reports</strong>
                  <small>System statistics</small>
                </div>
              </button>
            </div>
          </section>

          {/* Recent Activity Log */}
          <section className="admin-card">
            <h3 style={{ marginBottom: "18px" }}>Recent Clinic Activity</h3>
            <div className="activity-item">
              <div className="activity-icon">
                <UserPlus size={18} />
              </div>
              <div style={{ flex: 1 }}>
                <strong>Dr. Ananya Sharma verified</strong>
                <span>Cardiologist account approved for consultations</span>
              </div>
              <ChevronRight size={16} color="var(--slate-400)" />
            </div>

            <div className="activity-item">
              <div className="activity-icon">
                <Users size={18} />
              </div>
              <div style={{ flex: 1 }}>
                <strong>New patient registered: Dharanish</strong>
                <span>Account created and verified via email</span>
              </div>
              <ChevronRight size={16} color="var(--slate-400)" />
            </div>

            <div className="activity-item">
              <div className="activity-icon">
                <CalendarCheck size={18} />
              </div>
              <div style={{ flex: 1 }}>
                <strong>In-person consultation confirmed</strong>
                <span>Dr. Priya Nair with patient Priya Sharma</span>
              </div>
              <ChevronRight size={16} color="var(--slate-400)" />
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;