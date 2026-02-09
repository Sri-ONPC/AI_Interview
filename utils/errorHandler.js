// Error handling utilities
export class AppError extends Error {
  constructor(message, statusCode = 500) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;
    Error.captureStackTrace(this, this.constructor);
  }
}

export const handleError = (error, context = '') => {
  console.error(`Error in ${context}:`, error);
  
  if (error instanceof AppError) {
    return error.message;
  }
  
  // Handle specific error types
  if (error.name === 'NotAllowedError') {
    return 'Camera/microphone access denied. Please enable permissions and try again.';
  }
  
  if (error.name === 'NotFoundError') {
    return 'Camera/microphone not found. Please check your devices.';
  }
  
  return 'An unexpected error occurred. Please try again.';
};

export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePassword = (password) => {
  return password.length >= 6;
};

export const validatePhone = (phone) => {
  const phoneRegex = /^[+]?[1-9][\d]{0,15}$/;
  return phoneRegex.test(phone.replace(/\s/g, ''));
};