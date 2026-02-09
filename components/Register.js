import React, { useState } from 'react';
import { validateEmail, validatePassword, validatePhone, handleError } from '../utils/errorHandler';
import { userService } from '../utils/storage';

function Register({ onRegister, onBack }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    experience: 'student'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Validation
      if (formData.name.trim().length < 2) {
        throw new Error('Name must be at least 2 characters');
      }
      if (!validateEmail(formData.email)) {
        throw new Error('Please enter a valid email address');
      }
      if (!validatePassword(formData.password)) {
        throw new Error('Password must be at least 6 characters');
      }
      if (formData.password !== formData.confirmPassword) {
        throw new Error('Passwords do not match');
      }
      if (!validatePhone(formData.phone)) {
        throw new Error('Please enter a valid phone number');
      }

      const { confirmPassword, ...userData } = formData;
      userService.register(userData);
      
      setSuccess(true);
      setTimeout(() => {
        onRegister();
      }, 2000);
    } catch (err) {
      setError(handleError(err, 'Registration'));
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="auth-container">
        <div className="alert alert-success" style={{ textAlign: 'center' }}>
          <h2>🎉 Registration Successful!</h2>
          <p>Your account has been created. Redirecting to login...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-container">
      <h1>Create your account</h1>
      <p style={{ color: '#6b7280', marginBottom: '32px' }}>
        Start practicing for your dream job
      </p>

      {error && (
        <div className="alert alert-danger" style={{ marginBottom: '20px' }}>
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <label>Full name</label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            placeholder="John Doe"
            required
            disabled={loading}
          />
        </div>

        <div className="input-group">
          <label>Email</label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            placeholder="you@example.com"
            required
            disabled={loading}
          />
        </div>

        <div className="input-group">
          <label>Password</label>
          <input
            type="password"
            value={formData.password}
            onChange={(e) => setFormData({...formData, password: e.target.value})}
            placeholder="Create a password (min 6 characters)"
            required
            disabled={loading}
          />
        </div>

        <div className="input-group">
          <label>Confirm Password</label>
          <input
            type="password"
            value={formData.confirmPassword}
            onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
            placeholder="Confirm your password"
            required
            disabled={loading}
          />
        </div>

        <div className="input-group">
          <label>Phone</label>
          <input
            type="tel"
            value={formData.phone}
            onChange={(e) => setFormData({...formData, phone: e.target.value})}
            placeholder="+1 234 567 8900"
            required
            disabled={loading}
          />
        </div>

        <div className="input-group">
          <label>Experience level</label>
          <select 
            value={formData.experience} 
            onChange={(e) => setFormData({...formData, experience: e.target.value})}
            disabled={loading}
          >
            <option value="student">Student / Fresher</option>
            <option value="experienced">Experienced Professional</option>
          </select>
        </div>

        <button type="submit" style={{ width: '100%' }} disabled={loading}>
          {loading ? 'Creating account...' : 'Create account'}
        </button>
      </form>

      <p style={{ textAlign: 'center', marginTop: '24px', color: '#6b7280' }}>
        Already have an account?{' '}
        <span onClick={onBack} style={{ color: '#2563eb', cursor: 'pointer', fontWeight: '600' }}>
          Log in
        </span>
      </p>
    </div>
  );
}

export default Register;
