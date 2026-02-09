import React, { useState } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Landing from './components/Landing';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';
import BookInterview from './components/BookInterview';
import InterviewSession from './components/InterviewSession';
import ResultsScreen from './components/ResultsScreen';

function App() {
  const [stage, setStage] = useState('landing');
  const [user, setUser] = useState(null);
  const [booking, setBooking] = useState(null);
  const [results, setResults] = useState(null);

  const handleLogin = (userData) => {
    setUser(userData);
    setStage('dashboard');
  };

  const handleRegister = () => {
    setStage('login');
  };

  const handleBooking = (bookingData) => {
    setBooking(bookingData);
    setStage('dashboard');
  };

  const startInterview = (config) => {
    setStage('interview');
  };

  const endInterview = (finalResults) => {
    setResults(finalResults);
    setStage('results');
  };

  const logout = () => {
    setUser(null);
    setBooking(null);
    setResults(null);
    setStage('landing');
  };

  return (
    <div className="App">
      {!user && stage !== 'interview' && <Navbar onLogin={() => setStage('login')} onSignup={() => setStage('register')} />}
      {stage === 'landing' && <Landing onGetStarted={() => setStage('register')} />}
      {stage === 'login' && <Login onLogin={handleLogin} onRegister={() => setStage('register')} />}
      {stage === 'register' && <Register onRegister={handleRegister} onBack={() => setStage('login')} />}
      {stage === 'dashboard' && <Dashboard user={user} booking={booking} onBook={() => setStage('book')} onStart={startInterview} onLogout={logout} />}
      {stage === 'book' && <BookInterview user={user} onBook={handleBooking} onBack={() => setStage('dashboard')} />}
      {stage === 'interview' && <InterviewSession config={booking} onEnd={endInterview} />}
      {stage === 'results' && <ResultsScreen results={results} onRestart={() => setStage('dashboard')} />}
    </div>
  );
}

export default App;
