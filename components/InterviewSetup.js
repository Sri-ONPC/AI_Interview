import React, { useState } from 'react';
import { companies } from '../utils/companyData';

function InterviewSetup({ onStart }) {
  const [company, setCompany] = useState('');
  const [position, setPosition] = useState(null);
  const [experience, setExperience] = useState('student');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (company && position) {
      onStart({ company, position, experience });
    }
  };

  const selectedCompany = companies[company];

  return (
    <div className="container">
      <h1>🎯 AI Interview Simulator</h1>
      <p style={{ color: '#666', marginBottom: '30px' }}>
        Prepare for your dream job with our AI-powered interview coach
      </p>
      
      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <label>Select Company</label>
          <select value={company} onChange={(e) => { setCompany(e.target.value); setPosition(null); }} required>
            <option value="">Choose a company...</option>
            {Object.keys(companies).map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>

        <div className="input-group">
          <label>Experience Level</label>
          <select value={experience} onChange={(e) => setExperience(e.target.value)} required>
            <option value="student">Student / Fresher</option>
            <option value="experienced">Experienced Professional</option>
          </select>
        </div>

        {selectedCompany && (
          <div className="input-group">
            <label>Select Position</label>
            <div style={{ display: 'grid', gap: '10px', marginTop: '10px' }}>
              {selectedCompany.positions.map(pos => (
                <div key={pos.id} 
                  onClick={() => setPosition(pos)}
                  style={{
                    padding: '15px',
                    border: position?.id === pos.id ? '2px solid #667eea' : '2px solid #e0e0e0',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    background: position?.id === pos.id ? '#f0f4ff' : 'white'
                  }}>
                  <strong>{pos.title}</strong>
                  <p style={{ fontSize: '14px', color: '#666', margin: '5px 0' }}>Experience: {pos.experience}</p>
                  <p style={{ fontSize: '14px', color: '#666' }}>Eligible: {pos.eligible}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        <button type="submit" disabled={!position}>Start Interview</button>
      </form>

      <div style={{ marginTop: '30px', padding: '20px', background: '#f8f9fa', borderRadius: '10px' }}>
        <h3>📋 Interview Structure</h3>
        <ul style={{ marginLeft: '20px', color: '#555' }}>
          <li>Round 1: Technical Interview (Domain-specific)</li>
          <li>Round 2: Group Discussion (You + 4 AI members)</li>
          <li>Round 3: Company Tour + Q&A</li>
          <li>Round 4: HR Interview</li>
          <li>📹 Camera monitoring for posture & confidence</li>
        </ul>
      </div>
    </div>
  );
}

export default InterviewSetup;
