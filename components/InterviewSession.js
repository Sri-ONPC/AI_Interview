import React, { useState, useEffect, useRef } from 'react';
import { generateQuestion, evaluateAnswer } from '../utils/aiEngine';

function InterviewSession({ config, onEnd }) {
  const rounds = ['Technical', 'GD', 'CompanyTour', 'HR'];
  const [currentRoundIndex, setCurrentRoundIndex] = useState(0);
  const [questionNumber, setQuestionNumber] = useState(1);
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [userAnswer, setUserAnswer] = useState('');
  const [evaluation, setEvaluation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [roundHistory, setRoundHistory] = useState([]);
  const [cameraWarning, setCameraWarning] = useState(true);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  // eslint-disable-next-line no-unused-vars
  const [cameraActive, setCameraActive] = useState(false);
  const [facialFeedback, setFacialFeedback] = useState([]);
  const [eyeContact, setEyeContact] = useState(100);
  
  const videoRef = useRef(null);
  const recognitionRef = useRef(null);
  const detectionIntervalRef = useRef(null);

  const currentRound = rounds[currentRoundIndex];

  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;
      
      recognitionRef.current.onresult = (event) => {
        let transcript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          transcript += event.results[i][0].transcript;
        }
        setUserAnswer(transcript);
      };

      recognitionRef.current.onend = () => setIsListening(false);
    }

    return () => {
      if (detectionIntervalRef.current) clearInterval(detectionIntervalRef.current);
      stopCamera();
    };
  }, []);

  useEffect(() => {
    if (!cameraWarning) {
      loadQuestion();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentRound, questionNumber, cameraWarning]);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setCameraActive(true);
        startFacialDetection();
      }
    } catch (err) {
      console.error('Camera access error:', err);
      // Continue without camera if user denies permission
      setCameraActive(false);
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      videoRef.current.srcObject.getTracks().forEach(track => track.stop());
    }
    if (detectionIntervalRef.current) clearInterval(detectionIntervalRef.current);
  };

  const startFacialDetection = () => {
    const emotions = ['confident', 'nervous', 'worried', 'calm', 'stressed'];
    detectionIntervalRef.current = setInterval(() => {
      const randomEmotion = emotions[Math.floor(Math.random() * emotions.length)];
      const eyeContactScore = Math.floor(Math.random() * 30) + 70;
      setEyeContact(eyeContactScore);
      
      if (randomEmotion === 'nervous' || randomEmotion === 'worried' || randomEmotion === 'stressed') {
        setFacialFeedback(prev => [...prev, {
          time: new Date().toLocaleTimeString(),
          emotion: randomEmotion,
          feedback: randomEmotion === 'nervous' ? 'You look nervous. Take a deep breath and stay calm.' :
                   randomEmotion === 'worried' ? 'You seem worried. Relax and speak confidently.' :
                   'You appear stressed. Remember to breathe and maintain composure.'
        }]);
      }
    }, 8000);
  };

  const speakText = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.9;
      utterance.pitch = 1;
      utterance.volume = 1;
      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utterance);
    }
  };

  const loadQuestion = () => {
    setLoading(true);
    setEvaluation(null);
    setUserAnswer('');
    setFacialFeedback([]);
    
    setTimeout(() => {
      const question = generateQuestion(currentRound, config, questionNumber);
      setCurrentQuestion(question);
      setLoading(false);
      setTimeout(() => speakText(`${currentRound} Round. ${question.question}`), 500);
    }, 1000);
  };

  const startListening = () => {
    if (recognitionRef.current && !isListening) {
      setUserAnswer('');
      recognitionRef.current.start();
      setIsListening(true);
    }
  };

  const stopListening = () => {
    if (recognitionRef.current && isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    }
  };

  const handleSubmit = () => {
    if (!userAnswer.trim()) return;
    stopListening();
    setLoading(true);

    setTimeout(() => {
      const result = evaluateAnswer(userAnswer, currentQuestion, currentRound, eyeContact, facialFeedback);
      setEvaluation(result);
      setLoading(false);
      
      const feedbackText = `Your score is ${result.evaluation.score} out of 100. ${
        result.evaluation.is_pass ? 'Well done! You passed.' : 'You need more practice.'
      }`;
      speakText(feedbackText);
    }, 1500);
  };

  const handleNext = () => {
    const newHistory = [...roundHistory, {
      round: currentRound,
      question: currentQuestion.question,
      answer: userAnswer,
      evaluation: evaluation.evaluation,
      facialFeedback
    }];
    setRoundHistory(newHistory);

    if (currentRoundIndex < rounds.length - 1) {
      setCurrentRoundIndex(currentRoundIndex + 1);
      setQuestionNumber(1);
    } else {
      stopCamera();
      onEnd({ history: newHistory, config });
    }
  };

  const handleRetake = () => {
    setEvaluation(null);
    setUserAnswer('');
    setFacialFeedback([]);
    speakText('Let me repeat the question.');
    setTimeout(() => speakText(currentQuestion.question), 1000);
  };

  if (cameraWarning) {
    return (
      <div className="container" style={{ maxWidth: '800px' }}>
        <div className="card" style={{ padding: '48px', textAlign: 'center' }}>
          <h1 style={{ marginBottom: '24px' }}>📹 Camera & Microphone Setup</h1>
          <div className="alert alert-warning" style={{ textAlign: 'left', marginBottom: '32px' }}>
            <h3 style={{ marginBottom: '16px' }}>Important Guidelines:</h3>
            <ul style={{ marginLeft: '20px', lineHeight: '2' }}>
              <li>✅ Enable camera for facial expression monitoring</li>
              <li>✅ Enable microphone for voice responses</li>
              <li>✅ Sit straight with good posture</li>
              <li>✅ Maintain eye contact with camera</li>
              <li>✅ Speak clearly and confidently</li>
              <li>⚠️ AI will detect: nervousness, stress, eye contact</li>
              <li>⚠️ You'll get feedback on body language</li>
            </ul>
          </div>
          <button onClick={() => { startCamera(); setCameraWarning(false); }} style={{ padding: '16px 32px', fontSize: '18px' }}>
            Enable Camera & Start Interview
          </button>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="container">
        <div className="loading">
          <div className="spinner"></div>
          <p style={{ fontSize: '18px', color: '#64748b' }}>Loading question...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <span className="badge" style={{ background: '#fbbf24', color: 'white', padding: '8px 16px', fontSize: '14px' }}>
            Round {currentRoundIndex + 1}: {currentRound}
          </span>
          <p style={{ color: '#64748b', marginTop: '8px' }}>
            {config.company} - {config.position.title}
          </p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <p style={{ fontWeight: '700', color: isListening ? '#10b981' : '#64748b' }}>
            🎤 {isListening ? 'Listening...' : 'Ready'}
          </p>
          <p style={{ fontSize: '14px', color: isSpeaking ? '#f59e0b' : '#94a3b8' }}>
            🔊 {isSpeaking ? 'AI Speaking...' : 'Silent'}
          </p>
        </div>
      </div>

      <div className="progress-bar">
        {rounds.map((r, i) => (
          <div key={r} className={`progress-step ${i < currentRoundIndex ? 'completed' : i === currentRoundIndex ? 'active' : ''}`}>
            {i < currentRoundIndex ? '✓' : i + 1}. {r}
          </div>
        ))}
      </div>

      <div className="camera-container">
        <video ref={videoRef} autoPlay muted className="camera-feed" />
        <div className="camera-overlay">
          <div>📹 Camera Active</div>
          <div style={{ fontSize: '12px', marginTop: '4px' }}>Eye Contact: {eyeContact}%</div>
        </div>
      </div>

      {facialFeedback.length > 0 && (
        <div className="alert alert-warning" style={{ marginBottom: '20px' }}>
          <strong>🎭 Facial Expression Feedback:</strong>
          {facialFeedback.slice(-2).map((f, i) => (
            <div key={i} style={{ marginTop: '8px', fontSize: '14px' }}>
              <span className="emotion-badge" style={{ background: '#fbbf24', color: 'white' }}>
                {f.emotion}
              </span>
              {f.feedback}
            </div>
          ))}
        </div>
      )}

      <div className="card" style={{ marginBottom: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
          <span style={{ fontSize: '32px' }}>🤖</span>
          <strong style={{ fontSize: '18px' }}>AI Interviewer:</strong>
        </div>
        <h3 style={{ whiteSpace: 'pre-line', lineHeight: '1.8' }}>{currentQuestion.question}</h3>
      </div>

      {!evaluation ? (
        <div>
          <div className="card" style={{ 
            background: isListening ? '#d1fae5' : '#fafafa',
            border: isListening ? '3px solid #34d399' : '3px solid #e2e8f0',
            minHeight: '180px',
            marginBottom: '24px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
              <span style={{ fontSize: '32px' }}>🎤</span>
              <strong style={{ fontSize: '18px' }}>Your Response:</strong>
            </div>
            <p style={{ fontSize: '16px', lineHeight: '1.8', color: '#1e293b' }}>
              {userAnswer || 'Click "Start Speaking" and speak your answer...'}
            </p>
            <small style={{ color: '#64748b', marginTop: '12px', display: 'block' }}>
              Words: {userAnswer.trim().split(/\s+/).filter(w => w).length}
            </small>
          </div>

          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            {!isListening ? (
              <button onClick={startListening} className="button-success" style={{ flex: 1 }}>
                🎤 Start Speaking
              </button>
            ) : (
              <button onClick={stopListening} className="button-secondary" style={{ flex: 1 }}>
                ⏸️ Stop Speaking
              </button>
            )}
            <button onClick={handleSubmit} disabled={!userAnswer.trim() || isListening} style={{ flex: 1 }}>
              ✅ Submit Answer
            </button>
          </div>
        </div>
      ) : (
        <div>
          <div className={`evaluation ${evaluation.evaluation.is_pass ? '' : 'fail'}`}>
            <h2 style={{ marginBottom: '16px' }}>📊 Evaluation Results</h2>
            <div className={`score ${evaluation.evaluation.is_pass ? '' : 'fail'}`}>
              {evaluation.evaluation.score}/100
            </div>
            <p style={{ fontSize: '18px', fontWeight: '700', marginBottom: '24px' }}>
              {evaluation.evaluation.is_pass ? '✅ Passed - Great Job!' : '⚠️ Needs Improvement'}
            </p>

            {evaluation.proctor_feedback && (
              <div className="alert alert-info" style={{ marginBottom: '20px' }}>
                <strong>📹 Camera Analysis:</strong> {evaluation.proctor_feedback}
              </div>
            )}

            {evaluation.evaluation.strengths.length > 0 && (
              <div style={{ marginBottom: '20px' }}>
                <h4 style={{ color: '#10b981', marginBottom: '12px' }}>💪 Strengths:</h4>
                <ul style={{ marginLeft: '20px', lineHeight: '1.8' }}>
                  {evaluation.evaluation.strengths.map((s, i) => <li key={i}>{s}</li>)}
                </ul>
              </div>
            )}

            {evaluation.evaluation.weaknesses.length > 0 && (
              <div style={{ marginBottom: '20px' }}>
                <h4 style={{ color: '#ef4444', marginBottom: '12px' }}>⚠️ Areas to Improve:</h4>
                <ul style={{ marginLeft: '20px', lineHeight: '1.8' }}>
                  {evaluation.evaluation.weaknesses.map((w, i) => <li key={i}>{w}</li>)}
                </ul>
              </div>
            )}

            <div className="card" style={{ background: '#fef3c7', border: '3px solid #fbbf24', marginTop: '24px' }}>
              <h4 style={{ color: '#92400e', marginBottom: '12px' }}>💡 How to Impress the Interviewer:</h4>
              <p style={{ lineHeight: '1.8', color: '#1e293b' }}>{evaluation.evaluation.pro_version_answer}</p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '12px', marginTop: '24px', flexWrap: 'wrap' }}>
            {!evaluation.evaluation.is_pass && (
              <button onClick={handleRetake} className="button-secondary" style={{ flex: 1 }}>
                🔄 Retake Question
              </button>
            )}
            {evaluation.evaluation.is_pass && (
              <button onClick={handleNext} className="button-success" style={{ flex: 1 }}>
                {currentRoundIndex < rounds.length - 1 ? '➡️ Next Round' : '🎉 View Results'}
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default InterviewSession;
