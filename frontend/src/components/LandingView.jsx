import React from 'react';
import { Link } from 'react-router-dom';
import {
  LogIn,
  UserPlus,
  Users,
  HeartHandshake,
  Clock,
  HeartPulse,
  Stethoscope,
  Baby,
  Bone,
  Brain,
  Activity,
  Award,
  CalendarCheck,
  Star,
  Quote,
  Heart,
  ShieldCheck,
  Calendar,
} from 'lucide-react';
import AppointmentCard from './AppointmentCard';

/**
 * LandingView Component — Full landing view for logged-out visitors
 */
const LandingView = () => {
  // Sample appointments array demonstrating parent-to-child props flow
  const sampleAppointments = [
    {
      id: 1,
      patientName: 'Eleanor Vance',
      doctorName: 'Dr. Sarah Jenkins',
      date: '2026-08-22',
      timeSlot: '09:30 AM',
      status: 'confirmed',
    },
    {
      id: 2,
      patientName: 'Marcus Holloway',
      doctorName: 'Dr. Robert Chen',
      date: '2026-08-23',
      timeSlot: '11:00 AM',
      status: 'pending',
    },
    {
      id: 3,
      patientName: 'Sophia Martinez',
      doctorName: 'Dr. Emily Rodriguez',
      date: '2026-08-24',
      timeSlot: '02:15 PM',
      status: 'cancelled',
    },
    {
      id: 4,
      patientName: 'David Kim',
      doctorName: 'Dr. Michael Vance',
      date: '2026-08-25',
      timeSlot: '04:00 PM',
      status: 'confirmed',
    },
  ];

  // 6 Medical Specialisations for scrollable row
  const specialisations = [
    {
      icon: <HeartPulse size={26} />,
      theme: 'sage',
      title: 'Cardiology',
      description: 'Comprehensive cardiovascular care and advanced heart health screenings.',
    },
    {
      icon: <Stethoscope size={26} />,
      theme: 'apricot',
      title: 'Dermatology',
      description: 'Advanced skin care treatment, allergy testing, and dermatological care.',
    },
    {
      icon: <Baby size={26} />,
      theme: 'rose',
      title: 'Pediatrics',
      description: 'Specialized healthcare, immunization, and growth tracking for infants & children.',
    },
    {
      icon: <Bone size={26} />,
      theme: 'apricot',
      title: 'Orthopedics',
      description: 'Joint replacement surgeries, fracture recovery, and physical therapy.',
    },
    {
      icon: <Brain size={26} />,
      theme: 'rose',
      title: 'Neurology',
      description: 'Expert neurological consultation for brain, spinal, and nerve care.',
    },
    {
      icon: <Activity size={26} />,
      theme: 'sage',
      title: 'General Medicine',
      description: 'Routine wellness physicals, preventative health tracking, and primary care.',
    },
  ];

  // 3 Testimonials
  const testimonials = [
    {
      quote: 'Booking an appointment with MedCare Plus was completely hassle-free. Dr. Jenkins provided exceptional cardiology care!',
      name: 'Sarah Jenkins',
      role: 'Verified Patient',
    },
    {
      quote: 'The online schedule selection was fast and seamless. The facility is warm, welcoming, and the staff were incredibly kind.',
      name: 'Michael Chang',
      role: 'Verified Patient',
    },
    {
      quote: 'Outstanding pediatric specialists. They made my young daughter feel completely comfortable during her physical.',
      name: 'Amanda Ross',
      role: 'Parent & Patient',
    },
  ];

  return (
    <div>
      {/* HERO SECTION FOR LOGGED-OUT VISITORS */}
      <section className="hero-wrapper">
        <div className="hero-grid">
          <div>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                padding: '0.4rem 0.95rem',
                borderRadius: 'var(--radius-full)',
                backgroundColor: 'var(--accent-light)',
                color: 'var(--accent)',
                fontSize: '0.84rem',
                fontWeight: 600,
                marginBottom: '1.25rem',
                border: '1px solid rgba(242, 166, 90, 0.3)',
              }}
            >
              <Heart size={14} fill="currentColor" />
              <span>Patient-first care, always</span>
            </div>

            <h1 className="hero-title">
              Your Health, <em className="serif-italic">Our</em> Priority
            </h1>

            <p className="hero-subtitle">
              Experience compassionate, patient-centered healthcare with MedCare Plus. Easily schedule specialist consultations, manage patient appointments, and access expert medical care.
            </p>

            {/* Logged-Out Hero CTA Buttons: Sign In & Sign Up */}
            <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <Link to="/signup" className="btn-primary">
                <UserPlus size={18} />
                <span>Create an Account</span>
              </Link>

              <Link
                to="/signin"
                style={{
                  padding: '0.85rem 1.75rem',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-color)',
                  color: 'var(--text-primary)',
                  textDecoration: 'none',
                  fontWeight: 600,
                  backgroundColor: 'var(--bg-secondary)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  transition: 'all 0.25s ease',
                  boxShadow: 'var(--shadow-sm)',
                }}
              >
                <LogIn size={18} />
                <span>Sign In to Account</span>
              </Link>
            </div>

            {/* INLINE STAT STRIP */}
            <div className="inline-stat-strip">
              <div className="stat-inline-item">
                <span className="stat-number">12+</span>
                <span className="stat-label">Certified Doctors</span>
              </div>

              <div className="stat-divider" />

              <div className="stat-inline-item">
                <span className="stat-number">500+</span>
                <span className="stat-label">Patients Served</span>
              </div>

              <div className="stat-divider" />

              <div className="stat-inline-item">
                <span className="stat-number">24/7</span>
                <span className="stat-label">Emergency Care</span>
              </div>
            </div>
          </div>

          {/* Layered Graphic Composition */}
          <div className="hero-illustration-composition">
            <div className="layered-shape-1" />
            <div className="layered-shape-2" />
            <div className="layered-content-box">
              <div
                style={{
                  width: '54px',
                  height: '54px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--primary-light)',
                  color: 'var(--primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <ShieldCheck size={30} />
              </div>
              <h3 style={{ fontFamily: "'Fraunces', serif", fontSize: '1.2rem', color: 'var(--text-primary)' }}>
                Certified Care
              </h3>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                Dedicated specialists available 7 days a week
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SPECIALISATIONS SECTION */}
      <section className="section-band bg-surface-alt">
        <div className="section-container">
          <div className="section-title-center">
            <h2>
              Our <em className="serif-italic">Specialisations</em>
            </h2>
            <p>Explore our medical departments — swipe or scroll to discover specialist fields.</p>
          </div>

          <div className="specialisations-scroll-row">
            {specialisations.map((spec, idx) => (
              <div key={idx} className="specialisation-scroll-item">
                <div className={`spec-icon-wrapper ${spec.theme}`}>{spec.icon}</div>
                <h3 style={{ fontFamily: "'Fraunces', serif", fontSize: '1.2rem', color: 'var(--text-primary)', marginBottom: '0.4rem' }}>
                  {spec.title}
                </h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                  {spec.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US SECTION */}
      <section className="section-band bg-primary">
        <div className="section-container">
          <div className="section-title-center">
            <h2>
              Why Choose <em className="serif-italic">MedCare Plus</em>
            </h2>
            <p>We combine advanced medical technology with personalized patient care for an unmatched experience.</p>
          </div>

          <div className="features-minimal-grid">
            <div className="feature-minimal-item">
              <div className="feature-icon-box" style={{ backgroundColor: 'var(--primary-light)', color: 'var(--primary)' }}>
                <Award size={28} />
              </div>
              <h3 style={{ fontFamily: "'Fraunces', serif", fontSize: '1.2rem', color: 'var(--text-primary)' }}>
                Expert Doctors
              </h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                Board-certified medical specialists dedicated to high-quality personalized patient treatment.
              </p>
            </div>

            <div className="feature-minimal-item">
              <div className="feature-icon-box" style={{ backgroundColor: 'var(--accent-light)', color: 'var(--accent)' }}>
                <Clock size={28} />
              </div>
              <h3 style={{ fontFamily: "'Fraunces', serif", fontSize: '1.2rem', color: 'var(--text-primary)' }}>
                24/7 Availability
              </h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                Round-the-clock medical care, urgent consultation support, and continuous monitoring.
              </p>
            </div>

            <div className="feature-minimal-item">
              <div className="feature-icon-box" style={{ backgroundColor: 'var(--rose-light)', color: 'var(--rose-text)' }}>
                <CalendarCheck size={28} />
              </div>
              <h3 style={{ fontFamily: "'Fraunces', serif", fontSize: '1.2rem', color: 'var(--text-primary)' }}>
                Easy Online Booking
              </h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                Instant real-time schedule selection without long waiting queues or phone calls.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3 STEPS SECTION WITH CARE PATH LINE */}
      <section className="section-band bg-surface-alt">
        <div className="section-container">
          <div className="section-title-center">
            <h2>
              Book in <em className="serif-italic">3 Simple Steps</em>
            </h2>
            <p>Schedule your medical consultation quickly and easily in three straightforward steps.</p>
          </div>

          <div className="steps-wrapper">
            <svg className="care-path-svg" viewBox="0 0 800 50" fill="none">
              <path
                d="M 50 25 Q 200 5, 400 25 T 750 25"
                stroke="var(--primary)"
                strokeWidth="2"
                strokeDasharray="6 6"
                opacity="0.4"
              />
            </svg>

            <div className="steps-container">
              <div className="step-minimal-item">
                <div className="step-number">1</div>
                <h3 style={{ fontFamily: "'Fraunces', serif", fontSize: '1.15rem', color: 'var(--text-primary)', marginBottom: '0.4rem' }}>
                  Choose a Doctor
                </h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', maxWidth: '240px' }}>
                  Browse our directory of certified doctors by medical specialisation or availability.
                </p>
              </div>

              <div className="step-minimal-item">
                <div className="step-number">2</div>
                <h3 style={{ fontFamily: "'Fraunces', serif", fontSize: '1.15rem', color: 'var(--text-primary)', marginBottom: '0.4rem' }}>
                  Pick a Time Slot
                </h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', maxWidth: '240px' }}>
                  Select a convenient date and time slot that fits seamlessly into your daily schedule.
                </p>
              </div>

              <div className="step-minimal-item">
                <div className="step-number">3</div>
                <h3 style={{ fontFamily: "'Fraunces', serif", fontSize: '1.15rem', color: 'var(--text-primary)', marginBottom: '0.4rem' }}>
                  Confirm Appointment
                </h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', maxWidth: '240px' }}>
                  Receive instant confirmation and visit our modern clinic for your consultation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RECENT APPOINTMENTS DEMO SECTION */}
      <section className="section-band bg-primary">
        <div className="section-container">
          <div className="section-title-center">
            <h2>
              Recent Scheduled <em className="serif-italic">Appointments</em>
            </h2>
            <p>Inspect patient appointment records demonstrating status indicator states.</p>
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
        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section className="section-band bg-surface-alt">
        <div className="section-container">
          <div className="section-title-center">
            <h2>
              What Our <em className="serif-italic">Patients</em> Say
            </h2>
            <p>Read feedback from patients who have experienced our quality healthcare services.</p>
          </div>

          <div className="testimonials-grid">
            {testimonials.map((item, index) => (
              <div key={index} className="testimonial-quote-block">
                <div>
                  <div style={{ display: 'flex', gap: '0.25rem', color: 'var(--accent)', marginBottom: '1rem' }}>
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={18} fill="currentColor" />
                    ))}
                  </div>
                  <Quote size={26} style={{ color: 'var(--primary)', opacity: 0.4, marginBottom: '0.5rem' }} />
                  <p style={{ fontSize: '0.94rem', color: 'var(--text-secondary)', fontStyle: 'italic', lineHeight: '1.65', marginBottom: '1.25rem' }}>
                    "{item.quote}"
                  </p>
                </div>
                <div style={{ borderTop: '1px dashed var(--border-color)', paddingTop: '0.85rem' }}>
                  <strong style={{ fontFamily: "'Fraunces', serif", fontSize: '1rem', color: 'var(--text-primary)', display: 'block' }}>
                    {item.name}
                  </strong>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{item.role}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="cta-banner-band">
        <h2>Ready to book your visit?</h2>
        <p>Take the first step towards better health. Register your account to schedule a consultation with our certified doctors today.</p>
        <Link
          to="/signup"
          style={{
            backgroundColor: '#FFFFFF',
            color: 'var(--primary)',
            padding: '0.9rem 2.2rem',
            borderRadius: 'var(--radius-md)',
            fontWeight: 700,
            fontSize: '0.98rem',
            textDecoration: 'none',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.6rem',
            boxShadow: '0 4px 14px rgba(0,0,0,0.15)',
            transition: 'transform 0.25s ease',
          }}
        >
          <UserPlus size={18} />
          <span>Get Started — Sign Up</span>
        </Link>
      </section>

      {/* FOOTER */}
      <footer
        style={{
          borderTop: '1px solid var(--border-color)',
          paddingTop: '2rem',
          marginTop: '2rem',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          color: 'var(--text-muted)',
          fontSize: '0.88rem',
        }}
      >
        <div>
          <strong style={{ fontFamily: "'Fraunces', serif", color: 'var(--text-primary)', fontSize: '1.15rem' }}>
            MedCare Plus
          </strong>
          <span style={{ display: 'block', fontSize: '0.82rem' }}>Your Trusted Healthcare Partner</span>
        </div>

        <div style={{ display: 'flex', gap: '1.5rem' }}>
          <Link to="/" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontWeight: 500 }}>Home</Link>
          <Link to="/doctors" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontWeight: 500 }}>Doctors</Link>
          <Link to="/booking" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontWeight: 500 }}>Booking</Link>
        </div>

        <div>&copy; 2026 MedCare Plus. All Rights Reserved.</div>
      </footer>
    </div>
  );
};

export default LandingView;
