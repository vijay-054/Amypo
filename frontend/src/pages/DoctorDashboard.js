import React, { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Calendar,
  Users,
  Clock,
  MessageSquare,
  User,
  Bell,
  ArrowRight,
  LogOut,
  HeartPulse,
  CheckCircle2,
  AlertCircle,
  CalendarCheck,
  ChevronRight,
  AlertTriangle,
} from "lucide-react";

import { logout } from "../store/slices/authSlice";
import { getDoctorAppointments } from "../store/slices/appointmentSlice";
import "./DoctorDashboard.css";

const DoctorDashboard = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { user } = useSelector((state) => state.auth || {});

  const {
    items: appointmentItems = [],
    isLoading: appointmentsLoading = false,
    isError: appointmentsError = false,
    error: appointmentsErrorMessage = null,
  } = useSelector((state) => state.appointments || {});

  const [activeMenu, setActiveMenu] = useState("Dashboard");
  const [showNotifications, setShowNotifications] = useState(false);

  const doctorName =
    user?.fullName ||
    user?.name ||
    "Doctor";

  const doctorEmail =
    user?.email ||
    "doctor@carelink.com";

  /* LOAD APPOINTMENTS */
  useEffect(() => {
    dispatch(getDoctorAppointments());
  }, [dispatch]);

  /* SORT APPOINTMENTS */
  const appointments = useMemo(() => {
    return Array.isArray(appointmentItems)
      ? [...appointmentItems].sort((a, b) => {
          const aTime = a?.slot?.startTime
            ? new Date(a.slot.startTime).getTime()
            : Number.MAX_SAFE_INTEGER;

          const bTime = b?.slot?.startTime
            ? new Date(b.slot.startTime).getTime()
            : Number.MAX_SAFE_INTEGER;

          return aTime - bTime;
        })
      : [];
  }, [appointmentItems]);

  const pendingAppointments = appointments.filter(
    (appointment) => appointment?.status === "PENDING"
  );

  const totalPatients = new Set(
    appointments
      .map((appointment) => appointment?.patient?.id)
      .filter(Boolean)
  ).size;

  const completedVisits = appointments.filter(
    (appointment) => appointment?.status === "COMPLETED"
  ).length;

  const getPatientName = (appointment) => {
    const patient = appointment?.patient;
    return (
      patient?.fullName ||
      patient?.account?.fullName ||
      patient?.account?.name ||
      patient?.name ||
      patient?.account?.email ||
      "Patient Member"
    );
  };

  const getAppointmentTime = (appointment) => {
    const startTime = appointment?.slot?.startTime;
    if (!startTime) return "Time not set";

    const date = new Date(startTime);
    if (Number.isNaN(date.getTime())) return startTime;

    return date.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getAppointmentType = (appointment) => {
    return appointment?.reasonForVisit?.trim() || "General Medical Consultation";
  };

  const getAppointmentStatus = (status) => {
    if (!status) return "Pending";
    return String(status)
      .toLowerCase()
      .replace(/_/g, " ")
      .replace(/\b\w/g, (letter) => letter.toUpperCase());
  };

  const handleLogout = () => {
    const confirmLogout = window.confirm("Are you sure you want to sign out?");
    if (!confirmLogout) return;

    dispatch(logout());
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    localStorage.removeItem("authToken");

    navigate("/login", { replace: true });
  };

  const menuItems = [
    {
      name: "Dashboard",
      icon: <LayoutDashboard size={18} />,
      action: () => setActiveMenu("Dashboard"),
    },
    {
      name: "Appointments",
      icon: <Calendar size={18} />,
      action: () => setActiveMenu("Appointments"),
    },
    {
      name: "Patients",
      icon: <Users size={18} />,
      action: () => setActiveMenu("Patients"),
    },
    {
      name: "Schedule",
      icon: <Clock size={18} />,
      action: () => setActiveMenu("Schedule"),
    },
    {
      name: "Messages",
      icon: <MessageSquare size={18} />,
      action: () => setActiveMenu("Messages"),
    },
    {
      name: "Profile",
      icon: <User size={18} />,
      action: () => setActiveMenu("Profile"),
    },
  ];

  const stats = [
    {
      title: "Appointments",
      value: appointments.length,
      description: "Scheduled visits",
      icon: <Calendar size={20} />,
      className: "blue-bg",
    },
    {
      title: "My Patients",
      value: totalPatients,
      description: "Patients under care",
      icon: <Users size={20} />,
      className: "green-bg",
    },
    {
      title: "Pending Requests",
      value: pendingAppointments.length,
      description: "Need your attention",
      icon: <AlertTriangle size={20} />,
      className: "orange-bg",
    },
    {
      title: "Completed Visits",
      value: completedVisits,
      description: "Successful sessions",
      icon: <CheckCircle2 size={20} />,
      className: "purple-bg",
    },
  ];

  return (
    <div className="doctor-dashboard-container">
      {/* Floating Ambient Light Orbs */}
      <div className="ambient-background">
        <div className="ambient-orb ambient-orb-1" />
        <div className="ambient-orb ambient-orb-2" />
        <div className="ambient-orb ambient-orb-3" />
      </div>

      {/* ================= SIDEBAR ================= */}
      <aside className="doctor-sidebar">
        <div className="doctor-brand">
          <div className="doctor-logo">
            <HeartPulse size={22} />
          </div>
          <div>
            <div className="brand-name">CareLink</div>
            <div className="brand-subtitle">Doctor Workspace</div>
          </div>
        </div>

        {/* Doctor Mini Profile */}
        <div className="doctor-profile-mini">
          <div className="doctor-avatar">
            {doctorName.charAt(0).toUpperCase()}
          </div>
          <div className="mini-info">
            <strong>Dr. {doctorName}</strong>
            <span>Active Practitioner</span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="doctor-navigation">
          {menuItems.map((item) => (
            <button
              key={item.name}
              className={`doctor-nav-item ${
                activeMenu === item.name ? "active" : ""
              }`}
              onClick={item.action}
            >
              {item.icon}
              <span>{item.name}</span>
            </button>
          ))}
        </nav>

        {/* Sidebar Bottom */}
        <div className="sidebar-bottom">
          <div className="support-box">
            <div className="support-title">Doctor Support</div>
            <div className="support-text">Direct clinic assistance 24/7.</div>
            <button
              onClick={() =>
                alert("Clinical Support Hotline: support@carelink.com")
              }
            >
              Contact Support
            </button>
          </div>

          <button className="logout-button" onClick={handleLogout}>
            <LogOut size={16} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* ================= MAIN CONTENT ================= */}
      <main className="doctor-main">
        {/* Header */}
        <header className="doctor-header">
          <div>
            <div className="breadcrumb">
              <span>DOCTOR PORTAL</span>
              <span>/</span>
              <span>{activeMenu.toUpperCase()}</span>
            </div>
            <h1>{activeMenu}</h1>
          </div>

          <div className="header-actions">
            <div className="notification-wrapper">
              <button
                className="notification-button"
                onClick={() => setShowNotifications(!showNotifications)}
                aria-label="Notifications"
              >
                <Bell size={18} />
                {pendingAppointments.length > 0 && (
                  <span className="notification-dot" />
                )}
              </button>

              {showNotifications && (
                <div className="notification-panel">
                  <h4>Clinical Notifications</h4>
                  <div className="notification-item">
                    <AlertCircle size={16} color="#f59e0b" />
                    <div>
                      <strong>Pending Requests</strong>
                      <p>You have {pendingAppointments.length} pending appointment requests.</p>
                    </div>
                  </div>
                  {appointments.length > 0 && (
                    <div className="notification-item">
                      <Clock size={16} color="#0ea5e9" />
                      <div>
                        <strong>Upcoming Patient</strong>
                        <p>First session at {getAppointmentTime(appointments[0])}.</p>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="header-user">
              <div className="header-avatar">
                {doctorName.charAt(0).toUpperCase()}
              </div>
              <div>
                <strong>Dr. {doctorName}</strong>
                <span>{doctorEmail}</span>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Views */}
        <div className="doctor-view-content">
          {/* DASHBOARD TAB */}
          {activeMenu === "Dashboard" && (
            <>
              {/* Welcome Card */}
              <section className="doctor-welcome">
                <div className="welcome-content">
                  <span className="welcome-label">PRACTITIONER PORTAL</span>
                  <h2>Good day, Dr. {doctorName}! 👋</h2>
                  <p>
                    Manage your upcoming patient visits, confirm pending consultations,
                    and keep your availability updated seamlessly.
                  </p>
                  <div className="welcome-buttons">
                    <button
                      className="primary-button"
                      onClick={() => setActiveMenu("Appointments")}
                    >
                      <span>View Appointments</span>
                      <ArrowRight size={16} />
                    </button>
                    <button
                      className="secondary-button"
                      onClick={() => setActiveMenu("Schedule")}
                    >
                      <span>Manage Schedule</span>
                    </button>
                  </div>
                </div>

                <div className="welcome-illustration">
                  <div className="pulse-circle">
                    <HeartPulse size={36} />
                  </div>
                </div>
              </section>

              {/* Stats */}
              <section className="stats-grid">
                {stats.map((stat) => (
                  <div className="doctor-stat-card" key={stat.title}>
                    <div className={`quick-icon ${stat.className}`}>
                      {stat.icon}
                    </div>
                    <div className="stat-information">
                      <span>{stat.title}</span>
                      <strong>{stat.value}</strong>
                      <small>{stat.description}</small>
                    </div>
                    <ChevronRight size={16} className="stat-arrow" />
                  </div>
                ))}
              </section>

              {/* 2-Column Content */}
              <section className="dashboard-content-grid">
                {/* Upcoming Appointments */}
                <div className="content-card">
                  <div className="card-header">
                    <div>
                      <span className="section-label">UPCOMING</span>
                      <h3>Today's Schedule</h3>
                    </div>
                    <button
                      className="view-all"
                      onClick={() => setActiveMenu("Appointments")}
                    >
                      <span>View all</span>
                      <ArrowRight size={14} />
                    </button>
                  </div>

                  <div className="appointment-list">
                    {appointmentsLoading && (
                      <p style={{ textAlign: "center", padding: "20px", color: "var(--slate-500)" }}>
                        Loading scheduled appointments...
                      </p>
                    )}

                    {appointmentsError && !appointmentsLoading && (
                      <p style={{ textAlign: "center", padding: "20px", color: "var(--rose)" }}>
                        {appointmentsErrorMessage || "Unable to load appointments"}
                      </p>
                    )}

                    {!appointmentsLoading && !appointmentsError && appointments.length === 0 && (
                      <div className="empty-state">
                        <CalendarCheck size={36} color="#0ea5e9" style={{ margin: "0 auto 10px" }} />
                        <h3>No Appointments Scheduled</h3>
                        <p>When patients book your slots, they will appear here.</p>
                      </div>
                    )}

                    {!appointmentsLoading &&
                      !appointmentsError &&
                      appointments.slice(0, 5).map((appointment) => {
                        const patientName = getPatientName(appointment);
                        const status = getAppointmentStatus(appointment?.status);
                        const statusClass =
                          appointment?.status === "CONFIRMED"
                            ? "status confirmed"
                            : appointment?.status === "PENDING"
                            ? "status pending"
                            : "status";

                        return (
                          <div className="appointment-item" key={appointment.id}>
                            <div className="appointment-time">
                              {getAppointmentTime(appointment)}
                            </div>
                            <div className="appointment-avatar">
                              {patientName.charAt(0).toUpperCase()}
                            </div>
                            <div className="appointment-details">
                              <strong>{patientName}</strong>
                              <span>{getAppointmentType(appointment)}</span>
                            </div>
                            <span className={statusClass}>{status}</span>
                            <button
                              className="appointment-action"
                              onClick={() =>
                                alert(`Patient visit details: ${patientName}`)
                              }
                              aria-label="View visit"
                            >
                              <ChevronRight size={16} />
                            </button>
                          </div>
                        );
                      })}
                  </div>
                </div>

                {/* Availability Status */}
                <div className="content-card">
                  <div className="card-header">
                    <div>
                      <span className="section-label">CONSULTATION STATUS</span>
                      <h3>Availability</h3>
                    </div>
                  </div>

                  <div className="availability-status">
                    <div className="online-indicator" />
                    <div>
                      <strong>Active For Bookings</strong>
                      <span>Patients can schedule your open calendar slots.</span>
                    </div>
                  </div>

                  <div className="availability-info">
                    <div>
                      <span>Practice Hours</span>
                      <strong>09:00 AM - 05:00 PM</strong>
                    </div>
                    <div>
                      <span>Next Patient</span>
                      <strong>
                        {appointments.length > 0
                          ? getAppointmentTime(appointments[0])
                          : "None booked"}
                      </strong>
                    </div>
                  </div>

                  <button
                    className="schedule-button"
                    onClick={() => setActiveMenu("Schedule")}
                  >
                    Manage Calendar Slots →
                  </button>
                </div>
              </section>

              {/* Quick Actions */}
              <section className="quick-section">
                <div className="section-heading">
                  <span>SHORTCUTS</span>
                  <h3>Clinical Quick Tools</h3>
                </div>

                <div className="quick-grid">
                  <button onClick={() => setActiveMenu("Appointments")}>
                    <div className="quick-icon blue-bg">
                      <Calendar size={18} />
                    </div>
                    <div>
                      <strong>Appointments</strong>
                      <small>Review scheduled visits</small>
                    </div>
                    <ChevronRight size={14} className="stat-arrow" />
                  </button>

                  <button onClick={() => setActiveMenu("Patients")}>
                    <div className="quick-icon green-bg">
                      <Users size={18} />
                    </div>
                    <div>
                      <strong>Patient Directory</strong>
                      <small>View medical histories</small>
                    </div>
                    <ChevronRight size={14} className="stat-arrow" />
                  </button>

                  <button onClick={() => setActiveMenu("Schedule")}>
                    <div className="quick-icon purple-bg">
                      <Clock size={18} />
                    </div>
                    <div>
                      <strong>Calendar Hours</strong>
                      <small>Adjust slot timings</small>
                    </div>
                    <ChevronRight size={14} className="stat-arrow" />
                  </button>

                  <button onClick={() => setActiveMenu("Messages")}>
                    <div className="quick-icon orange-bg">
                      <MessageSquare size={18} />
                    </div>
                    <div>
                      <strong>Messages</strong>
                      <small>Patient inquiries</small>
                    </div>
                    <ChevronRight size={14} className="stat-arrow" />
                  </button>
                </div>
              </section>
            </>
          )}

          {/* APPOINTMENTS TAB */}
          {activeMenu === "Appointments" && (
            <section className="page-section">
              <div className="page-title-card">
                <h2>All Appointments</h2>
                <p>Complete record of patient consultations and requests.</p>
              </div>

              <div className="large-list-card">
                {appointments.length === 0 ? (
                  <div className="empty-state">
                    <CalendarCheck size={40} color="#0ea5e9" style={{ margin: "0 auto 12px" }} />
                    <h3>No Scheduled Appointments</h3>
                    <p>New appointments will be listed here in real time.</p>
                  </div>
                ) : (
                  appointments.map((appointment) => {
                    const patientName = getPatientName(appointment);
                    const status = getAppointmentStatus(appointment?.status);
                    const statusClass =
                      appointment?.status === "CONFIRMED"
                        ? "status confirmed"
                        : appointment?.status === "PENDING"
                        ? "status pending"
                        : "status";

                    return (
                      <div className="large-list-item" key={appointment.id}>
                        <div className="list-time">
                          {getAppointmentTime(appointment)}
                        </div>
                        <div className="appointment-avatar">
                          {patientName.charAt(0).toUpperCase()}
                        </div>
                        <div className="list-main">
                          <strong>{patientName}</strong>
                          <span>{getAppointmentType(appointment)}</span>
                        </div>
                        <span className={statusClass}>{status}</span>
                        <button
                          className="small-action"
                          onClick={() =>
                            alert(`Consultation file for ${patientName}`)
                          }
                        >
                          Open Visit
                        </button>
                      </div>
                    );
                  })
                )}
              </div>
            </section>
          )}

          {/* PATIENTS TAB */}
          {activeMenu === "Patients" && (
            <section className="page-section">
              <div className="page-title-card">
                <h2>Patient Directory</h2>
                <p>Browse patients who have booked appointments with you.</p>
              </div>

              <div className="patient-grid">
                {Array.from(
                  new Map(
                    appointments
                      .map((appointment) => {
                        const patient = appointment?.patient;
                        const id = patient?.id;
                        if (!id) return null;
                        return [id, getPatientName(appointment)];
                      })
                      .filter(Boolean)
                  ).entries()
                ).map(([id, patient]) => (
                  <div className="patient-card" key={id}>
                    <div className="patient-avatar">
                      {patient.charAt(0).toUpperCase()}
                    </div>
                    <strong>{patient}</strong>
                    <span>Verified Patient</span>
                    <button
                      onClick={() => alert(`Medical profile: ${patient}`)}
                    >
                      View Records
                    </button>
                  </div>
                ))}

                {appointments.length === 0 && (
                  <div className="empty-state" style={{ gridColumn: "1 / -1" }}>
                    <Users size={40} color="#0ea5e9" style={{ margin: "0 auto 12px" }} />
                    <h3>No Patients Registered Yet</h3>
                    <p>Patients who consult with you will be archived here.</p>
                  </div>
                )}
              </div>
            </section>
          )}

          {/* SCHEDULE TAB */}
          {activeMenu === "Schedule" && (
            <section className="page-section">
              <div className="page-title-card">
                <h2>Doctor Schedule & Hours</h2>
                <p>Weekly consultation availability for patient bookings.</p>
              </div>

              <div className="schedule-card">
                {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"].map(
                  (day) => (
                    <div className="schedule-row" key={day}>
                      <strong>{day}</strong>
                      <span>09:00 AM - 05:00 PM</span>
                      <b>Active Hours</b>
                    </div>
                  )
                )}
              </div>
            </section>
          )}

          {/* MESSAGES TAB */}
          {activeMenu === "Messages" && (
            <section className="page-section">
              <div className="page-title-card">
                <h2>Messages & Consultations</h2>
                <p>Secure direct communication channel with patients.</p>
              </div>

              <div className="empty-state">
                <MessageSquare size={40} color="#0ea5e9" style={{ margin: "0 auto 12px" }} />
                <h3>No New Messages</h3>
                <p>Patient chat inquiries and clinical questions will appear here.</p>
              </div>
            </section>
          )}

          {/* PROFILE TAB */}
          {activeMenu === "Profile" && (
            <section className="page-section">
              <div className="page-title-card">
                <h2>Practitioner Profile</h2>
                <p>Manage your verified clinical account details.</p>
              </div>

              <div className="profile-card">
                <div className="profile-large-avatar">
                  {doctorName.charAt(0).toUpperCase()}
                </div>
                <div className="profile-information">
                  <h3>Dr. {doctorName}</h3>
                  <p>{doctorEmail}</p>
                  <span>Specialist Medical Practitioner</span>
                </div>
              </div>
            </section>
          )}
        </div>
      </main>
    </div>
  );
};

export default DoctorDashboard;