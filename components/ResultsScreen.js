import React from 'react';

function ResultsScreen({ results, onRestart }) {
  const totalScore = results.history.reduce((sum, h) => sum + h.evaluation.score, 0);
  const avgScore = Math.round(totalScore / results.history.length);
  const passed = avgScore >= 70;

  const getFeedback = () => {
    if (avgScore >= 90) return {
      message: "🌟 Outstanding Performance!",
      advice: "You're interview-ready! Keep practicing to maintain this level.",
      color: '#4caf50'
    };
    if (avgScore >= 70) return {
      message: "✅ Good Performance!",
      advice: "You passed! Focus on providing more examples and reducing filler words.",
      color: '#4caf50'
    };
    if (avgScore >= 50) return {
      message: "⚠️ Needs Improvement",
      advice: "Practice more on technical concepts and communication skills. Retake recommended.",
      color: '#ff9800'
    };
    return {
      message: "❌ Needs Significant Practice",
      advice: "Focus on fundamentals. Practice answering common questions. Consider mock interviews.",
      color: '#f44336'
    };
  };

  const feedback = getFeedback();

  return (
    <div className="container">
      <div className="results-summary">
        <h1>🎉 Interview Complete!</h1>
        
        <div className="final-score" style={{ color: feedback.color }}>{avgScore}%</div>
        
        <div className={`status-badge ${passed ? 'pass' : 'fail'}`}>
          {feedback.message}
        </div>

        <div style={{ background: '#f0f4ff', padding: '20px', borderRadius: '10px', margin: '20px 0' }}>
          <h3>📋 Overall Feedback</h3>
          <p style={{ color: '#555', fontSize: '16px', lineHeight: '1.6' }}>
            {feedback.advice}
          </p>
        </div>

        <div style={{ marginTop: '30px', textAlign: 'left' }}>
          <h3>📊 Performance Summary</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', margin: '15px 0' }}>
            <div style={{ background: '#f8f9fa', padding: '15px', borderRadius: '8px' }}>
              <p style={{ color: '#667eea', fontWeight: 'bold', fontSize: '24px' }}>{results.history.length}</p>
              <p style={{ color: '#666' }}>Total Questions</p>
            </div>
            <div style={{ background: '#f8f9fa', padding: '15px', borderRadius: '8px' }}>
              <p style={{ color: '#667eea', fontWeight: 'bold', fontSize: '24px' }}>{avgScore}%</p>
              <p style={{ color: '#666' }}>Average Score</p>
            </div>
          </div>
        </div>

        <div style={{ marginTop: '30px', textAlign: 'left' }}>
          <h3>📝 Round-wise Performance</h3>
          {['Technical', 'GD', 'CompanyTour', 'HR'].map(round => {
            const roundQuestions = results.history.filter(h => h.round === round);
            if (roundQuestions.length === 0) return null;
            
            const roundAvg = Math.round(
              roundQuestions.reduce((sum, q) => sum + q.evaluation.score, 0) / roundQuestions.length
            );

            return (
              <div key={round} style={{
                background: '#f8f9fa',
                padding: '15px',
                borderRadius: '8px',
                marginBottom: '15px',
                borderLeft: `4px solid ${roundAvg >= 70 ? '#4caf50' : '#f44336'}`
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <strong style={{ color: '#667eea' }}>{round} Round</strong>
                  <span style={{ 
                    color: roundAvg >= 70 ? '#4caf50' : '#f44336',
                    fontWeight: 'bold',
                    fontSize: '18px'
                  }}>
                    {roundAvg}%
                  </span>
                </div>
                <p style={{ color: '#666', fontSize: '14px', marginTop: '5px' }}>
                  {roundQuestions.length} question(s) answered
                </p>
              </div>
            );
          })}
        </div>

        <div style={{ marginTop: '30px', textAlign: 'left' }}>
          <h3>💡 How to Prepare Further</h3>
          <ul style={{ marginLeft: '20px', color: '#555', lineHeight: '1.8' }}>
            <li>Practice common interview questions for {results.config.company}</li>
            <li>Work on reducing filler words (um, uh, like)</li>
            <li>Prepare real examples from your experience</li>
            <li>Research company culture and values thoroughly</li>
            <li>Practice with mock interviews and get feedback</li>
            <li>Maintain good posture and eye contact</li>
          </ul>
        </div>

        <div className="button-group" style={{ justifyContent: 'center', marginTop: '30px' }}>
          <button onClick={onRestart}>
            🔄 Start New Interview
          </button>
        </div>
      </div>
    </div>
  );
}

export default ResultsScreen;
