import React, { useState, useMemo } from "react";

import {
  LayoutDashboard,
  Stethoscope,
  CalendarDays,
  CalendarPlus,
  FileText,
  Pill,
  MessageCircle,
  User,
  Settings,
  LogOut,
  Bell,
  Search,
  HeartPulse,
  ChevronRight,
  Clock,
  MapPin,
  Video,
  Download,
  Send,
  ShieldCheck,
  X,
  Plus,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../store/slices/authSlice";

import "./PatientDashboard.css";


const doctorsData = [
  {
    id: 1,
    name: "Dr. Ananya Sharma",
    specialty: "Cardiologist",
    hospital: "CareLink Hospital",
    experience: "12 Years",
    rating: "4.9",
  },
  {
    id: 2,
    name: "Dr. Priya Nair",
    specialty: "Dermatologist",
    hospital: "CareLink Medical Center",
    experience: "8 Years",
    rating: "4.8",
  },
  {
    id: 3,
    name: "Dr. Arjun Patel",
    specialty: "Orthopedic",
    hospital: "CareLink Hospital",
    experience: "10 Years",
    rating: "4.7",
  },
];

const initialAppointments = [
  {
    id: 1,
    doctor: "Dr. Ananya Sharma",
    specialty: "Cardiologist",
    date: "15 Sep 2026",
    time: "10:00 AM",
    type: "In-person",
    status: "Upcoming",
  },
  {
    id: 2,
    doctor: "Dr. Priya Nair",
    specialty: "Dermatologist",
    date: "20 Sep 2026",
    time: "2:30 PM",
    type: "Video Consultation",
    status: "Upcoming",
  },
];

const recordsData = [
  {
    id: 1,
    title: "Blood Test Report",
    doctor: "Dr. Ananya Sharma",
    date: "10 Sep 2026",
    type: "Lab Report",
  },
  {
    id: 2,
    title: "General Health Checkup",
    doctor: "Dr. Priya Nair",
    date: "05 Sep 2026",
    type: "Medical Record",
  },
  {
    id: 3,
    title: "ECG Report",
    doctor: "Dr. Ananya Sharma",
    date: "01 Sep 2026",
    type: "Diagnostic Report",
  },
];

const prescriptionsData = [
  {
    id: 1,
    medicine: "Atorvastatin",
    dosage: "10 mg",
    frequency: "Once daily",
    doctor: "Dr. Ananya Sharma",
    status: "Active",
  },
  {
    id: 2,
    medicine: "Vitamin D3",
    dosage: "1000 IU",
    frequency: "Once daily",
    doctor: "Dr. Priya Nair",
    status: "Active",
  },
];

function PatientDashboard() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth || {});

  const [activeSection, setActiveSection] = useState("dashboard");
  const [showBooking, setShowBooking] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const [appointments, setAppointments] = useState(initialAppointments);

  const [booking, setBooking] = useState({
    doctor: "",
    date: "",
    time: "",
    type: "In-person",
  });

  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([
    {
      id: 1,
      from: "CareLink Support",
      text: "Welcome to CareLink. How can we help you?",
      time: "Today",
    },
  ]);

  const [profile, setProfile] = useState({
    name: user?.fullName || user?.name || "Patient Member",
    email: user?.email || "patient@carelink.com",
    phone: user?.phoneNumber || "+91 98765 43210",
  });

  const filteredDoctors = useMemo(() => {
    const query = search.toLowerCase();

    return doctorsData.filter(
      (doctor) =>
        doctor.name.toLowerCase().includes(query) ||
        doctor.specialty.toLowerCase().includes(query) ||
        doctor.hospital.toLowerCase().includes(query)
    );
  }, [search]);

  const openSection = (section) => {
    setActiveSection(section);
    setShowNotifications(false);
    setShowProfile(false);
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleLogout = () => {
    const confirmLogout = window.confirm(
      "Are you sure you want to logout?"
    );

    if (!confirmLogout) return;

    dispatch(logout());
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("authUser");

    navigate("/login");
  };

  const handleBooking = (e) => {
    e.preventDefault();

    if (!booking.doctor || !booking.date || !booking.time) {
      alert("Please select doctor, date and time.");
      return;
    }

    const selectedDoctor = doctorsData.find(
      (doctor) => doctor.id === Number(booking.doctor)
    );

    const newAppointment = {
      id: Date.now(),
      doctor: selectedDoctor?.name || "Doctor",
      specialty: selectedDoctor?.specialty || "",
      date: booking.date,
      time: booking.time,
      type: booking.type,
      status: "Upcoming",
    };

    setAppointments((prev) => [...prev, newAppointment]);

    setBooking({
      doctor: "",
      date: "",
      time: "",
      type: "In-person",
    });

    setShowBooking(false);

    alert("Appointment booked successfully!");

    setActiveSection("appointments");
  };

  const cancelAppointment = (id) => {
    const confirmCancel = window.confirm(
      "Do you want to cancel this appointment?"
    );

    if (!confirmCancel) return;

    setAppointments((prev) =>
      prev.filter((appointment) => appointment.id !== id)
    );
  };

  const sendMessage = () => {
    if (!message.trim()) return;

    setMessages((prev) => [
      ...prev,
      {
        id: Date.now(),
        from: "You",
        text: message,
        time: "Now",
      },
    ]);

    setMessage("");
  };

  const downloadRecord = (record) => {
    const content = `
CareLink Healthcare

Medical Record
-------------------------
Title: ${record.title}
Doctor: ${record.doctor}
Date: ${record.date}
Type: ${record.type}

This is a demo medical record generated by CareLink.
`;

    const blob = new Blob([content], {
      type: "text/plain",
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = `${record.title.replace(/\s+/g, "_")}.txt`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  const renderSidebar = () => (
    <aside className="patient-sidebar">
      <div className="patient-logo">
        <div className="patient-logo-icon">
          <HeartPulse size={21} />
        </div>

        <span>CareLink</span>
      </div>

      <nav className="patient-navigation">
        <button
          className={
            activeSection === "dashboard"
              ? "patient-nav-item active"
              : "patient-nav-item"
          }
          onClick={() => openSection("dashboard")}
        >
          <LayoutDashboard size={17} />
          <span>Dashboard</span>
        </button>

        <button
          className={
            activeSection === "doctors"
              ? "patient-nav-item active"
              : "patient-nav-item"
          }
          onClick={() => openSection("doctors")}
        >
          <Stethoscope size={17} />
          <span>Find Doctors</span>
        </button>

        <button
          className={
            activeSection === "book"
              ? "patient-nav-item active"
              : "patient-nav-item"
          }
          onClick={() => {
            setActiveSection("book");
            setShowBooking(true);
          }}
        >
          <CalendarPlus size={17} />
          <span>Book Appointment</span>
        </button>

        <button
          className={
            activeSection === "appointments"
              ? "patient-nav-item active"
              : "patient-nav-item"
          }
          onClick={() => openSection("appointments")}
        >
          <CalendarDays size={17} />
          <span>My Appointments</span>
        </button>

        <button
          className={
            activeSection === "records"
              ? "patient-nav-item active"
              : "patient-nav-item"
          }
          onClick={() => openSection("records")}
        >
          <FileText size={17} />
          <span>Health Records</span>
        </button>

        <button
          className={
            activeSection === "prescriptions"
              ? "patient-nav-item active"
              : "patient-nav-item"
          }
          onClick={() => openSection("prescriptions")}
        >
          <Pill size={17} />
          <span>Prescriptions</span>
        </button>

        <button
          className={
            activeSection === "messages"
              ? "patient-nav-item active"
              : "patient-nav-item"
          }
          onClick={() => openSection("messages")}
        >
          <MessageCircle size={17} />
          <span>Messages</span>
        </button>

        <button
          className={
            activeSection === "profile"
              ? "patient-nav-item active"
              : "patient-nav-item"
          }
          onClick={() => openSection("profile")}
        >
          <User size={17} />
          <span>Profile</span>
        </button>

        <button
          className={
            activeSection === "settings"
              ? "patient-nav-item active"
              : "patient-nav-item"
          }
          onClick={() => openSection("settings")}
        >
          <Settings size={17} />
          <span>Settings</span>
        </button>
      </nav>

      <button
        className="patient-logout"
        onClick={handleLogout}
      >
        <LogOut size={17} />
        <span>Logout</span>
      </button>
    </aside>
  );

  const renderHeader = () => (
    <header className="patient-header">
      <div />

      <div className="patient-header-right">
        <div className="notification-wrapper">
          <button
            className="notification-button"
            onClick={() =>
              setShowNotifications(!showNotifications)
            }
          >
            <Bell size={18} />

            <span className="notification-dot"></span>
          </button>

          {showNotifications && (
            <div className="notification-panel">
              <h4>Notifications</h4>

              <div className="notification-item">
                <Bell size={15} />

                <div>
                  <strong>Appointment Reminder</strong>
                  <p>
                    Your appointment is scheduled soon.
                  </p>
                </div>
              </div>

              <div className="notification-item">
                <MessageCircle size={15} />

                <div>
                  <strong>New Message</strong>
                  <p>
                    You have a message from CareLink Support.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        <button
          className="patient-profile-mini"
          onClick={() => setShowProfile(!showProfile)}
        >
          <div className="patient-avatar">D</div>

          <div>
            <strong>{profile.email}</strong>
            <small>Patient</small>
          </div>
        </button>
      </div>
    </header>
  );

  const renderDashboard = () => {
    const upcomingCount = appointments.length;

    return (
      <>
        <div className="patient-welcome">
          <h1>
            Hi, {profile.email}! 👋
          </h1>

          <p>
            Take charge of your health with CareLink.
          </p>
        </div>

        <section className="patient-hero">
          <div className="patient-hero-content">
            <span>YOUR HEALTH MATTERS</span>

            <h2>
              Better Health
              <br />
              Brighter Tomorrow
            </h2>

            <p>
              Book appointments, manage your health records
              and stay connected with your doctors.
            </p>

            <button
              className="primary-button"
              onClick={() => {
                setActiveSection("book");
                setShowBooking(true);
              }}
            >
              <CalendarPlus size={17} />
              Book an Appointment
            </button>
          </div>

          <div className="patient-hero-art">
            ❤️
          </div>
        </section>

        <div className="patient-stats">
          <div
            className="patient-stat-card clickable"
            onClick={() => openSection("appointments")}
          >
            <div className="stat-icon green">
              <CalendarDays size={19} />
            </div>

            <div>
              <span>Appointments</span>
              <strong>{upcomingCount}</strong>
              <small>Upcoming</small>
            </div>
          </div>

          <div
            className="patient-stat-card clickable"
            onClick={() => openSection("records")}
          >
            <div className="stat-icon blue">
              <FileText size={19} />
            </div>

            <div>
              <span>Health Records</span>
              <strong>{recordsData.length}</strong>
              <small>Total Records</small>
            </div>
          </div>

          <div
            className="patient-stat-card clickable"
            onClick={() => openSection("prescriptions")}
          >
            <div className="stat-icon orange">
              <Pill size={19} />
            </div>

            <div>
              <span>Prescriptions</span>
              <strong>{prescriptionsData.length}</strong>
              <small>Active</small>
            </div>
          </div>

          <div
            className="patient-stat-card clickable"
            onClick={() => openSection("messages")}
          >
            <div className="stat-icon red">
              <MessageCircle size={19} />
            </div>

            <div>
              <span>Messages</span>
              <strong>{messages.length}</strong>
              <small>Messages</small>
            </div>
          </div>
        </div>

        <div className="dashboard-grid">
          <section className="patient-card">
            <div className="card-heading">
              <h3>Next Appointment</h3>

              <button
                onClick={() => openSection("appointments")}
              >
                View All
                <ChevronRight size={15} />
              </button>
            </div>

            {appointments.length > 0 ? (
              <div className="next-appointment">
                <div className="doctor-icon">
                  <Stethoscope size={27} />
                </div>

                <div className="appointment-info">
                  <h4>{appointments[0].doctor}</h4>

                  <span>
                    {appointments[0].specialty}
                  </span>

                  <div className="appointment-details">
                    <span>
                      <CalendarDays size={13} />
                      {appointments[0].date}
                    </span>

                    <span>
                      <Clock size={13} />
                      {appointments[0].time}
                    </span>

                    <span>
                      <MapPin size={13} />
                      CareLink Hospital
                    </span>
                  </div>
                </div>

                <div className="appointment-actions">
                  <button
                    onClick={() =>
                      alert(
                        `Appointment with ${appointments[0].doctor}`
                      )
                    }
                  >
                    View Details
                  </button>

                  <button
                    className="secondary-action"
                    onClick={() =>
                      alert(
                        "Reschedule functionality is ready to connect to your backend."
                      )
                    }
                  >
                    Reschedule
                  </button>
                </div>
              </div>
            ) : (
              <div className="empty-state">
                <CalendarDays size={35} />

                <h4>No upcoming appointments</h4>

                <p>
                  Book an appointment with a doctor.
                </p>

                <button
                  className="primary-button"
                  onClick={() => {
                    setActiveSection("book");
                    setShowBooking(true);
                  }}
                >
                  Book Appointment
                </button>
              </div>
            )}
          </section>

          <section className="patient-card">
            <div className="card-heading">
              <h3>Quick Actions</h3>
            </div>

            <div className="quick-actions">
              <button
                onClick={() => {
                  setActiveSection("book");
                  setShowBooking(true);
                }}
              >
                <CalendarPlus size={19} />
                <span>Book Appointment</span>
              </button>

              <button
                onClick={() => openSection("doctors")}
              >
                <Search size={19} />
                <span>Find Doctors</span>
              </button>

              <button
                onClick={() => openSection("prescriptions")}
              >
                <Pill size={19} />
                <span>View Prescriptions</span>
              </button>

              <button
                onClick={() => openSection("records")}
              >
                <FileText size={19} />
                <span>Health Records</span>
              </button>
            </div>
          </section>
        </div>

        <section className="patient-card doctors-section">
          <div className="card-heading">
            <h3>Recommended Doctors</h3>

            <button onClick={() => openSection("doctors")}>
              View All
              <ChevronRight size={15} />
            </button>
          </div>

          <div className="doctor-grid">
            {doctorsData.map((doctor) => (
              <div
                className="doctor-card"
                key={doctor.id}
              >
                <div className="doctor-avatar">
                  {doctor.name
                    .replace("Dr. ", "")
                    .split(" ")
                    .map((x) => x[0])
                    .join("")}
                </div>

                <h4>{doctor.name}</h4>

                <p>{doctor.specialty}</p>

                <span>⭐ {doctor.rating}</span>

                <button
                  onClick={() => {
                    setBooking((prev) => ({
                      ...prev,
                      doctor: String(doctor.id),
                    }));

                    setActiveSection("book");
                    setShowBooking(true);
                  }}
                >
                  Book Now
                </button>
              </div>
            ))}
          </div>
        </section>
      </>
    );
  };

  const renderDoctors = () => (
    <section className="content-page">
      <div className="page-title">
        <div>
          <h1>Find Doctors</h1>
          <p>Find the right doctor for your healthcare needs.</p>
        </div>

        <button
          className="primary-button"
          onClick={() => {
            setActiveSection("book");
            setShowBooking(true);
          }}
        >
          <Plus size={17} />
          Book Appointment
        </button>
      </div>

      <div className="doctor-search">
        <Search size={18} />
        <input
          type="text"
          placeholder="Search doctors, specialties or hospitals..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="doctor-list-grid">
        {filteredDoctors.map((doctor) => (
          <div className="doctor-large-card" key={doctor.id}>
            <div className="doctor-large-top">
              <div className="doctor-avatar large">
                {doctor.name
                  .replace("Dr. ", "")
                  .split(" ")
                  .map((x) => x[0])
                  .join("")}
              </div>

              <div>
                <h3>{doctor.name}</h3>
                <p>{doctor.specialty}</p>
              </div>
            </div>

            <div className="doctor-meta">
              <span>⭐ {doctor.rating}</span>
              <span>{doctor.experience}</span>
              <span>{doctor.hospital}</span>
            </div>

            <button
              className="primary-button full"
              onClick={() => {
                setBooking({
                  doctor: String(doctor.id),
                  date: "",
                  time: "",
                  type: "In-person",
                });

                setShowBooking(true);
              }}
            >
              <CalendarPlus size={16} />
              Book Appointment
            </button>
          </div>
        ))}
      </div>
    </section>
  );

  const renderAppointments = () => (
    <section className="content-page">
      <div className="page-title">
        <div>
          <h1>My Appointments</h1>
          <p>Manage your upcoming healthcare appointments.</p>
        </div>

        <button
          className="primary-button"
          onClick={() => setShowBooking(true)}
        >
          <CalendarPlus size={17} />
          New Appointment
        </button>
      </div>

      {appointments.length === 0 ? (
        <div className="large-empty-state">
          <CalendarDays size={50} />

          <h3>No appointments found</h3>

          <p>Book your next appointment today.</p>

          <button
            className="primary-button"
            onClick={() => setShowBooking(true)}
          >
            Book Appointment
          </button>
        </div>
      ) : (
        <div className="appointment-list">
          {appointments.map((appointment) => (
            <div
              className="appointment-list-card"
              key={appointment.id}
            >
              <div className="appointment-list-icon">
                <Stethoscope size={25} />
              </div>

              <div className="appointment-list-info">
                <h3>{appointment.doctor}</h3>

                <p>{appointment.specialty}</p>

                <div>
                  <span>
                    <CalendarDays size={14} />
                    {appointment.date}
                  </span>

                  <span>
                    <Clock size={14} />
                    {appointment.time}
                  </span>

                  <span>
                    {appointment.type === "Video Consultation" ? (
                      <Video size={14} />
                    ) : (
                      <MapPin size={14} />
                    )}

                    {appointment.type}
                  </span>
                </div>
              </div>

              <div className="appointment-list-actions">
                <span className="status-badge">
                  {appointment.status}
                </span>

                <button
                  onClick={() =>
                    alert(
                      `Appointment with ${appointment.doctor}`
                    )
                  }
                >
                  View
                </button>

                <button
                  className="danger-button"
                  onClick={() =>
                    cancelAppointment(appointment.id)
                  }
                >
                  Cancel
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );

  const renderRecords = () => (
    <section className="content-page">
      <div className="page-title">
        <div>
          <h1>Health Records</h1>
          <p>Access and manage your medical records.</p>
        </div>
      </div>

      <div className="records-list">
        {recordsData.map((record) => (
          <div className="record-card" key={record.id}>
            <div className="record-icon">
              <FileText size={23} />
            </div>

            <div className="record-info">
              <h3>{record.title}</h3>

              <p>{record.type}</p>

              <span>
                {record.doctor} • {record.date}
              </span>
            </div>

            <button
              className="outline-button"
              onClick={() => downloadRecord(record)}
            >
              <Download size={16} />
              Download
            </button>
          </div>
        ))}
      </div>
    </section>
  );

  const renderPrescriptions = () => (
    <section className="content-page">
      <div className="page-title">
        <div>
          <h1>Prescriptions</h1>
          <p>View your active medicines and prescriptions.</p>
        </div>
      </div>

      <div className="prescription-list">
        {prescriptionsData.map((prescription) => (
          <div
            className="prescription-card"
            key={prescription.id}
          >
            <div className="prescription-icon">
              <Pill size={23} />
            </div>

            <div className="prescription-info">
              <h3>{prescription.medicine}</h3>

              <p>
                {prescription.dosage} •{" "}
                {prescription.frequency}
              </p>

              <span>
                Prescribed by {prescription.doctor}
              </span>
            </div>

            <span className="active-badge">
              {prescription.status}
            </span>
          </div>
        ))}
      </div>
    </section>
  );

  const renderMessages = () => (
    <section className="content-page">
      <div className="page-title">
        <div>
          <h1>Messages</h1>
          <p>Stay connected with your healthcare team.</p>
        </div>
      </div>

      <div className="messages-container">
        <div className="messages-list">
          {messages.map((item) => (
            <div
              className={
                item.from === "You"
                  ? "message-bubble own"
                  : "message-bubble"
              }
              key={item.id}
            >
              <strong>{item.from}</strong>
              <p>{item.text}</p>
              <small>{item.time}</small>
            </div>
          ))}
        </div>

        <div className="message-input">
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Write a message..."
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                sendMessage();
              }
            }}
          />

          <button onClick={sendMessage}>
            <Send size={17} />
          </button>
        </div>
      </div>
    </section>
  );

  const renderProfile = () => (
    <section className="content-page">
      <div className="page-title">
        <div>
          <h1>Profile</h1>
          <p>Manage your personal information.</p>
        </div>
      </div>

      <div className="profile-card">
        <div className="profile-large-avatar">D</div>

        <div className="profile-form">
          <label>Full Name</label>

          <input
            value={profile.name}
            onChange={(e) =>
              setProfile({
                ...profile,
                name: e.target.value,
              })
            }
          />

          <label>Email Address</label>

          <input
            value={profile.email}
            onChange={(e) =>
              setProfile({
                ...profile,
                email: e.target.value,
              })
            }
          />

          <label>Phone Number</label>

          <input
            value={profile.phone}
            onChange={(e) =>
              setProfile({
                ...profile,
                phone: e.target.value,
              })
            }
          />

          <button
            className="primary-button"
            onClick={() =>
              alert("Profile updated successfully!")
            }
          >
            Save Changes
          </button>
        </div>
      </div>
    </section>
  );

  const renderSettings = () => (
    <section className="content-page">
      <div className="page-title">
        <div>
          <h1>Settings</h1>
          <p>Manage your CareLink preferences.</p>
        </div>
      </div>

      <div className="settings-card">
        <div className="settings-row">
          <div>
            <h3>Email Notifications</h3>
            <p>Receive appointment and healthcare updates.</p>
          </div>

          <input
            type="checkbox"
            defaultChecked
          />
        </div>

        <div className="settings-row">
          <div>
            <h3>Appointment Reminders</h3>
            <p>Get reminders before appointments.</p>
          </div>

          <input
            type="checkbox"
            defaultChecked
          />
        </div>

        <div className="settings-row">
          <div>
            <h3>Privacy Protection</h3>
            <p>Your healthcare information is protected.</p>
          </div>

          <ShieldCheck size={23} />
        </div>

        <button
          className="primary-button"
          onClick={() =>
            alert("Settings saved successfully!")
          }
        >
          Save Settings
        </button>
      </div>
    </section>
  );

  const renderContent = () => {
    switch (activeSection) {
      case "doctors":
        return renderDoctors();

      case "appointments":
        return renderAppointments();

      case "records":
        return renderRecords();

      case "prescriptions":
        return renderPrescriptions();

      case "messages":
        return renderMessages();

      case "profile":
        return renderProfile();

      case "settings":
        return renderSettings();

      case "dashboard":
      default:
        return renderDashboard();
    }
  };

  return (
    <div className="patient-dashboard">
      <div className="ambient-background">
        <div className="ambient-orb ambient-orb-1" />
        <div className="ambient-orb ambient-orb-2" />
        <div className="ambient-orb ambient-orb-3" />
      </div>

      {renderSidebar()}

      <div className="patient-main">
        {renderHeader()}

        <main className="patient-content">
          {renderContent()}
        </main>
      </div>

      {showBooking && (
        <div
          className="modal-overlay"
          onClick={() => setShowBooking(false)}
        >
          <div
            className="booking-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <div>
                <h2>Book Appointment</h2>
                <p>Select your doctor and appointment details.</p>
              </div>

              <button
                className="modal-close"
                onClick={() => setShowBooking(false)}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleBooking}>
              <label>Select Doctor</label>

              <select
                value={booking.doctor}
                onChange={(e) =>
                  setBooking({
                    ...booking,
                    doctor: e.target.value,
                  })
                }
              >
                <option value="">
                  Choose a doctor
                </option>

                {doctorsData.map((doctor) => (
                  <option
                    value={doctor.id}
                    key={doctor.id}
                  >
                    {doctor.name} - {doctor.specialty}
                  </option>
                ))}
              </select>

              <label>Appointment Date</label>

              <input
                type="date"
                value={booking.date}
                min={
                  new Date()
                    .toISOString()
                    .split("T")[0]
                }
                onChange={(e) =>
                  setBooking({
                    ...booking,
                    date: e.target.value,
                  })
                }
              />

              <label>Appointment Time</label>

              <input
                type="time"
                value={booking.time}
                onChange={(e) =>
                  setBooking({
                    ...booking,
                    time: e.target.value,
                  })
                }
              />

              <label>Appointment Type</label>

              <select
                value={booking.type}
                onChange={(e) =>
                  setBooking({
                    ...booking,
                    type: e.target.value,
                  })
                }
              >
                <option value="In-person">
                  In-person
                </option>

                <option value="Video Consultation">
                  Video Consultation
                </option>
              </select>

              <button
                type="submit"
                className="primary-button full"
              >
                <CalendarPlus size={17} />
                Confirm Appointment
              </button>
            </form>
          </div>
        </div>
      )}

      {showProfile && (
        <div
          className="profile-popup-overlay"
          onClick={() => setShowProfile(false)}
        >
          <div
            className="profile-popup"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="profile-popup-avatar">
              D
            </div>

            <h3>{profile.name}</h3>

            <p>{profile.email}</p>

            <span>Patient</span>

            <button
              onClick={() => {
                setShowProfile(false);
                openSection("profile");
              }}
            >
              View Profile
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default PatientDashboard;