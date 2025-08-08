// Utility functions for the Civic Rights FAQ Bot

export const formatTimestamp = (timestamp) => {
  const date = new Date(timestamp);
  return date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
};

export const truncateText = (text, maxLength = 100) => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + "...";
};

export const generateChatId = () => {
  return `chat_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

// Auto-detect language from user input
export const detectLanguage = (text) => {
  if (!text || typeof text !== "string") return "English";

  // Remove punctuation and convert to lowercase
  const cleanText = text
    .toLowerCase()
    .replace(/[^\u0900-\u097F\u0A00-\u0A7F\w\s]/g, " ");

  // Devanagari script (Hindi) - Unicode range U+0900-U+097F
  const hindiPattern = /[\u0900-\u097F]/;

  // Marathi uses Devanagari script but has some distinct patterns
  // Check for common Marathi words and patterns
  const marathiWords = [
    "आहे",
    "आहेत",
    "होते",
    "होता",
    "काय",
    "कसा",
    "कसे",
    "कोण",
    "कुठे",
    "केव्हा",
    "मला",
    "तुला",
    "त्याला",
    "तिला",
    "आम्हाला",
    "तुम्हाला",
    "त्यांना",
    "माझा",
    "माझे",
    "माझी",
    "तुझा",
    "तुझे",
    "तुझी",
    "त्याचा",
    "त्याचे",
    "त्याची",
    "करावा",
    "करावे",
    "करावी",
    "येऊ",
    "जाऊ",
    "पाहू",
    "ऐकू",
    "हक्क",
    "अधिकार",
    "न्यायालय",
    "पोलीस",
    "सरकार",
    "कायदा",
  ];

  // Check for common Hindi words
  const hindiWords = [
    "है",
    "हैं",
    "था",
    "थी",
    "थे",
    "क्या",
    "कैसे",
    "कैसा",
    "कौन",
    "कहाँ",
    "कब",
    "मुझे",
    "तुझे",
    "उसे",
    "उसको",
    "हमें",
    "तुम्हें",
    "उन्हें",
    "मेरा",
    "मेरे",
    "मेरी",
    "तेरा",
    "तेरे",
    "तेरी",
    "उसका",
    "उसके",
    "उसकी",
    "करना",
    "करने",
    "करे",
    "आना",
    "जाना",
    "देखना",
    "सुनना",
    "अधिकार",
    "हक़",
    "न्यायालय",
    "पुलिस",
    "सरकार",
    "कानून",
  ];

  // If contains Devanagari script
  if (hindiPattern.test(text)) {
    // Check for Marathi-specific words first
    const marathiMatches = marathiWords.filter((word) =>
      cleanText.includes(word)
    ).length;
    const hindiMatches = hindiWords.filter((word) =>
      cleanText.includes(word)
    ).length;

    // If more Marathi words found, classify as Marathi
    if (marathiMatches > hindiMatches && marathiMatches > 0) {
      return "Marathi";
    }

    // Otherwise, default to Hindi for Devanagari script
    return "Hindi";
  }

  // Default to English if no Devanagari script detected
  return "English";
};

export const debounce = (func, delay) => {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func.apply(null, args), delay);
  };
};

export const validateQuestion = (question) => {
  if (!question || typeof question !== "string") {
    return { isValid: false, error: "Question must be a non-empty string" };
  }

  const trimmed = question.trim();
  if (trimmed.length < 3) {
    return {
      isValid: false,
      error: "Question must be at least 3 characters long",
    };
  }

  if (trimmed.length > 500) {
    return {
      isValid: false,
      error: "Question must be less than 500 characters",
    };
  }

  return { isValid: true, question: trimmed };
};

export const sanitizeInput = (input) => {
  return input
    .replace(/[<>\"']/g, "") // Remove potential XSS characters
    .trim();
};

export const getLanguageDirection = (language) => {
  // Add RTL languages if needed in future
  return "ltr";
};

export const analytics = {
  trackEvent: (eventName, properties = {}) => {
    // Simple console logging for development
    // Replace with actual analytics service in production
    console.log("Analytics Event:", eventName, properties);

    // Store in localStorage for basic tracking (client-side only)
    try {
      if (typeof window !== "undefined") {
        const events = JSON.parse(
          localStorage.getItem("civicRightsAnalytics") || "[]"
        );
        events.push({
          event: eventName,
          properties,
          timestamp: new Date().toISOString(),
        });

        // Keep only last 100 events
        if (events.length > 100) {
          events.splice(0, events.length - 100);
        }

        localStorage.setItem("civicRightsAnalytics", JSON.stringify(events));
      }
    } catch (error) {
      console.error("Analytics storage error:", error);
    }
  },

  getAnalytics: () => {
    try {
      return JSON.parse(localStorage.getItem("civicRightsAnalytics") || "[]");
    } catch (error) {
      console.error("Analytics retrieval error:", error);
      return [];
    }
  },
};

export const storage = {
  setItem: (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.error("Storage error:", error);
      return false;
    }
  },

  getItem: (key, defaultValue = null) => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
      console.error("Storage retrieval error:", error);
      return defaultValue;
    }
  },

  removeItem: (key) => {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (error) {
      console.error("Storage removal error:", error);
      return false;
    }
  },
};

// Dynamic question selection utility
export const getRandomSampleQuestions = (language = 'english', count = 4) => {
  // Import the questions from knowledge base
  const { exampleQuestions } = require('@/data/knowledgeBase');
  
  const availableQuestions = exampleQuestions[language] || exampleQuestions.english;
  
  if (!availableQuestions || availableQuestions.length === 0) {
    return [];
  }
  
  // Shuffle the questions array and return the specified count
  const shuffled = [...availableQuestions].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, shuffled.length));
};

// Get dynamic questions with caching to avoid too frequent changes during the same session
export const getDynamicSampleQuestions = (language = 'english', count = 4) => {
  if (typeof window === 'undefined') {
    // Server-side rendering fallback
    return getRandomSampleQuestions(language, count);
  }
  
  const cacheKey = `dynamic_questions_${language}`;
  const cacheTimeout = 30 * 60 * 1000; // 30 minutes
  
  try {
    const cached = localStorage.getItem(cacheKey);
    if (cached) {
      const { questions, timestamp } = JSON.parse(cached);
      
      // Return cached questions if they're still fresh
      if (Date.now() - timestamp < cacheTimeout) {
        return questions;
      }
    }
    
    // Generate new random questions
    const newQuestions = getRandomSampleQuestions(language, count);
    
    // Cache the new questions with timestamp
    localStorage.setItem(cacheKey, JSON.stringify({
      questions: newQuestions,
      timestamp: Date.now()
    }));
    
    return newQuestions;
  } catch (error) {
    console.error('Error handling dynamic questions:', error);
    return getRandomSampleQuestions(language, count);
  }
};

// Force refresh of dynamic questions (for manual refresh)
export const refreshSampleQuestions = (language = 'english', count = 4) => {
  if (typeof window !== 'undefined') {
    const cacheKey = `dynamic_questions_${language}`;
    localStorage.removeItem(cacheKey);
  }
  return getDynamicSampleQuestions(language, count);
};
