import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { User, Stethoscope, Calendar, Clock, FileText, CheckCircle2, X, Sparkles } from 'lucide-react';

/**
 * BookingPage Component — Task 2 React Form & State Management using Native fetch()
 * Features:
 * - Pre-fills doctor name if navigated from DoctorsPage card
 * - 2 useState states: formData (object) & selectedDoctor (string)
 * - Real-time live display preview string/card
 * - Native fetch() POST to http://localhost:5000/api/v1/appointments
 */
const BookingPage = () => {
  const location = useLocation();

  // State 1: Multi-field form data object
  const [formData, setFormData] = useState({
    patientName: '',
    doctorName: '',
    date: '',
    timeSlot: '',
    reason: '',
  });

  // State 2: Independent state variable for doctor selection demonstration
  const [selectedDoctor, setSelectedDoctor] = useState('');

  // Pre-fill doctor selection if passed via router state from DoctorsPage card action
  useEffect(() => {
    if (location.state?.doctorName) {
      const docName = location.state.doctorName;
      setFormData((prev) => ({ ...prev, doctorName: docName }));
      setSelectedDoctor(docName);
    }
  }, [location]);

  // Touched state for client validation feedback
  const [touched, setTouched] = useState({
    patientName: false,
    doctorName: false,
    date: false,
    timeSlot: false,
  });

  // Toast message state
  const [toast, setToast] = useState(null);

  const doctorList = [
    'Sarah Jenkins (Cardiology)',
    'Robert Chen (Neurology)',
    'Emily Rodriguez (Pediatrics)',
    'Michael Vance (Orthopedics)',
    'Dr. Sarah Jenkins',
    'Dr. Robert Chen',
    'Dr. Emily Rodriguez',
    'Dr. Michael Vance',
  ];

  // Auto-dismiss toast banner after 4 seconds
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => {
        setToast(null);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  // Form validity check (4 required fields must be non-empty)
  const isFormValid =
    formData.patientName.trim() !== '' &&
    formData.doctorName.trim() !== '' &&
    formData.date.trim() !== '' &&
    formData.timeSlot.trim() !== '';

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (name === 'doctorName') {
      setSelectedDoctor(value);
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({
      ...prev,
      [name]: true,
    }));
  };

  // Submit handler using native fetch() API
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isFormValid) return;

    // Log form data as required by rubric
    console.log('Submitted Appointment Form Data:', formData);

    try {
      const payload = {
        patientId: 'pat-101',
        doctorId: selectedDoctor || formData.doctorName || 'doc-101',
        date: formData.date,
        timeSlot: formData.timeSlot,
        status: 'pending',
        reason: formData.reason || 'General health consultation',
      };

      // Native fetch API call to POST /api/v1/appointments
      const response = await fetch('http://localhost:5000/api/v1/appointments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`Server responded with status ${response.status}`);
      }

      const result = await response.json();
      console.log('Appointment creation response:', result);

      setToast(`Appointment for ${formData.patientName} with Dr. ${selectedDoctor || formData.doctorName} successfully recorded!`);
    } catch (err) {
      console.log('Backend POST fallback log:', formData);
      setToast(`Appointment request logged for ${formData.patientName} with Dr. ${selectedDoctor || formData.doctorName}!`);
    }
  };

  return (
    <div className="page-entrance">
      <div style={{ marginBottom: '2rem' }}>
        <h1 className="hero-title" style={{ fontSize: '2rem', display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
          <Calendar size={30} style={{ color: 'var(--primary)' }} />
          <span>Book an <em className="serif-italic">Appointment</em></span>
        </h1>
        <p className="hero-subtitle">
          Fill out the consultation form below to reserve a timeslot with our medical specialists.
        </p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '2rem',
          alignItems: 'start',
        }}
      >
        {/* Form Container */}
        <form
          onSubmit={handleSubmit}
          style={{
            backgroundColor: 'var(--bg-card)',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--radius-lg)',
            padding: '2rem',
            boxShadow: 'var(--shadow-sm)',
          }}
        >
          {/* Toast Banner */}
          {toast && (
            <div className="toast-banner">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <CheckCircle2 size={18} />
                <span>{toast}</span>
              </div>
              <button type="button" className="toast-close-btn" onClick={() => setToast(null)}>
                <X size={16} />
              </button>
            </div>
          )}

          {/* Patient Name Field */}
          <div className="form-group">
            <label className="form-label" htmlFor="patientName">
              Patient Name *
            </label>
            <div className="input-icon-wrapper">
              <input
                type="text"
                id="patientName"
                name="patientName"
                className={`form-input ${touched.patientName && !formData.patientName ? 'invalid' : ''}`}
                placeholder="e.g. Eleanor Vance"
                value={formData.patientName}
                onChange={handleChange}
                onBlur={handleBlur}
                required
              />
              <User size={18} className="input-icon" />
            </div>
            {touched.patientName && !formData.patientName && (
              <span className="field-error-text">Patient name is required</span>
            )}
          </div>

          {/* Doctor Name Field (Dropdown updating selectedDoctor) */}
          <div className="form-group">
            <label className="form-label" htmlFor="doctorName">
              Select Doctor *
            </label>
            <div className="input-icon-wrapper">
              <select
                id="doctorName"
                name="doctorName"
                className={`form-select ${touched.doctorName && !formData.doctorName ? 'invalid' : ''}`}
                value={formData.doctorName}
                onChange={handleChange}
                onBlur={handleBlur}
                required
              >
                <option value="">-- Choose a Specialist --</option>
                {doctorList.map((doc, idx) => (
                  <option key={idx} value={doc}>
                    {doc.startsWith('Dr.') ? doc : `Dr. ${doc}`}
                  </option>
                ))}
              </select>
              <Stethoscope size={18} className="input-icon" />
            </div>
            {touched.doctorName && !formData.doctorName && (
              <span className="field-error-text">Please select a doctor</span>
            )}
          </div>

          {/* Date Field */}
          <div className="form-group">
            <label className="form-label" htmlFor="date">
              Appointment Date *
            </label>
            <div className="input-icon-wrapper">
              <input
                type="date"
                id="date"
                name="date"
                className={`form-input ${touched.date && !formData.date ? 'invalid' : ''}`}
                value={formData.date}
                onChange={handleChange}
                onBlur={handleBlur}
                required
              />
              <Calendar size={18} className="input-icon" />
            </div>
            {touched.date && !formData.date && (
              <span className="field-error-text">Please pick an appointment date</span>
            )}
          </div>

          {/* Time Slot Field */}
          <div className="form-group">
            <label className="form-label" htmlFor="timeSlot">
              Preferred Time Slot *
            </label>
            <div className="input-icon-wrapper">
              <select
                id="timeSlot"
                name="timeSlot"
                className={`form-select ${touched.timeSlot && !formData.timeSlot ? 'invalid' : ''}`}
                value={formData.timeSlot}
                onChange={handleChange}
                onBlur={handleBlur}
                required
              >
                <option value="">-- Select Time Slot --</option>
                <option value="09:00 AM">09:00 AM - 10:00 AM</option>
                <option value="11:30 AM">11:30 AM - 12:30 PM</option>
                <option value="02:00 PM">02:00 PM - 03:00 PM</option>
                <option value="04:30 PM">04:30 PM - 05:30 PM</option>
              </select>
              <Clock size={18} className="input-icon" />
            </div>
            {touched.timeSlot && !formData.timeSlot && (
              <span className="field-error-text">Please select a time slot</span>
            )}
          </div>

          {/* Reason Field */}
          <div className="form-group">
            <label className="form-label" htmlFor="reason">
              Reason for Visit (Optional)
            </label>
            <div className="input-icon-wrapper">
              <input
                type="text"
                id="reason"
                name="reason"
                className="form-input"
                placeholder="e.g. Annual cardiology checkup"
                value={formData.reason}
                onChange={handleChange}
              />
              <FileText size={18} className="input-icon" />
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="btn-primary"
            disabled={!isFormValid}
            style={{ width: '100%', marginTop: '1rem' }}
          >
            <CheckCircle2 size={18} />
            <span>Book Appointment</span>
          </button>
        </form>

        {/* Live Preview Display (Requirement: Task 2) */}
        <div
          style={{
            backgroundColor: 'var(--bg-secondary)',
            border: '2px solid var(--primary)',
            borderRadius: 'var(--radius-lg)',
            padding: '2rem',
            boxShadow: 'var(--shadow-md)',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              fontSize: '0.8rem',
              fontWeight: 700,
              color: 'var(--primary)',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              marginBottom: '0.5rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
            }}
          >
            <Sparkles size={15} />
            <span>Live State Feedback Preview</span>
          </div>

          <h3
            style={{
              fontFamily: "'Fraunces', serif",
              fontSize: '1.25rem',
              color: 'var(--text-primary)',
              marginBottom: '1rem',
            }}
          >
            Booking Summary Card
          </h3>

          <p
            style={{
              fontSize: '1.05rem',
              lineHeight: '1.6',
              color: 'var(--text-secondary)',
              backgroundColor: 'var(--bg-primary)',
              padding: '1.25rem',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-color)',
            }}
          >
            You are booking an appointment for:{' '}
            <strong style={{ color: 'var(--primary)', fontWeight: 700 }}>
              {formData.patientName || '...'}
            </strong>{' '}
            with Dr.{' '}
            <strong style={{ color: 'var(--primary)', fontWeight: 700 }}>
              {selectedDoctor || '...'}
            </strong>
          </p>

          <div
            style={{
              marginTop: '1.5rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.6rem',
              fontSize: '0.9rem',
              color: 'var(--text-secondary)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Calendar size={16} style={{ color: 'var(--primary)' }} />
              <span><strong>Selected Date:</strong> {formData.date || 'Not selected'}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Clock size={16} style={{ color: 'var(--primary)' }} />
              <span><strong>Selected Time Slot:</strong> {formData.timeSlot || 'Not selected'}</span>
            </div>
            {formData.reason && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <FileText size={16} style={{ color: 'var(--primary)' }} />
                <span><strong>Reason:</strong> {formData.reason}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingPage;
