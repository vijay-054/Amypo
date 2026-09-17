import React, { useState, useMemo } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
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
  Plus,
  X,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

import { logout } from "../store/slices/authSlice";
import "./Admin.css";

const initialDoctors = [
  {
    id: 1,
    name: "Dr. Ananya Sharma",
    specialty: "Cardiologist",
    email: "ananya.sharma@carelink.com",
    hospital: "CareLink Central Hospital",
    experience: "12 Years",
    rating: "4.9",
    status: "Active",
  },
  {
    id: 2,
    name: "Dr. Priya Nair",
    specialty: "Dermatologist",
    email: "priya.nair@carelink.com",
    hospital: "CareLink Medical Center",
    experience: "8 Years",
    rating: "4.8",
    status: "Active",
  },
  {
    id: 3,
    name: "Dr. Arjun Patel",
    specialty: "Orthopedic",
    email: "arjun.patel@carelink.com",
    hospital: "CareLink Central Hospital",
    experience: "10 Years",
    rating: "4.7",
    status: "Active",
  },
  {
    id: 4,
    name: "Dr. Sneha Verma",
    specialty: "Neurologist",
    email: "sneha.verma@carelink.com",
    hospital: "CareLink Specialty Clinic",
    experience: "15 Years",
    rating: "4.9",
    status: "Pending",
  },
];

const AdminDoctorsPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth || {});

  const [doctors, setDoctors] = useState(initialDoctors);
  const [search, setSearch] = useState("");
  const [specialtyFilter, setSpecialtyFilter] = useState("All");
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState(null);

  const [newDoctor, setNewDoctor] = useState({
    name: "",
    specialty: "",
    email: "",
    hospital: "CareLink Central Hospital",
    experience: "",
  });

  const userName =
    user?.fullName ||
    user?.name ||
    user?.email?.split("@")[0] ||
    "Administrator";

  const handleLogout = () => {
    const confirmLogout = window.confirm("Are you sure you want to log out?");
    if (!confirmLogout) return;

    dispatch(logout());
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    localStorage.removeItem("authToken");

    navigate("/login");
  };

  const filteredDoctors = useMemo(() => {
    const query = search.toLowerCase();
    return doctors.filter((doc) => {
      const matchesQuery =
        doc.name.toLowerCase().includes(query) ||
        doc.specialty.toLowerCase().includes(query) ||
        doc.email.toLowerCase().includes(query);

      const matchesSpecialty =
        specialtyFilter === "All" || doc.specialty === specialtyFilter;

      return matchesQuery && matchesSpecialty;
    });
  }, [doctors, search, specialtyFilter]);

  const activeCount = doctors.filter((d) => d.status === "Active").length;
  const pendingCount = doctors.filter((d) => d.status === "Pending").length;

  const toggleDoctorStatus = (id) => {
    setDoctors((prev) =>
      prev.map((doc) =>
        doc.id === id
          ? {
              ...doc,
              status: doc.status === "Active" ? "Inactive" : "Active",
            }
          : doc
      )
    );
  };

  const handleAddDoctor = (e) => {
    e.preventDefault();
    if (!newDoctor.name || !newDoctor.specialty || !newDoctor.email) {
      alert("Please fill in all required fields.");
      return;
    }

    const created = {
      id: Date.now(),
      name: newDoctor.name.startsWith("Dr.") ? newDoctor.name : `Dr. ${newDoctor.name}`,
      specialty: newDoctor.specialty,
      email: newDoctor.email,
      hospital: newDoctor.hospital,
      experience: newDoctor.experience || "5 Years",
      rating: "5.0",
      status: "Active",
    };

    setDoctors((prev) => [created, ...prev]);
    setShowAddModal(false);
    setNewDoctor({
      name: "",
      specialty: "",
      email: "",
      hospital: "CareLink Central Hospital",
      experience: "",
    });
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
            className="admin-nav-item active"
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
          <span className="admin-header-title">DOCTOR MANAGEMENT</span>

          <div className="admin-header-right">
            <div className="notification-wrapper">
              <button
                className="notification-button"
                aria-label="Notifications"
                onClick={() => alert("Doctor verifications status is up to date.")}
              >
                <Bell size={18} />
              </button>
            </div>

            <div className="admin-user">
              <div className="admin-avatar">
                {userName.charAt(0).toUpperCase()}
              </div>
              <div>
                <strong>{userName}</strong>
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
                Doctor Personnel
              </h1>
              <p style={{ fontSize: "14px", color: "var(--slate-500)", marginTop: "4px" }}>
                Register, verify credentials, and manage practicing medical specialists.
              </p>
            </div>

            <button
              className="glass-btn-primary"
              onClick={() => setShowAddModal(true)}
            >
              <Plus size={16} />
              <span>Add New Doctor</span>
            </button>
          </div>

          {/* KPI Stats */}
          <section className="admin-stats-grid">
            <div className="admin-stat-card">
              <div className="admin-stat-icon" style={{ background: "rgba(14, 165, 233, 0.15)", color: "var(--primary-600)" }}>
                <Stethoscope size={24} />
              </div>
              <div>
                <span>Total Doctors</span>
                <strong>{doctors.length}</strong>
                <small>Registered Staff</small>
              </div>
            </div>

            <div className="admin-stat-card">
              <div className="admin-stat-icon" style={{ background: "rgba(16, 185, 129, 0.15)", color: "var(--emerald)" }}>
                <CheckCircle2 size={24} />
              </div>
              <div>
                <span>Active Practicing</span>
                <strong>{activeCount}</strong>
                <small>Available for booking</small>
              </div>
            </div>

            <div className="admin-stat-card">
              <div className="admin-stat-icon" style={{ background: "rgba(245, 158, 11, 0.15)", color: "var(--amber)" }}>
                <AlertCircle size={24} />
              </div>
              <div>
                <span>Pending Approval</span>
                <strong>{pendingCount}</strong>
                <small>Credential review</small>
              </div>
            </div>
          </section>

          {/* Table Card */}
          <section className="glass-table-card">
            {/* Toolbar Filters */}
            <div className="table-toolbar">
              <div className="table-search-box">
                <Search size={17} />
                <input
                  type="text"
                  placeholder="Search doctors by name, specialty or email..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <select
                className="table-filter-select"
                value={specialtyFilter}
                onChange={(e) => setSpecialtyFilter(e.target.value)}
              >
                <option value="All">All Specialties</option>
                <option value="Cardiologist">Cardiologist</option>
                <option value="Dermatologist">Dermatologist</option>
                <option value="Orthopedic">Orthopedic</option>
                <option value="Neurologist">Neurologist</option>
              </select>
            </div>

            {/* Table */}
            <div className="table-wrapper">
              <table className="glass-table">
                <thead>
                  <tr>
                    <th>Doctor Name</th>
                    <th>Specialty</th>
                    <th>Email</th>
                    <th>Hospital / Center</th>
                    <th>Experience</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredDoctors.length > 0 ? (
                    filteredDoctors.map((doc) => (
                      <tr key={doc.id}>
                        <td>
                          <div className="table-user-cell">
                            <div className="table-user-avatar">
                              {doc.name.replace("Dr. ", "").charAt(0)}
                            </div>
                            <div>
                              <strong style={{ display: "block", color: "var(--slate-900)" }}>
                                {doc.name}
                              </strong>
                              <small style={{ color: "var(--amber)", fontWeight: 600 }}>
                                ⭐ {doc.rating}
                              </small>
                            </div>
                          </div>
                        </td>
                        <td>{doc.specialty}</td>
                        <td>{doc.email}</td>
                        <td>{doc.hospital}</td>
                        <td>{doc.experience}</td>
                        <td>
                          <span className={doc.status === "Active" ? "badge-active" : "badge-inactive"}>
                            ● {doc.status}
                          </span>
                        </td>
                        <td>
                          <div className="action-btn-group">
                            <button
                              className="view-btn"
                              onClick={() => setSelectedDoctor(doc)}
                            >
                              Details
                            </button>
                            <button
                              className="status-btn"
                              onClick={() => toggleDoctorStatus(doc.id)}
                            >
                              {doc.status === "Active" ? "Disable" : "Activate"}
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="7" style={{ textAlign: "center", padding: "40px", color: "var(--slate-500)" }}>
                        No doctors match the selected search criteria.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </main>

      {/* Doctor Detail Modal */}
      {selectedDoctor && (
        <div className="modal-overlay" onClick={() => setSelectedDoctor(null)}>
          <div className="booking-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <h2>{selectedDoctor.name}</h2>
                <p>{selectedDoctor.specialty} • {selectedDoctor.experience} Exp</p>
              </div>
              <button className="modal-close" onClick={() => setSelectedDoctor(null)}>
                <X size={20} />
              </button>
            </div>

            <div className="patient-detail-grid">
              <div>
                <span>Email Address</span>
                <strong>{selectedDoctor.email}</strong>
              </div>
              <div>
                <span>Hospital Affiliation</span>
                <strong>{selectedDoctor.hospital}</strong>
              </div>
              <div>
                <span>Clinical Rating</span>
                <strong>⭐ {selectedDoctor.rating} / 5.0</strong>
              </div>
              <div>
                <span>Current Status</span>
                <strong>{selectedDoctor.status}</strong>
              </div>
            </div>

            <div className="modal-actions">
              <button
                className="modal-secondary-btn"
                onClick={() => setSelectedDoctor(null)}
              >
                Close
              </button>
              <button
                className="modal-primary-btn"
                onClick={() => {
                  toggleDoctorStatus(selectedDoctor.id);
                  setSelectedDoctor(null);
                }}
              >
                {selectedDoctor.status === "Active" ? "Deactivate Doctor" : "Activate Doctor"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Doctor Modal */}
      {showAddModal && (
        <div className="modal-overlay" onClick={() => setShowAddModal(false)}>
          <div className="booking-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <h2>Register Specialist</h2>
                <p>Add a new verified doctor to the CareLink directory.</p>
              </div>
              <button className="modal-close" onClick={() => setShowAddModal(false)}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleAddDoctor}>
              <div>
                <label>Doctor Full Name</label>
                <input
                  type="text"
                  placeholder="e.g. Dr. Robert Chen"
                  value={newDoctor.name}
                  onChange={(e) => setNewDoctor({ ...newDoctor, name: e.target.value })}
                  required
                />
              </div>

              <div>
                <label>Medical Specialty</label>
                <input
                  type="text"
                  placeholder="e.g. Cardiologist, Dermatologist"
                  value={newDoctor.specialty}
                  onChange={(e) => setNewDoctor({ ...newDoctor, specialty: e.target.value })}
                  required
                />
              </div>

              <div>
                <label>Official Email</label>
                <input
                  type="email"
                  placeholder="doctor@carelink.com"
                  value={newDoctor.email}
                  onChange={(e) => setNewDoctor({ ...newDoctor, email: e.target.value })}
                  required
                />
              </div>

              <div>
                <label>Hospital or Medical Center</label>
                <input
                  type="text"
                  placeholder="CareLink Central Hospital"
                  value={newDoctor.hospital}
                  onChange={(e) => setNewDoctor({ ...newDoctor, hospital: e.target.value })}
                />
              </div>

              <div>
                <label>Years of Clinical Experience</label>
                <input
                  type="text"
                  placeholder="e.g. 10 Years"
                  value={newDoctor.experience}
                  onChange={(e) => setNewDoctor({ ...newDoctor, experience: e.target.value })}
                />
              </div>

              <button type="submit" className="glass-btn-primary" style={{ marginTop: "10px" }}>
                <span>Confirm Doctor Registration</span>
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDoctorsPage;