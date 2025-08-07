export const cn = (...classes) => {
  return classes.filter(Boolean).join(' ');
};

export const formatTimestamp = (timestamp) => {
  const date = new Date(timestamp);
  return date.toLocaleTimeString('en-US', { 
    hour: '2-digit', 
    minute: '2-digit',
    hour12: true 
  });
};

export const validateQuestion = (question) => {
  if (!question || typeof question !== 'string') {
    return { isValid: false, error: 'Question must be a non-empty string' };
  }
  
  const trimmed = question.trim();
  if (trimmed.length < 3) {
    return { isValid: false, error: 'Question must be at least 3 characters long' };
  }
  
  if (trimmed.length > 500) {
    return { isValid: false, error: 'Question must be less than 500 characters' };
  }
  
  return { isValid: true, question: trimmed };
};

export const sanitizeInput = (input) => {
  return input
    .replace(/[<>\"']/g, '') // Remove potential XSS characters
    .trim();
};

export const storage = {
  setItem: (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.error('Storage error:', error);
      return false;
    }
  },
  
  getItem: (key, defaultValue = null) => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
      console.error('Storage retrieval error:', error);
      return defaultValue;
    }
  },
  
  removeItem: (key) => {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (error) {
      console.error('Storage removal error:', error);
      return false;
    }
  }
};
