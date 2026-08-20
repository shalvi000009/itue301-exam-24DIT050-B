import React from 'react';
import PropTypes from 'prop-types';
import { CheckCircle2, Clock, XCircle, Calendar, Stethoscope, User } from 'lucide-react';
import './AppointmentCard.css';

/**
 * AppointmentCard Component — Reusable component for displaying patient appointment details
 *
 * PROPS VIVA EXPLANATION:
 * @param {string} patientName - Name of the patient booking the appointment (e.g. "John Smith")
 * @param {string} doctorName - Name of the assigned attending doctor (e.g. "Dr. Sarah Jenkins")
 * @param {string} date - Date of scheduled appointment (e.g. "2026-08-25")
 * @param {string} timeSlot - Time slot allocated for the session (e.g. "10:00 AM")
 * @param {string} status - Current status of appointment ("confirmed" | "pending" | "cancelled")
 */
const AppointmentCard = ({ patientName, doctorName, date, timeSlot, status }) => {
  // Normalize status string for consistent CSS class matching
  const normalizedStatus = (status || 'pending').toLowerCase();

  // Dynamic CSS class based on status prop value
  const statusClassName = `status-${normalizedStatus}`;

  // Helper for status icon indicator using Lucide React icons
  const getStatusIcon = (st) => {
    switch (st) {
      case 'confirmed':
        return <CheckCircle2 size={15} />;
      case 'pending':
        return <Clock size={15} />;
      case 'cancelled':
        return <XCircle size={15} />;
      default:
        return <Clock size={15} />;
    }
  };

  return (
    <div className={`appointment-card ${statusClassName}`}>
      <div className="card-header">
        <div className="patient-info">
          <span className="patient-label">
            <User size={12} style={{ display: 'inline', marginRight: '4px' }} />
            Patient
          </span>
          <h3>{patientName}</h3>
        </div>
        <div className="status-pill">
          <span>{getStatusIcon(normalizedStatus)}</span>
          <span style={{ textTransform: 'capitalize' }}>{normalizedStatus}</span>
        </div>
      </div>

      <div className="doctor-info">
        <Stethoscope size={16} className="doctor-icon" />
        <span>Doctor: <strong>{doctorName}</strong></span>
      </div>

      <div className="schedule-badge-row">
        <div className="schedule-item">
          <Calendar size={14} />
          <span>{date}</span>
        </div>
        <div className="schedule-item">
          <Clock size={14} />
          <span>{timeSlot}</span>
        </div>
      </div>
    </div>
  );
};

// PropTypes validation for robust component usage
AppointmentCard.propTypes = {
  patientName: PropTypes.string,
  doctorName: PropTypes.string,
  date: PropTypes.string,
  timeSlot: PropTypes.string,
  status: PropTypes.oneOf(['confirmed', 'pending', 'cancelled']),
};

export default AppointmentCard;
