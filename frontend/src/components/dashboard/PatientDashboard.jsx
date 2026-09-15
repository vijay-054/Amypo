import React, { useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  Activity,
  Bell,
  CalendarDays,
  CalendarPlus,
  Clock3,
  FilePlus2,
  FileText,
  LayoutDashboard,
  LogOut,
  MapPin,
  MessageCircle,
  Pill,
  Search,
  Settings,
  Stethoscope,
  UserRound,
  HeartPulse,
  Star,
  X,
  CheckCircle2,
  Upload,
  ChevronRight,
  Phone,
  Mail,
  ShieldCheck,
} from "lucide-react";

import { logout } from "../../store/slices/authSlice";

import "./Dashboard.css";


/* =========================================================
   PATIENT DASHBOARD
========================================================= */

const PatientDashboard = () => {
  const dispatch = useDispatch();

  const { user } = useSelector(
    (state) => state.auth || {}
  );

  /* =========================================================
     USER
  ========================================================= */

  const userName =
    user?.fullName ||
    user?.name ||
    user?.email?.split("@")[0] ||
    "Patient";

  const userEmail =
    user?.email ||
    "patient@carelink.com";


  /* =========================================================
     PAGE STATE
  ========================================================= */

  const [activePage, setActivePage] =
    useState("Dashboard");

  const [showNotifications, setShowNotifications] =
    useState(false);

  const [search, setSearch] = useState("");

  const [selectedSpecialty, setSelectedSpecialty] =
    useState("All Specialties");

  const [selectedDoctor, setSelectedDoctor] =
    useState(null);

  const [showBooking, setShowBooking] =
    useState(false);

  const [showToast, setShowToast] =
    useState(false);

  const [toastMessage, setToastMessage] =
    useState("");

  const [appointmentDate, setAppointmentDate] =
    useState("");

  const [appointmentTime, setAppointmentTime] =
    useState("10:00 AM");


  /* =========================================================
     SAMPLE DOCTORS
  ========================================================= */

  const doctors = [
    {
      id: 1,
      initials: "RM",
      name: "Dr. Rohan Mehta",
      specialty: "General Physician",
      experience: "8 Years",
      fee: "₹500",
      rating: "4.8",
      reviews: "120",
      available: "Today, 10:00 AM",
    },

    {
      id: 2,
      initials: "PN",
      name: "Dr. Priya Nair",
      specialty: "Dermatologist",
      experience: "7 Years",
      fee: "₹600",
      rating: "4.7",
      reviews: "98",
      available: "Today, 2:30 PM",
    },

    {
      id: 3,
      initials: "AP",
      name: "Dr. Arjun Patel",
      specialty: "Orthopedic",
      experience: "10 Years",
      fee: "₹700",
      rating: "4.6",
      reviews: "76",
      available: "Tomorrow, 9:00 AM",
    },

    {
      id: 4,
      initials: "AS",
      name: "Dr. Ananya Sharma",
      specialty: "Cardiologist",
      experience: "12 Years",
      fee: "₹800",
      rating: "4.9",
      reviews: "145",
      available: "Today, 4:00 PM",
    },

    {
      id: 5,
      initials: "KS",
      name: "Dr. Karan Singh",
      specialty: "Neurologist",
      experience: "9 Years",
      fee: "₹900",
      rating: "4.8",
      reviews: "110",
      available: "Tomorrow, 11:00 AM",
    },

    {
      id: 6,
      initials: "VS",
      name: "Dr. Varsha S",
      specialty: "Pediatrician",
      experience: "6 Years",
      fee: "₹550",
      rating: "4.7",
      reviews: "87",
      available: "Today, 5:00 PM",
    },
  ];


  /* =========================================================
     APPOINTMENTS
  ========================================================= */

  const [appointments, setAppointments] =
    useState([
      {
        id: 1,
        doctor: "Dr. Ananya Sharma",
        specialty: "Cardiologist",
        date: "15 Sep 2026",
        time: "10:00 AM",
        location: "City Care Hospital",
        status: "Confirmed",
      },
    ]);


  /* =========================================================
     FILTER DOCTORS
  ========================================================= */

  const filteredDoctors = useMemo(() => {
    return doctors.filter((doctor) => {
      const searchValue =
        search.trim().toLowerCase();

      const matchesSearch =
        !searchValue ||
        doctor.name.toLowerCase().includes(searchValue) ||
        doctor.specialty
          .toLowerCase()
          .includes(searchValue);

      const matchesSpecialty =
        selectedSpecialty === "All Specialties" ||
        doctor.specialty === selectedSpecialty;

      return (
        matchesSearch &&
        matchesSpecialty
      );
    });
  }, [search, selectedSpecialty]);


  /* =========================================================
     PAGE NAVIGATION
  ========================================================= */

  const goTo = (page) => {
    setActivePage(page);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };


  /* =========================================================
     TOAST
  ========================================================= */

  const showMessage = (message) => {
    setToastMessage(message);
    setShowToast(true);

    setTimeout(() => {
      setShowToast(false);
    }, 2500);
  };


  /* =========================================================
     LOGOUT
  ========================================================= */

  const handleLogout = () => {
    dispatch(logout());

    localStorage.removeItem("user");
    localStorage.removeItem("token");
    localStorage.removeItem("authToken");
    localStorage.removeItem("carelinkToken");
    localStorage.removeItem("carelinkUser");

    window.location.href = "/login";
  };


  /* =========================================================
     BOOK DOCTOR
  ========================================================= */

  const openBooking = (doctor) => {
    setSelectedDoctor(doctor);
    setAppointmentDate("");
    setAppointmentTime("10:00 AM");
    setShowBooking(true);
  };


  /* =========================================================
     CONFIRM BOOKING
  ========================================================= */

  const confirmBooking = () => {
    if (!selectedDoctor) {
      return;
    }

    if (!appointmentDate) {
      showMessage("Please select an appointment date.");
      return;
    }

    const newAppointment = {
      id: Date.now(),
      doctor: selectedDoctor.name,
      specialty: selectedDoctor.specialty,
      date: appointmentDate,
      time: appointmentTime,
      location: "CareLink Healthcare",
      status: "Pending",
    };

    setAppointments((previous) => [
      ...previous,
      newAppointment,
    ]);

    setShowBooking(false);

    setSelectedDoctor(null);

    setActivePage("Appointments");

    showMessage(
      "Appointment booked successfully!"
    );
  };


  /* =========================================================
     SIDEBAR ITEM
  ========================================================= */

  const SidebarItem = ({
    page,
    icon,
    children,
  }) => {
    return (
      <button
        type="button"
        className={`dashboard-nav-item ${
          activePage === page ? "active" : ""
        }`}
        onClick={() => goTo(page)}
      >
        <span>{icon}</span>
        {children}
      </button>
    );
  };


  /* =========================================================
     RETURN
  ========================================================= */

  return (
    <div className="care-dashboard patient-dashboard">


      {/* =====================================================
          SIDEBAR
      ===================================================== */}

      <aside className="dashboard-sidebar">


        {/* LOGO */}

        <div className="dashboard-logo">

          <div className="logo-heart">
            <HeartPulse
              size={20}
              strokeWidth={2.4}
            />
          </div>

          <span>CareLink</span>

        </div>


        {/* NAVIGATION */}

        <nav className="dashboard-nav">

          <SidebarItem
            page="Dashboard"
            icon={
              <LayoutDashboard size={17} />
            }
          >
            Dashboard
          </SidebarItem>


          <SidebarItem
            page="Find Doctors"
            icon={
              <Stethoscope size={17} />
            }
          >
            Find Doctors
          </SidebarItem>


          <SidebarItem
            page="Book Appointment"
            icon={
              <CalendarPlus size={17} />
            }
          >
            Book Appointment
          </SidebarItem>


          <SidebarItem
            page="Appointments"
            icon={
              <CalendarDays size={17} />
            }
          >
            My Appointments
          </SidebarItem>


          <SidebarItem
            page="Health Records"
            icon={
              <FileText size={17} />
            }
          >
            Health Records
          </SidebarItem>


          <SidebarItem
            page="Prescriptions"
            icon={
              <Pill size={17} />
            }
          >
            Prescriptions
          </SidebarItem>


          <SidebarItem
            page="Messages"
            icon={
              <MessageCircle size={17} />
            }
          >
            Messages
          </SidebarItem>


          <SidebarItem
            page="Profile"
            icon={
              <UserRound size={17} />
            }
          >
            Profile
          </SidebarItem>


          <SidebarItem
            page="Settings"
            icon={
              <Settings size={17} />
            }
          >
            Settings
          </SidebarItem>

        </nav>


        {/* LOGOUT */}

        <button
          type="button"
          className="dashboard-logout"
          onClick={handleLogout}
        >
          <span>
            <LogOut size={17} />
          </span>

          Logout
        </button>

      </aside>


      {/* =====================================================
          MAIN
      ===================================================== */}

      <main className="dashboard-main">


        {/* ===================================================
            TOP BAR
        =================================================== */}

        <header className="dashboard-topbar">

          <div></div>


          <div className="topbar-user">

            <button
              type="button"
              className="notification-button"
              aria-label="Notifications"
              onClick={() =>
                setShowNotifications(
                  !showNotifications
                )
              }
            >
              <Bell size={17} />

              <span className="notification-dot"></span>
            </button>


            <div className="user-avatar patient-avatar">
              {userName
                .charAt(0)
                .toUpperCase()}
            </div>


            <div className="user-info">

              <strong>
                {userName}
              </strong>

              <span>
                Patient
              </span>

            </div>

          </div>


          {/* NOTIFICATIONS */}

          {showNotifications && (

            <div className="notification-panel">

              <div className="notification-panel-header">

                <h3>
                  Notifications
                </h3>

                <button
                  type="button"
                  onClick={() =>
                    setShowNotifications(false)
                  }
                >
                  <X size={16} />
                </button>

              </div>


              <div className="notification">

                <span className="notification-circle">
                  ✓
                </span>

                <div>

                  <strong>
                    Welcome to CareLink
                  </strong>

                  <p>
                    Your account is ready to use.
                  </p>

                </div>

              </div>


              <div className="notification">

                <span className="notification-circle">
                  !
                </span>

                <div>

                  <strong>
                    Health reminder
                  </strong>

                  <p>
                    Keep your medical records updated.
                  </p>

                </div>

              </div>

            </div>

          )}

        </header>


        {/* ===================================================
            CONTENT
        =================================================== */}

        <div className="dashboard-content">


          {/* =================================================
              DASHBOARD
          ================================================= */}

          {activePage === "Dashboard" && (

            <>

              <section className="dashboard-heading">

                <h1>
                  Hi, {userName}! 👋
                </h1>

                <p>
                  Take charge of your health with CareLink.
                </p>

              </section>


              {/* HERO */}

              <section className="patient-hero">

                <div className="patient-hero-content">

                  <span className="welcome-tag">
                    CARELINK HEALTHCARE
                  </span>

                  <h2>
                    Better Health
                    <br />
                    Brighter Tomorrow
                  </h2>

                  <p>
                    Book appointments, manage your
                    health records and stay connected
                    with your doctors.
                  </p>

                  <button
                    type="button"
                    className="hero-button patient-button"
                    onClick={() =>
                      goTo("Book Appointment")
                    }
                  >
                    <CalendarPlus size={15} />

                    Book an Appointment
                  </button>

                </div>


                <div
                  className="patient-hero-art"
                  aria-hidden="true"
                >

                  <div className="leaf leaf-one">
                    🌿
                  </div>

                  <div className="patient-woman">
                    👩🏻
                  </div>

                  <div className="heart-shape">
                    ♥
                  </div>

                </div>


                <div className="hero-script">
                  Your Health
                  <br />
                  Matters
                </div>

              </section>


              {/* STATS */}

              <section className="dashboard-stats">

                <Stat
                  icon={
                    <CalendarDays size={19} />
                  }
                  tone="mint"
                  label="Appointments"
                  value={appointments.length}
                  note="Upcoming"
                />

                <Stat
                  icon={
                    <FileText size={19} />
                  }
                  tone="teal"
                  label="Health Records"
                  value="5"
                  note="Total Records"
                />

                <Stat
                  icon={
                    <Pill size={19} />
                  }
                  tone="orange"
                  label="Prescriptions"
                  value="2"
                  note="Active"
                />

                <Stat
                  icon={
                    <MessageCircle size={19} />
                  }
                  tone="coral"
                  label="Messages"
                  value="1"
                  note="Unread"
                />

              </section>


              {/* TWO COLUMNS */}

              <section className="two-column-grid">


                {/* NEXT APPOINTMENT */}

                <div className="dashboard-card appointment-card">

                  <div className="card-heading">

                    <h3>
                      Next Appointment
                    </h3>

                  </div>


                  {appointments.length > 0 ? (

                    <>

                      <div className="doctor-appointment">

                        <div className="doctor-photo">
                          <Stethoscope size={34} />
                        </div>


                        <div className="appointment-doctor">

                          <strong>
                            {appointments[0].doctor}
                          </strong>

                          <span>
                            {appointments[0].specialty}
                          </span>

                          <small>
                            <CalendarDays size={11} />

                            {appointments[0].date}
                          </small>

                          <small>
                            <Clock3 size={11} />

                            {appointments[0].time}
                          </small>

                          <small>
                            <MapPin size={11} />

                            {appointments[0].location}
                          </small>

                        </div>

                      </div>


                      <div className="appointment-actions">

                        <button
                          type="button"
                          className="outline-button"
                          onClick={() =>
                            goTo("Appointments")
                          }
                        >
                          View Details
                        </button>

                        <button
                          type="button"
                          className="green-button"
                          onClick={() =>
                            showMessage(
                              "Reschedule option selected"
                            )
                          }
                        >
                          Reschedule
                        </button>

                      </div>

                    </>

                  ) : (

                    <div className="empty-state">

                      <CalendarDays size={35} />

                      <h3>
                        No upcoming appointments
                      </h3>

                      <button
                        type="button"
                        className="primary-btn"
                        onClick={() =>
                          goTo("Find Doctors")
                        }
                      >
                        Find a Doctor
                      </button>

                    </div>

                  )}

                </div>


                {/* QUICK ACTIONS */}

                <div className="dashboard-card">

                  <div className="card-heading">

                    <h3>
                      Quick Actions
                    </h3>

                  </div>


                  <div className="quick-action-grid">


                    <button
                      type="button"
                      className="quick-action green-action"
                      onClick={() =>
                        goTo("Book Appointment")
                      }
                    >

                      <CalendarPlus size={20} />

                      <small>
                        Book Appointment
                      </small>

                    </button>


                    <button
                      type="button"
                      className="quick-action blue-action"
                      onClick={() =>
                        goTo("Find Doctors")
                      }
                    >

                      <Search size={20} />

                      <small>
                        Find Doctors
                      </small>

                    </button>


                    <button
                      type="button"
                      className="quick-action orange-action"
                      onClick={() =>
                        goTo("Prescriptions")
                      }
                    >

                      <Pill size={20} />

                      <small>
                        View Prescriptions
                      </small>

                    </button>


                    <button
                      type="button"
                      className="quick-action sky-action"
                      onClick={() =>
                        goTo("Health Records")
                      }
                    >

                      <FilePlus2 size={20} />

                      <small>
                        Health Records
                      </small>

                    </button>

                  </div>

                </div>

              </section>


              {/* RECOMMENDED DOCTORS */}

              <section className="dashboard-card">

                <div className="card-heading">

                  <h3>
                    Recommended Doctors
                  </h3>

                  <button
                    type="button"
                    className="view-all"
                    onClick={() =>
                      goTo("Find Doctors")
                    }
                  >
                    View All
                  </button>

                </div>


                <div className="recommended-doctors">

                  {doctors
                    .slice(0, 3)
                    .map((doctor) => (

                      <DoctorMiniCard
                        key={doctor.id}
                        doctor={doctor}
                        onClick={() =>
                          openBooking(doctor)
                        }
                      />

                    ))}

                </div>

              </section>


              {/* RECENT ACTIVITY */}

              <section className="patient-bottom-grid">


                <div className="dashboard-card">

                  <div className="card-heading">

                    <h3>
                      Recent Activity
                    </h3>

                  </div>


                  <ActivityItem
                    icon={
                      <CalendarDays size={14} />
                    }
                    text="Appointment booked with Dr. Ananya Sharma"
                    time="2 days ago"
                  />


                  <ActivityItem
                    icon={
                      <Pill size={14} />
                    }
                    text="Prescription updated"
                    time="5 days ago"
                  />


                  <ActivityItem
                    icon={
                      <FileText size={14} />
                    }
                    text="Health record uploaded"
                    time="1 week ago"
                  />


                  <ActivityItem
                    icon={
                      <Activity size={14} />
                    }
                    text="Appointment completed with Dr. Karan Singh"
                    time="2 weeks ago"
                  />

                </div>


                <div className="wellness-card">

                  <div className="wellness-icon">
                    ❤️
                  </div>

                  <h3>
                    Small Steps
                    <br />
                    Big Changes
                  </h3>

                  <p>
                    Stay consistent, stay healthy!
                  </p>

                </div>

              </section>

            </>

          )}


          {/* =================================================
              FIND DOCTORS
          ================================================= */}

          {activePage === "Find Doctors" && (

            <section className="page-card">

              <div className="page-title">

                <span className="page-tag">
                  CARELINK
                </span>

                <h1>
                  Find Your Doctor
                </h1>

                <p>
                  Choose the right specialist for
                  your healthcare needs.
                </p>

              </div>


              {/* SEARCH */}

              <div className="search-area">

                <div className="search-box">

                  <Search size={18} />

                  <input
                    type="text"
                    value={search}
                    onChange={(e) =>
                      setSearch(e.target.value)
                    }
                    placeholder="Search doctors or specialties..."
                  />

                </div>


                <select
                  value={selectedSpecialty}
                  onChange={(e) =>
                    setSelectedSpecialty(
                      e.target.value
                    )
                  }
                >

                  <option>
                    All Specialties
                  </option>

                  <option>
                    General Physician
                  </option>

                  <option>
                    Cardiologist
                  </option>

                  <option>
                    Dermatologist
                  </option>

                  <option>
                    Orthopedic
                  </option>

                  <option>
                    Neurologist
                  </option>

                  <option>
                    Pediatrician
                  </option>

                </select>

              </div>


              {/* DOCTORS */}

              <div className="doctor-grid">

                {filteredDoctors.length > 0 ? (

                  filteredDoctors.map(
                    (doctor) => (

                      <div
                        className="doctor-card"
                        key={doctor.id}
                      >

                        <div className="doctor-top">

                          <div className="doctor-avatar">
                            {doctor.initials}
                          </div>

                          <span className="available">
                            ● Available
                          </span>

                        </div>


                        <h3>
                          {doctor.name}
                        </h3>


                        <p className="specialty">
                          {doctor.specialty}
                        </p>


                        <div className="doctor-info">

                          <span>
                            Experience
                          </span>

                          <strong>
                            {doctor.experience}
                          </strong>

                        </div>


                        <div className="doctor-info">

                          <span>
                            Consultation
                          </span>

                          <strong>
                            {doctor.fee}
                          </strong>

                        </div>


                        <div className="doctor-rating">

                          <Star
                            size={11}
                            fill="currentColor"
                          />

                          {doctor.rating}

                          <span>
                            ({doctor.reviews} reviews)
                          </span>

                        </div>


                        <div className="doctor-available">

                          <span>
                            Next available
                          </span>

                          <strong>
                            {doctor.available}
                          </strong>

                        </div>


                        <button
                          type="button"
                          className="book-btn"
                          onClick={() =>
                            openBooking(doctor)
                          }
                        >
                          Book Appointment →
                        </button>

                      </div>

                    )
                  )

                ) : (

                  <div className="empty-state">

                    <Search size={40} />

                    <h2>
                      No doctors found
                    </h2>

                    <p>
                      Try another doctor or specialty.
                    </p>

                  </div>

                )}

              </div>

            </section>

          )}


          {/* =================================================
              BOOK APPOINTMENT
          ================================================= */}

          {activePage === "Book Appointment" && (

            <section className="page-card">

              <div className="page-title">

                <span className="page-tag">
                  CARELINK
                </span>

                <h1>
                  Book an Appointment
                </h1>

                <p>
                  Select a doctor and schedule
                  your healthcare appointment.
                </p>

              </div>


              <div className="booking-page-grid">

                {doctors.map((doctor) => (

                  <div
                    className="doctor-card"
                    key={doctor.id}
                  >

                    <div className="doctor-top">

                      <div className="doctor-avatar">
                        {doctor.initials}
                      </div>

                      <span className="available">
                        ● Available
                      </span>

                    </div>


                    <h3>
                      {doctor.name}
                    </h3>


                    <p className="specialty">
                      {doctor.specialty}
                    </p>


                    <div className="doctor-rating">

                      <Star
                        size={11}
                        fill="currentColor"
                      />

                      {doctor.rating}

                      <span>
                        ({doctor.reviews})
                      </span>

                    </div>


                    <div className="doctor-info">

                      <span>
                        Consultation
                      </span>

                      <strong>
                        {doctor.fee}
                      </strong>

                    </div>


                    <button
                      type="button"
                      className="book-btn"
                      onClick={() =>
                        openBooking(doctor)
                      }
                    >
                      Select Doctor →
                    </button>

                  </div>

                ))}

              </div>

            </section>

          )}


          {/* =================================================
              MY APPOINTMENTS
          ================================================= */}

          {activePage === "Appointments" && (

            <section className="page-card">

              <div className="page-title">

                <span className="page-tag">
                  APPOINTMENTS
                </span>

                <h1>
                  My Appointments
                </h1>

                <p>
                  View and manage your upcoming
                  appointments.
                </p>

              </div>


              {appointments.length === 0 ? (

                <div className="appointment-empty">

                  <div className="empty-icon">
                    <CalendarDays size={35} />
                  </div>

                  <h2>
                    No appointments yet
                  </h2>

                  <p>
                    You haven't booked any
                    appointments.
                  </p>

                  <button
                    type="button"
                    className="primary-btn"
                    onClick={() =>
                      goTo("Find Doctors")
                    }
                  >
                    Find a Doctor →
                  </button>

                </div>

              ) : (

                <div className="appointment-list">

                  {appointments.map(
                    (appointment) => (

                      <div
                        className="appointment-card"
                        key={appointment.id}
                      >

                        <div className="doctor-avatar">

                          {appointment.doctor
                            .replace("Dr. ", "")
                            .split(" ")
                            .map(
                              (word) =>
                                word.charAt(0)
                            )
                            .join("")
                            .slice(0, 2)}

                        </div>


                        <div className="appointment-info">

                          <strong>
                            {appointment.doctor}
                          </strong>

                          <span>
                            {appointment.specialty}
                          </span>

                          <small>
                            <MapPin size={11} />

                            {appointment.location}
                          </small>

                        </div>


                        <div className="appointment-time">

                          <strong>
                            {appointment.date}
                          </strong>

                          <span>
                            {appointment.time}
                          </span>

                        </div>


                        <span
                          className={`appointment-status ${
                            appointment.status
                              .toLowerCase()
                          }`}
                        >
                          {appointment.status}
                        </span>

                      </div>

                    )
                  )}

                </div>

              )}

            </section>

          )}


          {/* =================================================
              HEALTH RECORDS
          ================================================= */}

          {activePage === "Health Records" && (

            <section className="page-card">

              <div className="page-title">

                <span className="page-tag">
                  MEDICAL RECORDS
                </span>

                <h1>
                  Health Records
                </h1>

                <p>
                  Keep your medical history
                  organized and accessible.
                </p>

              </div>


              <div className="records-summary">

                <div className="record-stat">

                  <FileText size={24} />

                  <strong>
                    5
                  </strong>

                  <span>
                    Total Records
                  </span>

                </div>


                <div className="record-stat">

                  <CheckCircle2 size={24} />

                  <strong>
                    4
                  </strong>

                  <span>
                    Verified Records
                  </span>

                </div>


                <div className="record-stat">

                  <Upload size={24} />

                  <strong>
                    1
                  </strong>

                  <span>
                    Recent Upload
                  </span>

                </div>

              </div>


              <div className="records-list">

                <Record
                  title="Blood Test Report"
                  type="Laboratory Report"
                  date="10 Sep 2026"
                />

                <Record
                  title="Cardiology Report"
                  type="Consultation Report"
                  date="02 Sep 2026"
                />

                <Record
                  title="Prescription Report"
                  type="Medical Prescription"
                  date="28 Aug 2026"
                />

                <Record
                  title="General Health Checkup"
                  type="Health Report"
                  date="15 Aug 2026"
                />

              </div>


              <button
                type="button"
                className="primary-btn"
                onClick={() =>
                  showMessage(
                    "Health record upload selected"
                  )
                }
              >
                <Upload size={16} />

                Upload Health Record
              </button>

            </section>

          )}


          {/* =================================================
              PRESCRIPTIONS
          ================================================= */}

          {activePage === "Prescriptions" && (

            <section className="page-card">

              <div className="page-title">

                <span className="page-tag">
                  MEDICATION
                </span>

                <h1>
                  Prescriptions
                </h1>

                <p>
                  View and manage your current
                  prescriptions.
                </p>

              </div>


              <div className="prescription-list">

                <Prescription
                  medicine="Atorvastatin"
                  dosage="10 mg"
                  frequency="Once daily"
                  doctor="Dr. Ananya Sharma"
                />

                <Prescription
                  medicine="Vitamin D3"
                  dosage="60,000 IU"
                  frequency="Once weekly"
                  doctor="Dr. Rohan Mehta"
                />

              </div>

            </section>

          )}


          {/* =================================================
              MESSAGES
          ================================================= */}

          {activePage === "Messages" && (

            <section className="page-card">

              <div className="page-title">

                <span className="page-tag">
                  COMMUNICATION
                </span>

                <h1>
                  Messages
                </h1>

                <p>
                  Stay connected with your
                  healthcare providers.
                </p>

              </div>


              <div className="message-list">

                <Message
                  doctor="Dr. Ananya Sharma"
                  specialty="Cardiologist"
                  message="Your appointment has been confirmed."
                  time="Today"
                />

                <Message
                  doctor="Dr. Rohan Mehta"
                  specialty="General Physician"
                  message="Please remember to bring your previous reports."
                  time="Yesterday"
                />

              </div>


              <button
                type="button"
                className="primary-btn"
                onClick={() =>
                  showMessage(
                    "Messaging feature selected"
                  )
                }
              >
                <MessageCircle size={16} />

                Start a Conversation
              </button>

            </section>

          )}


          {/* =================================================
              PROFILE
          ================================================= */}

          {activePage === "Profile" && (

            <section className="page-card">

              <div className="profile-header">

                <div className="large-avatar">

                  {userName
                    .charAt(0)
                    .toUpperCase()}

                </div>


                <div>

                  <span className="page-tag">
                    PATIENT PROFILE
                  </span>

                  <h1>
                    {userName}
                  </h1>

                  <p>
                    Manage your personal information.
                  </p>

                </div>

              </div>


              <div className="profile-details">

                <div>

                  <label>
                    Full Name
                  </label>

                  <strong>
                    {userName}
                  </strong>

                </div>


                <div>

                  <label>
                    Email
                  </label>

                  <strong>
                    {userEmail}
                  </strong>

                </div>


                <div>

                  <label>
                    Account Type
                  </label>

                  <strong>
                    Patient
                  </strong>

                </div>


                <div>

                  <label>
                    Appointments
                  </label>

                  <strong>
                    {appointments.length}
                  </strong>

                </div>

              </div>


              <button
                type="button"
                className="primary-btn"
                onClick={() =>
                  showMessage(
                    "Profile editing selected"
                  )
                }
              >
                <UserRound size={16} />

                Edit Profile
              </button>

            </section>

          )}


          {/* =================================================
              SETTINGS
          ================================================= */}

          {activePage === "Settings" && (

            <section className="page-card">

              <div className="page-title">

                <span className="page-tag">
                  SETTINGS
                </span>

                <h1>
                  Account Settings
                </h1>

                <p>
                  Manage your CareLink preferences.
                </p>

              </div>


              <div className="settings-list">

                <Setting
                  title="Notifications"
                  description="Receive appointment and health reminders."
                />

                <Setting
                  title="Appointment Reminders"
                  description="Get reminders before scheduled visits."
                />

                <Setting
                  title="Privacy"
                  description="Manage your account privacy settings."
                />

                <Setting
                  title="Secure Healthcare Access"
                  description="Your healthcare information is protected."
                />

              </div>

            </section>

          )}

        </div>

      </main>


      {/* =====================================================
          BOOKING MODAL
      ===================================================== */}

      {showBooking && selectedDoctor && (

        <div className="modal-overlay">

          <div className="booking-modal">

            <div className="modal-header">

              <div>

                <span className="page-tag">
                  APPOINTMENT
                </span>

                <h2>
                  Book Appointment
                </h2>

              </div>


              <button
                type="button"
                className="modal-close"
                onClick={() => {
                  setShowBooking(false);
                  setSelectedDoctor(null);
                }}
              >
                <X size={20} />
              </button>

            </div>


            <div className="booking-doctor">

              <div className="doctor-avatar">
                {selectedDoctor.initials}
              </div>


              <div>

                <strong>
                  {selectedDoctor.name}
                </strong>

                <span>
                  {selectedDoctor.specialty}
                </span>

                <small>
                  Consultation: {selectedDoctor.fee}
                </small>

              </div>

            </div>


            <div className="booking-form">

              <label>
                Select Date
              </label>

              <input
                type="date"
                value={appointmentDate}
                onChange={(e) =>
                  setAppointmentDate(
                    e.target.value
                  )
                }
              />


              <label>
                Select Time
              </label>

              <select
                value={appointmentTime}
                onChange={(e) =>
                  setAppointmentTime(
                    e.target.value
                  )
                }
              >

                <option>
                  10:00 AM
                </option>

                <option>
                  11:30 AM
                </option>

                <option>
                  2:00 PM
                </option>

                <option>
                  4:00 PM
                </option>

                <option>
                  5:30 PM
                </option>

              </select>

            </div>


            <div className="modal-actions">

              <button
                type="button"
                className="modal-secondary-btn"
                onClick={() => {
                  setShowBooking(false);
                  setSelectedDoctor(null);
                }}
              >
                Cancel
              </button>


              <button
                type="button"
                className="modal-primary-btn"
                onClick={confirmBooking}
              >
                <CheckCircle2 size={16} />

                Confirm Appointment
              </button>

            </div>

          </div>

        </div>

      )}


      {/* =====================================================
          TOAST
      ===================================================== */}

      {showToast && (

        <div className="dashboard-toast">

          <CheckCircle2 size={18} />

          <span>
            {toastMessage}
          </span>

        </div>

      )}

    </div>
  );
};


/* =========================================================
   STAT COMPONENT
========================================================= */

const Stat = ({
  icon,
  tone,
  label,
  value,
  note,
}) => {

  return (

    <div className="dashboard-stat">

      <div className={`stat-icon ${tone}`}>
        {icon}
      </div>


      <div>

        <span>
          {label}
        </span>

        <strong>
          {value}
        </strong>

        <small>
          {note}
        </small>

      </div>

    </div>

  );
};


/* =========================================================
   DOCTOR MINI CARD
========================================================= */

const DoctorMiniCard = ({
  doctor,
  onClick,
}) => {

  return (

    <div className="recommended-doctor">

      <div className="recommended-avatar">
        {doctor.initials}
      </div>


      <strong>
        {doctor.name}
      </strong>


      <span>
        {doctor.specialty}
      </span>


      <div className="doctor-rating">

        <Star
          size={11}
          fill="currentColor"
        />

        {doctor.rating}

        <small>
          ({doctor.reviews} reviews)
        </small>

      </div>


      <button
        type="button"
        onClick={onClick}
      >
        Book Now
      </button>

    </div>

  );
};


/* =========================================================
   ACTIVITY
========================================================= */

const ActivityItem = ({
  icon,
  text,
  time,
}) => {

  return (

    <div className="activity-item">

      <div className="activity-icon">
        {icon}
      </div>


      <div>

        <strong>
          {text}
        </strong>

        <span>
          {time}
        </span>

      </div>

    </div>

  );
};


/* =========================================================
   HEALTH RECORD
========================================================= */

const Record = ({
  title,
  type,
  date,
}) => {

  return (

    <div className="record-item">

      <div className="record-icon">
        <FileText size={20} />
      </div>


      <div className="record-info">

        <strong>
          {title}
        </strong>

        <span>
          {type}
        </span>

      </div>


      <div className="record-date">

        <span>
          {date}
        </span>

        <button
          type="button"
          onClick={() =>
            alert(`Opening ${title}`)
          }
        >
          View
          <ChevronRight size={14} />
        </button>

      </div>

    </div>

  );
};


/* =========================================================
   PRESCRIPTION
========================================================= */

const Prescription = ({
  medicine,
  dosage,
  frequency,
  doctor,
}) => {

  return (

    <div className="prescription-item">

      <div className="prescription-icon">
        <Pill size={22} />
      </div>


      <div className="prescription-info">

        <strong>
          {medicine}
        </strong>

        <span>
          {dosage} • {frequency}
        </span>

        <small>
          Prescribed by {doctor}
        </small>

      </div>


      <span className="prescription-active">
        Active
      </span>

    </div>

  );
};


/* =========================================================
   MESSAGE
========================================================= */

const Message = ({
  doctor,
  specialty,
  message,
  time,
}) => {

  return (

    <div className="message-item">

      <div className="message-avatar">
        {doctor
          .replace("Dr. ", "")
          .charAt(0)}
      </div>


      <div className="message-content">

        <div className="message-top">

          <strong>
            {doctor}
          </strong>

          <span>
            {time}
          </span>

        </div>


        <small>
          {specialty}
        </small>


        <p>
          {message}
        </p>

      </div>

    </div>

  );
};


/* =========================================================
   SETTING
========================================================= */

const Setting = ({
  title,
  description,
}) => {

  const [enabled, setEnabled] =
    useState(true);

  return (

    <div className="setting-item">

      <div>

        <h3>
          {title}
        </h3>

        <p>
          {description}
        </p>

      </div>


      <button
        type="button"
        className={`toggle ${
          enabled
            ? "active-toggle"
            : ""
        }`}
        onClick={() =>
          setEnabled(!enabled)
        }
        aria-label={`Toggle ${title}`}
      >

        <span></span>

      </button>

    </div>

  );
};


export default PatientDashboard;