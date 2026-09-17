import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import {
  LayoutDashboard,
  Stethoscope,
  Users,
  Calendar,
  BarChart3,
  Settings,
  LogOut,
  HeartPulse,
  Bell,
  Search,
  X,
  CalendarCheck,
  UserCheck,
  UserX,
} from "lucide-react";

import { logout } from "../store/slices/authSlice";
import "./Admin.css";

const initialPatients = [
  {
    id: 1,
    name: "Vijay Raj",
    email: "vijay@example.com",
    phone: "+91 98765 43210",
    status: "Active",
    appointments: 2,
    joined: "Today",
  },
  {
    id: 2,
    name: "Arun Kumar",
    email: "arun@example.com",
    phone: "+91 98765 43211",
    status: "Active",
    appointments: 3,
    joined: "2 days ago",
  },
  {
    id: 3,
    name: "Priya Sharma",
    email: "priya@example.com",
    phone: "+91 98765 12345",
    status: "Active",
    appointments: 5,
    joined: "5 days ago",
  },
  {
    id: 4,
    name: "Rahul Kumar",
    email: "rahul@example.com",
    phone: "+91 91234 56789",
    status: "Inactive",
    appointments: 1,
    joined: "1 week ago",
  },
];

function AdminPatientsPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { user } = useSelector((state) => state.auth || {});

  const [patients, setPatients] = useState(initialPatients);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedPatient, setSelectedPatient] = useState(null);

  const adminName =
    user?.fullName ||
    user?.name ||
    user?.email?.split("@")[0] ||
    "Administrator";

  const totalAppointments = useMemo(() => {
    return patients.reduce(
      (total, patient) => total + (patient.appointments || 0),
      0
    );
  }, [patients]);

  const activePatients = useMemo(() => {
    return patients.filter((patient) => patient.status === "Active").length;
  }, [patients]);

  const inactivePatients = useMemo(() => {
    return patients.filter((patient) => patient.status === "Inactive").length;
  }, [patients]);

  const filteredPatients = useMemo(() => {
    return patients.filter((patient) => {
      const matchesSearch =
        patient.name.toLowerCase().includes(search.toLowerCase()) ||
        patient.email.toLowerCase().includes(search.toLowerCase()) ||
        patient.phone.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "All" ? true : patient.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [patients, search, statusFilter]);

  const togglePatientStatus = (id) => {
    setPatients((prev) =>
      prev.map((patient) =>
        patient.id === id
          ? {
              ...patient,
              status: patient.status === "Active" ? "Inactive" : "Active",
            }
          : patient
      )
    );
  };

  const getInitials = (name) => {
    return name
      .split(" ")
      .map((word) => word[0])
      .join("")
      .substring(0, 2)
      .toUpperCase();
  };

  const handleLogout = () => {
    const confirmLogout = window.confirm("Are you sure you want to log out?");
    if (!confirmLogout) return;

    dispatch(logout());
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    localStorage.removeItem("authToken");

    navigate("/login");
  };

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
            className="admin-nav-item"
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
            className="admin-nav-item active"
            onClick={() => navigate("/admin/patients")}
          >
            <Users size={18} />
            <span>Patients</span>
          </button>

          <button
            className="admin-nav-item"
            onClick={() => alert("Clinic appointments view.")}
          >
            <Calendar size={18} />
            <span>Appointments</span>
          </button>

          <button
            className="admin-nav-item"
            onClick={() => alert("Clinic performance reports.")}
          >
            <BarChart3 size={18} />
            <span>Reports</span>
          </button>

          <button
            className="admin-nav-item"
            onClick={() => alert("Settings & Permissions.")}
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
          <span className="admin-header-title">PATIENT PORTAL MANAGEMENT</span>

          <div className="admin-header-right">
            <div className="notification-wrapper">
              <button
                className="notification-button"
                aria-label="Notifications"
                onClick={() => alert("Patient database synchronized.")}
              >
                <Bell size={18} />
              </button>
            </div>

            <div className="admin-user">
              <div className="admin-avatar">
                {getInitials(adminName)}
              </div>
              <div>
                <strong>{adminName}</strong>
                <span>Clinic Administrator</span>
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="admin-content">
          {/* Heading */}
          <div className="table-toolbar" style={{ marginBottom: "24px" }}>
            <div>
              <h1 style={{ fontSize: "28px", fontWeight: 800, color: "var(--slate-900)", letterSpacing: "-0.5px" }}>
                Patient Directory
              </h1>
              <p style={{ fontSize: "14px", color: "var(--slate-500)", marginTop: "4px" }}>
                Search, verify and manage patient user accounts and appointment logs.
              </p>
            </div>
          </div>

          {/* KPI Stats */}
          <section className="admin-stats-grid">
            <div className="admin-stat-card">
              <div className="admin-stat-icon" style={{ background: "rgba(14, 165, 233, 0.15)", color: "var(--primary-600)" }}>
                <Users size={24} />
              </div>
              <div>
                <span>Total Patients</span>
                <strong>{patients.length}</strong>
                <small>Registered Accounts</small>
              </div>
            </div>

            <div className="admin-stat-card">
              <div className="admin-stat-icon" style={{ background: "rgba(16, 185, 129, 0.15)", color: "var(--emerald)" }}>
                <UserCheck size={24} />
              </div>
              <div>
                <span>Active Accounts</span>
                <strong>{activePatients}</strong>
                <small>Eligible for consultations</small>
              </div>
            </div>

            <div className="admin-stat-card">
              <div className="admin-stat-icon" style={{ background: "rgba(244, 63, 94, 0.15)", color: "var(--rose)" }}>
                <UserX size={24} />
              </div>
              <div>
                <span>Inactive Accounts</span>
                <strong>{inactivePatients}</strong>
                <small>Suspended access</small>
              </div>
            </div>

            <div className="admin-stat-card">
              <div className="admin-stat-icon" style={{ background: "rgba(99, 102, 241, 0.15)", color: "var(--indigo)" }}>
                <CalendarCheck size={24} />
              </div>
              <div>
                <span>Total Bookings</span>
                <strong>{totalAppointments}</strong>
                <small>All-time appointments</small>
              </div>
            </div>
          </section>

          {/* Table Card */}
          <section className="glass-table-card">
            {/* Filter Toolbar */}
            <div className="table-toolbar">
              <div className="table-search-box">
                <Search size={17} />
                <input
                  type="text"
                  placeholder="Search patients by name, email, or phone..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <select
                className="table-filter-select"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="All">All Statuses</option>
                <option value="Active">Active Only</option>
                <option value="Inactive">Inactive Only</option>
              </select>
            </div>

            {/* Table */}
            <div className="table-wrapper">
              <table className="glass-table">
                <thead>
                  <tr>
                    <th>Patient Name</th>
                    <th>Email Address</th>
                    <th>Phone Number</th>
                    <th>Appointments</th>
                    <th>Status</th>
                    <th>Member Since</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredPatients.length > 0 ? (
                    filteredPatients.map((patient) => (
                      <tr key={patient.id}>
                        <td>
                          <div className="table-user-cell">
                            <div className="table-user-avatar">
                              {getInitials(patient.name)}
                            </div>
                            <strong style={{ color: "var(--slate-900)" }}>
                              {patient.name}
                            </strong>
                          </div>
                        </td>
                        <td>{patient.email}</td>
                        <td>{patient.phone}</td>
                        <td>
                          <span className="glass-pill">
                            {patient.appointments} visits
                          </span>
                        </td>
                        <td>
                          <span
                            className={
                              patient.status === "Active"
                                ? "badge-active"
                                : "badge-inactive"
                            }
                          >
                            ● {patient.status}
                          </span>
                        </td>
                        <td>{patient.joined}</td>
                        <td>
                          <div className="action-btn-group">
                            <button
                              className="view-btn"
                              onClick={() => setSelectedPatient(patient)}
                            >
                              Profile
                            </button>
                            <button
                              className="status-btn"
                              onClick={() => togglePatientStatus(patient.id)}
                            >
                              {patient.status === "Active"
                                ? "Disable"
                                : "Activate"}
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan="7"
                        style={{
                          textAlign: "center",
                          padding: "40px",
                          color: "var(--slate-500)",
                        }}
                      >
                        No patients match your search criteria.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </main>

      {/* Patient Detail Modal */}
      {selectedPatient && (
        <div className="modal-overlay" onClick={() => setSelectedPatient(null)}>
          <div className="booking-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <h2>{selectedPatient.name}</h2>
                <p>Registered Patient Record</p>
              </div>
              <button
                className="modal-close"
                onClick={() => setSelectedPatient(null)}
              >
                <X size={20} />
              </button>
            </div>

            <div className="patient-detail-grid">
              <div>
                <span>Contact Email</span>
                <strong>{selectedPatient.email}</strong>
              </div>
              <div>
                <span>Phone Number</span>
                <strong>{selectedPatient.phone}</strong>
              </div>
              <div>
                <span>Account Status</span>
                <strong>{selectedPatient.status}</strong>
              </div>
              <div>
                <span>Completed Visits</span>
                <strong>{selectedPatient.appointments} sessions</strong>
              </div>
              <div>
                <span>Registered On</span>
                <strong>{selectedPatient.joined}</strong>
              </div>
              <div>
                <span>Security State</span>
                <strong style={{ color: "var(--emerald)" }}>Verified</strong>
              </div>
            </div>

            <div className="modal-actions">
              <button
                className="modal-secondary-btn"
                onClick={() => setSelectedPatient(null)}
              >
                Close File
              </button>
              <button
                className="modal-primary-btn"
                onClick={() => {
                  togglePatientStatus(selectedPatient.id);
                  setSelectedPatient(null);
                }}
              >
                {selectedPatient.status === "Active"
                  ? "Disable Patient Account"
                  : "Reactivate Account"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminPatientsPage;