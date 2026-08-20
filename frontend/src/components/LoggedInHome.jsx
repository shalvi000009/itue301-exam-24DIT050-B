import React from 'react';
import { Link } from 'react-router-dom';
import { Stethoscope, Calendar, LogOut, ArrowRight, Activity, Clock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import AppointmentCard from './AppointmentCard';

/**
 * LoggedInHome Component — Dashboard view rendered on "/" when user is logged in
 */
const LoggedInHome = () => {
  const { userName, logout } = useAuth();

  // Current formatted date
  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  // Sample appointments array
  const sampleAppointments = [
    {
      id: 1,
      patientName: userName || 'Eleanor Vance',
      doctorName: 'Dr. Sarah Jenkins',
      date: '2026-08-25',
      timeSlot: '10:00 AM',
      status: 'confirmed',
    },
    {
      id: 2,
      patientName: userName || 'Eleanor Vance',
      doctorName: 'Dr. Robert Chen',
      date: '2026-09-02',
      timeSlot: '02:30 PM',
      status: 'pending',
    },
    {
      id: 3,
      patientName: userName || 'Eleanor Vance',
      doctorName: 'Dr. Emily Rodriguez',
      date: '2026-09-15',
      timeSlot: '11:15 AM',
      status: 'cancelled',
    },
  ];

  return (
    <div className="page-entrance">
      {/* Personalized Greeting Header */}
      <div
        style={{
          backgroundColor: 'var(--bg-card)',
          border: '1px solid var(--border-color)',
          borderRadius: 'var(--radius-lg)',
          padding: '2.5rem 2rem',
          marginBottom: '2.5rem',
          boxShadow: 'var(--shadow-md)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1.5rem',
        }}
      >
        <div>
          <div
            style={{
              fontSize: '0.84rem',
              fontWeight: 600,
              color: 'var(--primary)',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              marginBottom: '0.4rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
            }}
          >
            <Clock size={14} />
            <span>{currentDate}</span>
          </div>

          <h1 style={{ fontFamily: "'Fraunces', serif", fontSize: '2.2rem', color: 'var(--text-primary)', margin: 0 }}>
            Welcome back, <em className="serif-italic">{userName || 'Patient'}</em>
          </h1>
          <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', marginTop: '0.35rem' }}>
            Manage your scheduled medical visits and explore our certified doctor directory.
          </p>
        </div>

        {/* Log Out Button */}
        <button
          onClick={logout}
          type="button"
          style={{
            padding: '0.65rem 1.25rem',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border-color)',
            backgroundColor: 'var(--bg-primary)',
            color: 'var(--text-secondary)',
            fontSize: '0.88rem',
            fontWeight: 600,
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.45rem',
            transition: 'all 0.2s ease',
          }}
        >
          <LogOut size={16} />
          <span>Log Out</span>
        </button>
      </div>

      {/* Quick-Access Navigation Cards */}
      <div style={{ marginBottom: '3rem' }}>
        <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: '1.4rem', color: 'var(--text-primary)', marginBottom: '1.25rem' }}>
          Quick Actions
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
          {/* Card 1: Find a Doctor */}
          <Link
            to="/doctors"
            style={{
              backgroundColor: 'var(--bg-card)',
              border: '1px solid var(--border-color)',
              borderRadius: 'var(--radius-lg)',
              padding: '1.75rem',
              textDecoration: 'none',
              boxShadow: 'var(--shadow-sm)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              transition: 'transform 0.25s ease, border-color 0.25s ease',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.1rem' }}>
              <div
                style={{
                  width: '52px',
                  height: '52px',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--primary-light)',
                  color: 'var(--primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Stethoscope size={26} />
              </div>
              <div>
                <h3 style={{ fontFamily: "'Fraunces', serif", fontSize: '1.2rem', color: 'var(--text-primary)', marginBottom: '0.2rem' }}>
                  Find a Doctor
                </h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                  Browse our certified specialists directory
                </p>
              </div>
            </div>
            <ArrowRight size={20} style={{ color: 'var(--primary)' }} />
          </Link>

          {/* Card 2: Book an Appointment */}
          <Link
            to="/booking"
            style={{
              backgroundColor: 'var(--bg-card)',
              border: '1px solid var(--border-color)',
              borderRadius: 'var(--radius-lg)',
              padding: '1.75rem',
              textDecoration: 'none',
              boxShadow: 'var(--shadow-sm)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              transition: 'transform 0.25s ease, border-color 0.25s ease',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.1rem' }}>
              <div
                style={{
                  width: '52px',
                  height: '52px',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--accent-light)',
                  color: 'var(--accent)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Calendar size={26} />
              </div>
              <div>
                <h3 style={{ fontFamily: "'Fraunces', serif", fontSize: '1.2rem', color: 'var(--text-primary)', marginBottom: '0.2rem' }}>
                  Book Appointment
                </h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                  Schedule a new medical consultation
                </p>
              </div>
            </div>
            <ArrowRight size={20} style={{ color: 'var(--accent)' }} />
          </Link>
        </div>
      </div>

      {/* Your Scheduled Appointments Section */}
      <section style={{ marginBottom: '3rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
          <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: '1.4rem', color: 'var(--text-primary)', margin: 0 }}>
            Your Scheduled Appointments
          </h2>
          <Link to="/booking" style={{ fontSize: '0.88rem', color: 'var(--primary)', fontWeight: 700, textDecoration: 'none' }}>
            + Book New
          </Link>
        </div>

        <div className="cards-grid">
          {sampleAppointments.map((apt) => (
            <AppointmentCard
              key={apt.id}
              patientName={apt.patientName}
              doctorName={apt.doctorName}
              date={apt.date}
              timeSlot={apt.timeSlot}
              status={apt.status}
            />
          ))}
        </div>
      </section>
    </div>
  );
};

export default LoggedInHome;
