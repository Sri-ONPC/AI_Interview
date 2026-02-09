import React from 'react';

function Landing({ onGetStarted }) {
  return (
    <div className="landing">
      <section className="hero">
        <h1>Practice interviews with AI.<br/>Land your dream job.</h1>
        <p>
          Get real-time feedback on your interview skills with our AI-powered platform. 
          Practice with questions from top companies and improve your performance.
        </p>
        <button onClick={onGetStarted} style={{ padding: '16px 32px', fontSize: '18px' }}>
          Get started for free
        </button>
      </section>

      <section className="features">
        <div className="feature-card">
          <h3>🎤 Voice Interviews</h3>
          <p>
            Practice with realistic voice-based interviews. Our AI speaks questions 
            and evaluates your spoken responses in real-time.
          </p>
        </div>

        <div className="feature-card">
          <h3>🏢 Top Companies</h3>
          <p>
            Interview questions from Google, Amazon, Microsoft, and more. 
            Practice with real questions asked by these companies.
          </p>
        </div>

        <div className="feature-card">
          <h3>📊 Instant Feedback</h3>
          <p>
            Get detailed feedback on your answers, communication skills, and areas 
            to improve. Learn from pro-version answers.
          </p>
        </div>

        <div className="feature-card">
          <h3>📅 Flexible Scheduling</h3>
          <p>
            Book interview slots at your convenience. Practice technical, 
            group discussion, and HR rounds.
          </p>
        </div>

        <div className="feature-card">
          <h3>🎯 Performance Tracking</h3>
          <p>
            Track your progress over time. See your scores, strengths, 
            and areas that need improvement.
          </p>
        </div>

        <div className="feature-card">
          <h3>🤖 AI Proctoring</h3>
          <p>
            Our AI monitors your confidence, detects nervousness, and ensures 
            authentic responses for better preparation.
          </p>
        </div>
      </section>

      <section style={{ textAlign: 'center', padding: '80px 24px', background: '#f9fafb' }}>
        <h2 style={{ marginBottom: '24px' }}>Ready to ace your next interview?</h2>
        <button onClick={onGetStarted} style={{ padding: '16px 32px', fontSize: '18px' }}>
          Start practicing now
        </button>
      </section>
    </div>
  );
}

export default Landing;
