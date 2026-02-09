// Local storage utilities
export const STORAGE_KEYS = {
  USERS: 'interview_users',
  CURRENT_USER: 'interview_current_user',
  INTERVIEW_HISTORY: 'interview_history',
  USER_PREFERENCES: 'user_preferences'
};

export const storage = {
  get: (key, defaultValue = null) => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
      console.error('Error reading from localStorage:', error);
      return defaultValue;
    }
  },

  set: (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.error('Error writing to localStorage:', error);
      return false;
    }
  },

  remove: (key) => {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (error) {
      console.error('Error removing from localStorage:', error);
      return false;
    }
  },

  clear: () => {
    try {
      localStorage.clear();
      return true;
    } catch (error) {
      console.error('Error clearing localStorage:', error);
      return false;
    }
  }
};

// User management utilities
export const userService = {
  register: (userData) => {
    const users = storage.get(STORAGE_KEYS.USERS, []);
    
    if (users.find(u => u.email === userData.email)) {
      throw new Error('Email already registered');
    }

    const newUser = {
      ...userData,
      id: Date.now(),
      createdAt: new Date().toISOString(),
      interviewCount: 0
    };

    users.push(newUser);
    storage.set(STORAGE_KEYS.USERS, users);
    return newUser;
  },

  login: (email, password) => {
    const users = storage.get(STORAGE_KEYS.USERS, []);
    const user = users.find(u => u.email === email && u.password === password);
    
    if (!user) {
      throw new Error('Invalid email or password');
    }

    storage.set(STORAGE_KEYS.CURRENT_USER, user);
    return user;
  },

  logout: () => {
    storage.remove(STORAGE_KEYS.CURRENT_USER);
  },

  getCurrentUser: () => {
    return storage.get(STORAGE_KEYS.CURRENT_USER);
  },

  updateUser: (userId, updates) => {
    const users = storage.get(STORAGE_KEYS.USERS, []);
    const userIndex = users.findIndex(u => u.id === userId);
    
    if (userIndex === -1) {
      throw new Error('User not found');
    }

    users[userIndex] = { ...users[userIndex], ...updates };
    storage.set(STORAGE_KEYS.USERS, users);
    
    // Update current user if it's the same user
    const currentUser = storage.get(STORAGE_KEYS.CURRENT_USER);
    if (currentUser && currentUser.id === userId) {
      storage.set(STORAGE_KEYS.CURRENT_USER, users[userIndex]);
    }
    
    return users[userIndex];
  }
};

// Interview history management
export const historyService = {
  saveInterview: (userId, interviewData) => {
    const history = storage.get(STORAGE_KEYS.INTERVIEW_HISTORY, []);
    const newInterview = {
      id: Date.now(),
      userId,
      ...interviewData,
      completedAt: new Date().toISOString()
    };
    
    history.push(newInterview);
    storage.set(STORAGE_KEYS.INTERVIEW_HISTORY, history);
    
    // Update user's interview count
    userService.updateUser(userId, { 
      interviewCount: history.filter(h => h.userId === userId).length 
    });
    
    return newInterview;
  },

  getUserHistory: (userId) => {
    const history = storage.get(STORAGE_KEYS.INTERVIEW_HISTORY, []);
    return history.filter(h => h.userId === userId).sort((a, b) => 
      new Date(b.completedAt) - new Date(a.completedAt)
    );
  },

  getInterviewStats: (userId) => {
    const userHistory = historyService.getUserHistory(userId);
    
    if (userHistory.length === 0) {
      return { totalInterviews: 0, averageScore: 0, bestScore: 0, improvement: 0 };
    }

    const scores = userHistory.map(h => {
      const totalScore = h.history.reduce((sum, round) => sum + round.evaluation.score, 0);
      return Math.round(totalScore / h.history.length);
    });

    const averageScore = Math.round(scores.reduce((sum, score) => sum + score, 0) / scores.length);
    const bestScore = Math.max(...scores);
    
    // Calculate improvement (last 3 vs first 3 interviews)
    let improvement = 0;
    if (scores.length >= 6) {
      const recent = scores.slice(0, 3).reduce((sum, s) => sum + s, 0) / 3;
      const old = scores.slice(-3).reduce((sum, s) => sum + s, 0) / 3;
      improvement = Math.round(recent - old);
    }

    return {
      totalInterviews: userHistory.length,
      averageScore,
      bestScore,
      improvement
    };
  }
};