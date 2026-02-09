import React from 'react';

function Dashboard({ user, booking, onBook, onStart, onLogout }) {
  const companies = [
    { name: 'Google', logo: 'G', color: '#4285F4' },
    { name: 'Amazon', logo: 'A', color: '#FF9900' },
    { name: 'Microsoft', logo: 'M', color: '#00A4EF' },
    { name: 'Meta', logo: 'M', color: '#0668E1' },
    { name: 'Apple', logo: '', color: '#000000' },
    { name: 'Netflix', logo: 'N', color: '#E50914' },
    { name: 'Tesla', logo: 'T', color: '#CC0000' },
    { name: 'Adobe', logo: 'A', color: '#FF0000' }
  ];

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px', paddingBottom: '24px', borderBottom: '3px solid #fde68a', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h1 style={{ fontSize: '32px', marginBottom: '8px' }}>Dashboard</h1>
          <p style={{ color: '#64748b' }}>Welcome back, {user.name}</p>
        </div>
        <button onClick={onLogout} className="button-secondary">Log out</button>
      </div>

      {!booking ? (
        <div>
          <div className="alert alert-info" style={{ marginBottom: '32px' }}>
            <strong>🎯 Get started:</strong> Book an interview slot with your preferred company to begin practicing with AI-powered voice interviews.
          </div>

          <div style={{ marginBottom: '32px' }}>
            <h2 style={{ fontSize: '28px', marginBottom: '12px' }}>Available companies</h2>
            <p style={{ color: '#64748b', marginBottom: '24px' }}>
              Choose from top tech companies and practice with real interview questions
            </p>
            <button onClick={onBook} style={{ padding: '14px 28px' }}>📅 Book interview</button>
          </div>

          <div className="company-grid">
            {companies.map(company => (
              <div key={company.name} className="card" style={{ cursor: 'pointer' }} onClick={onBook}>
                <div className="company-logo" style={{ background: company.color }}>
                  {company.logo || company.name[0]}
                </div>
                <h3 style={{ marginBottom: '8px', fontSize: '20px' }}>{company.name}</h3>
                <p style={{ color: '#64748b', fontSize: '14px', marginBottom: '12px' }}>
                  Multiple positions available
                </p>
                <span className="badge">View positions →</span>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div>
          <div className="alert alert-success" style={{ marginBottom: '32px' }}>
            <strong>✅ Interview scheduled!</strong> Your interview is ready. Click below to start your AI-powered voice interview.
          </div>

          <div className="card" style={{ padding: '40px', marginBottom: '32px' }}>
            <h2 style={{ marginBottom: '24px', fontSize: '28px' }}>Your upcoming interview</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px', marginBottom: '32px' }}>
              <div>
                <p style={{ color: '#64748b', fontSize: '14px', marginBottom: '4px' }}>Company</p>
                <p style={{ fontSize: '20px', fontWeight: '700' }}>{booking.company}</p>
              </div>
              <div>
                <p style={{ color: '#64748b', fontSize: '14px', marginBottom: '4px' }}>Position</p>
                <p style={{ fontSize: '20px', fontWeight: '700' }}>{booking.position.title}</p>
              </div>
              <div>
                <p style={{ color: '#64748b', fontSize: '14px', marginBottom: '4px' }}>Date</p>
                <p style={{ fontSize: '20px', fontWeight: '700' }}>{booking.date}</p>
              </div>
              <div>
                <p style={{ color: '#64748b', fontSize: '14px', marginBottom: '4px' }}>Time</p>
                <p style={{ fontSize: '20px', fontWeight: '700' }}>{booking.time}</p>
              </div>
            </div>
            <button onClick={onStart} className="button-success" style={{ padding: '16px 32px', fontSize: '18px' }}>
              🎤 Start Voice Interview
            </button>
          </div>

          <div className="card" style={{ padding: '32px' }}>
            <h3 style={{ marginBottom: '20px', fontSize: '24px' }}>📋 Interview rounds</h3>
            <div style={{ display: 'grid', gap: '16px' }}>
              {['Technical Interview', 'Group Discussion', 'Company Tour + Q&A', 'HR Interview'].map((round, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '16px', background: '#fef3c7', borderRadius: '12px', border: '2px solid #fbbf24' }}>
                  <div style={{ 
                    width: '40px', 
                    height: '40px', 
                    borderRadius: '50%', 
                    background: 'linear-gradient(135deg, #f59e0b 0%, #ec4899 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontWeight: '700',
                    fontSize: '16px'
                  }}>
                    {i + 1}
                  </div>
                  <div>
                    <p style={{ fontWeight: '700', fontSize: '16px', color: '#1e293b' }}>{round}</p>
                    <p style={{ fontSize: '13px', color: '#64748b' }}>AI voice evaluation with camera monitoring</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;
