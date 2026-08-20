import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Stethoscope, CheckCircle2, XCircle, Inbox, AlertTriangle, Mail, Calendar, ArrowRight, Filter } from 'lucide-react';

/**
 * Deterministic color palette tying doctor avatars to brand colors
 */
const brandAvatarPalette = [
  'var(--primary)',
  'var(--accent)',
  '#2C4E43',
];

const getAvatarBg = (name, index) => {
  if (!name) return brandAvatarPalette[0];
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  const idx = Math.abs(hash + index) % brandAvatarPalette.length;
  return brandAvatarPalette[idx];
};

const getInitials = (name) => {
  if (!name) return 'DR';
  const parts = name.replace(/^Dr\.\s*/i, '').trim().split(' ');
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
  }
  return parts[0].substring(0, 2).toUpperCase();
};

/**
 * DoctorsPage Component — Task 4 API Consumption with Dynamic Specialization Filter & Responsive Grid
 */
const DoctorsPage = () => {
  // Requirement: Maintain exactly three useState states for API lifecycle
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Client-side specialization filter state
  const [selectedSpecialisation, setSelectedSpecialisation] = useState('All');

  useEffect(() => {
    // Native fetch API call to GET /api/v1/doctors
    const fetchDoctors = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch('http://localhost:5000/api/v1/doctors');

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const result = await response.json();
        const doctorList = result.data || (Array.isArray(result) ? result : []);
        setData(doctorList);
      } catch (err) {
        console.error('Error fetching doctors via fetch():', err);
        setError('Failed to load doctors. Please ensure the backend server is running.');
      } finally {
        setLoading(false);
      }
    };

    fetchDoctors();
  }, []);

  // Dynamically derive unique specialisation options from fetched data
  const uniqueSpecialisations = ['All', ...new Set(data.map((doc) => doc.specialisation).filter(Boolean))];

  // Filter fetched data array client-side based on selectedSpecialisation
  const filteredDoctors = selectedSpecialisation === 'All'
    ? data
    : data.filter((doc) => doc.specialisation === selectedSpecialisation);

  return (
    <div className="page-entrance">
      {/* Header Section */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem' }}>
        <div>
          <h1 className="hero-title" style={{ fontSize: '2.1rem', display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <Stethoscope size={30} style={{ color: 'var(--primary)' }} />
            <span>Our Medical <em className="serif-italic">Specialists</em></span>
          </h1>
          <p className="hero-subtitle">
            Browse our team of certified medical experts at MedCare Plus and check real-time schedule availability.
          </p>
        </div>

        {/* Doctor Count Badge */}
        {!loading && !error && (
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '0.4rem 0.9rem',
              borderRadius: 'var(--radius-full)',
              backgroundColor: 'var(--primary-light)',
              color: 'var(--primary)',
              fontWeight: 700,
              fontSize: '0.88rem',
            }}
          >
            <Stethoscope size={16} />
            <span>{filteredDoctors.length} {filteredDoctors.length === 1 ? 'Specialist' : 'Specialists'} Available</span>
          </div>
        )}
      </div>

      {/* 2. Dynamic Specialization Filter Chip Row */}
      {!loading && !error && uniqueSpecialisations.length > 1 && (
        <div style={{ marginBottom: '2.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)' }}>
            <Filter size={15} />
            <span>Filter by Specialisation:</span>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
            {uniqueSpecialisations.map((spec) => {
              const isSelected = selectedSpecialisation === spec;
              return (
                <button
                  key={spec}
                  type="button"
                  onClick={() => setSelectedSpecialisation(spec)}
                  style={{
                    padding: '0.45rem 1rem',
                    borderRadius: 'var(--radius-full)',
                    fontSize: '0.88rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    border: isSelected ? 'none' : '1px solid var(--border-color)',
                    backgroundColor: isSelected ? 'var(--primary)' : 'var(--bg-card)',
                    color: isSelected ? '#FFFFFF' : 'var(--text-secondary)',
                    boxShadow: isSelected ? '0 3px 8px rgba(63, 109, 94, 0.25)' : 'var(--shadow-sm)',
                  }}
                >
                  {spec}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* State 1: Skeleton Loading Cards in 3-Column Grid */}
      {loading && (
        <div className="cards-grid">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} className="skeleton-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                <div className="skeleton-circle" />
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  <div className="skeleton-box" style={{ height: '18px', width: '70%' }} />
                  <div className="skeleton-box" style={{ height: '14px', width: '45%' }} />
                </div>
              </div>
              <div className="skeleton-box" style={{ height: '14px', width: '85%' }} />
              <div className="skeleton-box" style={{ height: '36px', width: '100%', borderRadius: 'var(--radius-md)', marginTop: '0.5rem' }} />
            </div>
          ))}
        </div>
      )}

      {/* State 2: Error State */}
      {error && !loading && (
        <div className="alert-box">
          <AlertTriangle size={22} />
          <span>{error}</span>
        </div>
      )}

      {/* State 3: Filtered Result Empty State */}
      {!loading && !error && filteredDoctors.length === 0 && (
        <div
          style={{
            textAlign: 'center',
            padding: '4rem 1.5rem',
            backgroundColor: 'var(--bg-card)',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--radius-lg)',
            margin: '2rem 0',
          }}
        >
          <Inbox size={48} style={{ color: 'var(--text-muted)', marginBottom: '1rem' }} />
          <h3 style={{ fontFamily: "'Fraunces', serif", fontSize: '1.25rem', color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
            No Doctors Found
          </h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
            {selectedSpecialisation !== 'All'
              ? `No specialists found under "${selectedSpecialisation}". Try selecting "All".`
              : 'There are currently no doctors listed in the database directory.'}
          </p>
        </div>
      )}

      {/* State 4: Responsive Doctor Cards Grid */}
      {!loading && !error && filteredDoctors.length > 0 && (
        <div className="cards-grid">
          {filteredDoctors.map((doc, idx) => {
            const avatarBg = getAvatarBg(doc.name, idx);
            const initials = getInitials(doc.name);

            return (
              <div key={doc.id || doc._id} className="doctor-card" style={{ padding: '1.35rem' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginBottom: '0.85rem' }}>
                    {/* Brand Deterministic Avatar Circle */}
                    <div
                      style={{
                        width: '46px',
                        height: '46px',
                        borderRadius: '50%',
                        backgroundColor: avatarBg,
                        color: '#FFFFFF',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 700,
                        fontSize: '1.05rem',
                        boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
                        flexShrink: 0,
                      }}
                    >
                      {initials}
                    </div>

                    <div style={{ flex: 1 }}>
                      <h3 className="doctor-name" style={{ fontSize: '1.15rem', marginBottom: '0.2rem' }}>
                        {doc.name}
                      </h3>

                      {/* Visually Distinct Outlined Specialisation Badge */}
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.3rem',
                          padding: '0.15rem 0.55rem',
                          borderRadius: 'var(--radius-sm)',
                          border: '1px solid var(--border-color)',
                          backgroundColor: 'var(--bg-primary)',
                          color: 'var(--primary)',
                          fontSize: '0.78rem',
                          fontWeight: 600,
                        }}
                      >
                        <Stethoscope size={11} />
                        <span>{doc.specialisation}</span>
                      </span>
                    </div>
                  </div>

                  {doc.email && (
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.4rem',
                        fontSize: '0.84rem',
                        color: 'var(--text-muted)',
                        marginBottom: '1rem',
                      }}
                    >
                      <Mail size={14} />
                      <span>{doc.email}</span>
                    </div>
                  )}

                  {/* High Contrast Solid Filled Availability Status Badge */}
                  <div style={{ marginBottom: '1.25rem' }}>
                    {doc.available ? (
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.35rem',
                          padding: '0.3rem 0.75rem',
                          borderRadius: 'var(--radius-full)',
                          backgroundColor: 'var(--status-confirmed)',
                          color: '#FFFFFF',
                          fontSize: '0.8rem',
                          fontWeight: 700,
                        }}
                      >
                        <CheckCircle2 size={14} /> Available for Booking
                      </span>
                    ) : (
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.35rem',
                          padding: '0.3rem 0.75rem',
                          borderRadius: 'var(--radius-full)',
                          backgroundColor: 'var(--status-cancelled-border)',
                          color: '#FFFFFF',
                          fontSize: '0.8rem',
                          fontWeight: 700,
                        }}
                      >
                        <XCircle size={14} /> Not Available
                      </span>
                    )}
                  </div>
                </div>

                {/* Card Action: Book Appointment Button linking to /booking with pre-filled state */}
                <Link
                  to="/booking"
                  state={{ doctorName: doc.name }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.4rem',
                    padding: '0.65rem 1rem',
                    borderRadius: 'var(--radius-md)',
                    backgroundColor: 'var(--primary-light)',
                    color: 'var(--primary)',
                    fontWeight: 700,
                    fontSize: '0.88rem',
                    textDecoration: 'none',
                    transition: 'all 0.2s ease',
                  }}
                >
                  <Calendar size={15} />
                  <span>Book Appointment</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default DoctorsPage;
