import React, { useState } from 'react';
import { companies } from '../utils/companyData';

function BookInterview({ user, onBook, onBack }) {
  const [step, setStep] = useState(1);
  const [company, setCompany] = useState('');
  const [position, setPosition] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState('');

  const timeSlots = [
    { time: '09:00 AM', available: true },
    { time: '10:00 AM', available: true },
    { time: '11:00 AM', available: false },
    { time: '12:00 PM', available: true },
    { time: '02:00 PM', available: true },
    { time: '03:00 PM', available: false },
    { time: '04:00 PM', available: true },
    { time: '05:00 PM', available: true }
  ];

  const companyLogos = {
    Google: { logo: 'G', color: '#4285F4' },
    Amazon: { logo: 'A', color: '#FF9900' },
    Microsoft: { logo: 'M', color: '#00A4EF' },
    Meta: { logo: 'M', color: '#0668E1' },
    Apple: { logo: '', color: '#000' },
    Netflix: { logo: 'N', color: '#E50914' },
    Tesla: { logo: 'T', color: '#CC0000' },
    Adobe: { logo: 'A', color: '#FF0000' }
  };

  const generateCalendarDays = () => {
    const days = [];
    const today = new Date();
    for (let i = 1; i <= 14; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      days.push(date);
    }
    return days;
  };

  const handleSubmit = () => {
    if (company && position && selectedDate && selectedTime) {
      const dateStr = selectedDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
      onBook({ company, position, date: dateStr, time: selectedTime, experience: user.experience });
      alert('✅ Interview booked successfully!');
    }
  };

  return (
    <div className="container">
      <button onClick={onBack} className="button-secondary" style={{ marginBottom: '30px' }}>
        ← Back to Dashboard
      </button>

      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h1 style={{ fontSize: '36px', marginBottom: '12px' }}>📅 Schedule Your Interview</h1>
        <p style={{ color: '#6b7280', fontSize: '18px' }}>
          Book your slot in 3 easy steps
        </p>
      </div>

      <div className="progress-bar">
        {['Company', 'Position', 'Date & Time'].map((label, i) => (
          <div key={i} className={`progress-step ${step > i + 1 ? 'completed' : step === i + 1 ? 'active' : ''}`}>
            {step > i + 1 ? '✓' : i + 1}. {label}
          </div>
        ))}
      </div>

      {step === 1 && (
        <div>
          <h2 style={{ marginBottom: '24px' }}>Select Company</h2>
          <div style={{ display: 'grid', gap: '20px' }}>
            {Object.keys(companies).map(c => (
              <div key={c} onClick={() => { setCompany(c); setPosition(null); }}
                className="card"
                style={{
                  border: company === c ? '3px solid #10b981' : '2px solid #e5e7eb',
                  background: company === c ? '#f0fdf4' : 'white',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '20px'
                }}>
                <div className="company-logo" style={{ background: companyLogos[c]?.color || '#10b981' }}>
                  {companyLogos[c]?.logo || c[0]}
                </div>
                <div style={{ flex: 1 }}>
                  <h3 style={{ fontSize: '22px', marginBottom: '8px' }}>{c}</h3>
                  <p style={{ color: '#6b7280', fontSize: '14px' }}>
                    {companies[c].positions.length} positions • Real interview questions
                  </p>
                </div>
                {company === c && <span style={{ fontSize: '32px', color: '#10b981' }}>✓</span>}
              </div>
            ))}
          </div>
          <button onClick={() => setStep(2)} disabled={!company} style={{ marginTop: '30px', width: '100%', padding: '16px' }}>
            Continue →
          </button>
        </div>
      )}

      {step === 2 && (
        <div>
          <h2 style={{ marginBottom: '24px' }}>Select Position at {company}</h2>
          <div style={{ display: 'grid', gap: '20px' }}>
            {companies[company].positions.map(pos => (
              <div key={pos.id} onClick={() => setPosition(pos)}
                className="card"
                style={{
                  border: position?.id === pos.id ? '3px solid #10b981' : '2px solid #e5e7eb',
                  background: position?.id === pos.id ? '#f0fdf4' : 'white',
                  cursor: 'pointer'
                }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                  <div>
                    <h3 style={{ fontSize: '20px', marginBottom: '12px' }}>{pos.title}</h3>
                    <p style={{ color: '#6b7280', marginBottom: '6px' }}>
                      📊 Experience: <strong>{pos.experience}</strong>
                    </p>
                    <p style={{ color: '#6b7280' }}>
                      ✅ Eligible: <strong>{pos.eligible}</strong>
                    </p>
                  </div>
                  {position?.id === pos.id && <span style={{ fontSize: '32px', color: '#10b981' }}>✓</span>}
                </div>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', gap: '12px', marginTop: '30px' }}>
            <button onClick={() => setStep(1)} className="button-secondary" style={{ flex: 1 }}>
              ← Back
            </button>
            <button onClick={() => setStep(3)} disabled={!position} style={{ flex: 1 }}>
              Continue →
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div>
          <h2 style={{ marginBottom: '24px' }}>Select Date & Time</h2>
          
          <div style={{ marginBottom: '32px' }}>
            <h3 style={{ marginBottom: '16px', fontSize: '18px' }}>📅 Available Dates (Next 14 Days)</h3>
            <div className="calendar-grid">
              {generateCalendarDays().map((date, i) => (
                <div
                  key={i}
                  onClick={() => setSelectedDate(date)}
                  className={`calendar-day ${selectedDate?.toDateString() === date.toDateString() ? 'selected' : ''}`}
                >
                  <div style={{ fontSize: '12px', fontWeight: '600' }}>
                    {date.toLocaleDateString('en-US', { weekday: 'short' })}
                  </div>
                  <div style={{ fontSize: '20px', fontWeight: '700', marginTop: '4px' }}>
                    {date.getDate()}
                  </div>
                  <div style={{ fontSize: '11px', marginTop: '2px' }}>
                    {date.toLocaleDateString('en-US', { month: 'short' })}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {selectedDate && (
            <div style={{ marginBottom: '32px' }}>
              <h3 style={{ marginBottom: '16px', fontSize: '18px' }}>
                🕐 Available Time Slots for {selectedDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '12px' }}>
                {timeSlots.map((slot, i) => (
                  <div
                    key={i}
                    onClick={() => slot.available && setSelectedTime(slot.time)}
                    className={`time-slot ${selectedTime === slot.time ? 'selected' : ''} ${!slot.available ? 'booked' : ''}`}
                  >
                    {slot.time}
                    {!slot.available && <div style={{ fontSize: '11px', marginTop: '4px' }}>Booked</div>}
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="card" style={{ background: '#fef3c7', border: '2px solid #f59e0b', padding: '32px', marginBottom: '30px' }}>
            <h3 style={{ color: '#92400e', marginBottom: '20px', fontSize: '20px' }}>📋 Booking Summary</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '20px' }}>
              <div>
                <p style={{ fontSize: '13px', color: '#78716c', marginBottom: '4px' }}>Company</p>
                <p style={{ fontWeight: '700', fontSize: '16px' }}>{company}</p>
              </div>
              <div>
                <p style={{ fontSize: '13px', color: '#78716c', marginBottom: '4px' }}>Position</p>
                <p style={{ fontWeight: '700', fontSize: '16px' }}>{position?.title}</p>
              </div>
              <div>
                <p style={{ fontSize: '13px', color: '#78716c', marginBottom: '4px' }}>Date</p>
                <p style={{ fontWeight: '700', fontSize: '16px' }}>
                  {selectedDate ? selectedDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : 'Not selected'}
                </p>
              </div>
              <div>
                <p style={{ fontSize: '13px', color: '#78716c', marginBottom: '4px' }}>Time</p>
                <p style={{ fontWeight: '700', fontSize: '16px' }}>{selectedTime || 'Not selected'}</p>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '12px' }}>
            <button onClick={() => setStep(2)} className="button-secondary" style={{ flex: 1 }}>
              ← Back
            </button>
            <button onClick={handleSubmit} disabled={!selectedDate || !selectedTime} style={{ flex: 1, padding: '16px', fontSize: '18px' }}>
              ✓ Confirm Booking
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default BookInterview;
