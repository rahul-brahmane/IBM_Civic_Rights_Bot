"use client";

import { useState, useEffect } from "react";
import { storage } from "@/lib/utils";
import { translations } from "@/data/translations";

export const useTheme = () => {
  const [theme, setTheme] = useState("light");
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    // Set client-side flag
    setIsClient(true);

    // Check for saved theme or default to light
    const savedTheme = storage.getItem("civicRightsTheme", "light");
    console.log("Theme hook initialized, saved theme:", savedTheme);
    setTheme(savedTheme);

    // Apply theme to document
    document.documentElement.classList.toggle("dark", savedTheme === "dark");
  }, []);

  const toggleTheme = () => {
    if (!isClient) return;

    const newTheme = theme === "light" ? "dark" : "light";
    console.log("Toggling theme from", theme, "to", newTheme);
    setTheme(newTheme);
    storage.setItem("civicRightsTheme", newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
  };

  return { theme, toggleTheme, isClient };
};

export const useLanguage = () => {
  const [language, setLanguage] = useState("english");

  useEffect(() => {
    const savedLanguage = storage.getItem("civicRightsLanguage", "english");
    setLanguage(savedLanguage);
  }, []);

  const changeLanguage = (newLanguage) => {
    setLanguage(newLanguage);
    storage.setItem("civicRightsLanguage", newLanguage);
  };

  return { language, changeLanguage };
};

export const useTranslation = () => {
  const { language } = useLanguage();

  const t = (key) => {
    const keys = key.split(".");
    let translation = translations[language] || translations.english;

    for (const k of keys) {
      translation = translation?.[k];
      if (!translation) break;
    }

    return translation || key;
  };

  return { t, language };
};

export const useChatHistory = () => {
  const [chatHistory, setChatHistory] = useState([]);

  useEffect(() => {
    const savedHistory = storage.getItem("civicRightsChatHistory", []);
    setChatHistory(savedHistory);
  }, []);

  const addMessage = (message) => {
    const newHistory = [...chatHistory, message];
    setChatHistory(newHistory);
    storage.setItem("civicRightsChatHistory", newHistory);
  };

  const clearHistory = () => {
    setChatHistory([]);
    storage.removeItem("civicRightsChatHistory");
  };

  const removeMessage = (messageId) => {
    const newHistory = chatHistory.filter((msg) => msg.id !== messageId);
    setChatHistory(newHistory);
    storage.setItem("civicRightsChatHistory", newHistory);
  };

  return {
    chatHistory,
    addMessage,
    clearHistory,
    removeMessage,
  };
};

// New chat sessions management for ChatGPT-style interface
export const useChatSessions = () => {
  const [sessions, setSessions] = useState([]);
  const [currentSession, setCurrentSession] = useState(null);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    if (!isInitialized) {
      const savedSessions = storage.getItem("civicRightsChatSessions", []);
      console.log(
        "🏁 Initializing chat sessions, found",
        savedSessions.length,
        "saved sessions"
      );

      if (savedSessions.length > 0) {
        setSessions(savedSessions);
        setCurrentSession(savedSessions[0]);
        console.log(
          "📱 Loaded most recent session:",
          savedSessions[0].id,
          "with",
          savedSessions[0].messages.length,
          "messages"
        );
      } else {
        // Create initial session
        const initialSession = {
          id: `session_${Date.now()}_${Math.random()
            .toString(36)
            .substr(2, 9)}`,
          title: "New Chat",
          messages: [],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        console.log("🆕 Creating initial session:", initialSession.id);
        setSessions([initialSession]);
        setCurrentSession(initialSession);
        storage.setItem("civicRightsChatSessions", [initialSession]);
      }

      setIsInitialized(true);
    }
  }, [isInitialized]);

  const createNewSession = () => {
    const newSession = {
      id: `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      title: "New Chat",
      messages: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    console.log("🆕 Creating new chat session:", newSession.id);
    const newSessions = [newSession, ...sessions];
    setSessions(newSessions);
    setCurrentSession(newSession);
    storage.setItem("civicRightsChatSessions", newSessions);

    return newSession;
  };

  const addMessageToSession = (message) => {
    if (!currentSession) return;

    console.log(
      "Adding message to session:",
      currentSession.id,
      "Message type:",
      message.type,
      "Content length:",
      message.content.length
    );

    const updatedSession = {
      ...currentSession,
      messages: [...currentSession.messages, message],
      updatedAt: new Date().toISOString(),
      // Auto-generate title from first user message
      title:
        currentSession.messages.length === 0 && message.type === "user"
          ? message.content.substring(0, 50) +
            (message.content.length > 50 ? "..." : "")
          : currentSession.title,
    };

    console.log(
      "Updated session now has",
      updatedSession.messages.length,
      "messages"
    );

    const updatedSessions = sessions.map((session) =>
      session.id === currentSession.id ? updatedSession : session
    );

    setSessions(updatedSessions);
    setCurrentSession(updatedSession);
    storage.setItem("civicRightsChatSessions", updatedSessions);
  };

  const switchToSession = (sessionId) => {
    const session = sessions.find((s) => s.id === sessionId);
    if (session) {
      setCurrentSession(session);
    }
  };

  const deleteSession = (sessionId) => {
    const updatedSessions = sessions.filter((s) => s.id !== sessionId);
    setSessions(updatedSessions);
    storage.setItem("civicRightsChatSessions", updatedSessions);

    // If we deleted the current session, create a new one or switch to another
    if (currentSession?.id === sessionId) {
      if (updatedSessions.length > 0) {
        setCurrentSession(updatedSessions[0]);
      } else {
        createNewSession();
      }
    }
  };

  const clearAllSessions = () => {
    setSessions([]);
    storage.removeItem("civicRightsChatSessions");
    createNewSession();
  };

  return {
    sessions,
    currentSession,
    createNewSession,
    addMessageToSession,
    switchToSession,
    deleteSession,
    clearAllSessions,
    currentMessages: currentSession?.messages || [],
  };
};

export const useLocalStorage = (key, initialValue) => {
  const [storedValue, setStoredValue] = useState(initialValue);

  useEffect(() => {
    try {
      const item = storage.getItem(key, initialValue);
      setStoredValue(item);
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error);
      setStoredValue(initialValue);
    }
  }, [key, initialValue]);

  const setValue = (value) => {
    try {
      setStoredValue(value);
      storage.setItem(key, value);
    } catch (error) {
      console.error(`Error setting localStorage key "${key}":`, error);
    }
  };

  return [storedValue, setValue];
};

export const useTypingEffect = (text, speed = 50) => {
  const [displayText, setDisplayText] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    if (!text) {
      setDisplayText("");
      return;
    }

    setIsTyping(true);
    setDisplayText("");

    let index = 0;
    const timer = setInterval(() => {
      if (index < text.length) {
        setDisplayText(text.slice(0, index + 1));
        index++;
      } else {
        setIsTyping(false);
        clearInterval(timer);
      }
    }, speed);

    return () => {
      clearInterval(timer);
      setIsTyping(false);
    };
  }, [text, speed]);

  return { displayText, isTyping };
};

// Custom hook for dynamic sample questions
export const useDynamicSampleQuestions = (language = 'english', count = 4) => {
  const [questions, setQuestions] = useState([]);
  const [lastRefresh, setLastRefresh] = useState(Date.now());

  const getRandomQuestions = (lang, num) => {
    try {
      // Import questions from knowledge base
      const { exampleQuestions } = require('@/data/knowledgeBase');
      const availableQuestions = exampleQuestions[lang] || exampleQuestions.english || [];
      
      if (availableQuestions.length === 0) {
        return [];
      }
      
      // Shuffle and select random questions
      const shuffled = [...availableQuestions].sort(() => Math.random() - 0.5);
      return shuffled.slice(0, Math.min(num, shuffled.length));
    } catch (error) {
      console.error('Error loading dynamic questions:', error);
      return [];
    }
  };

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const cacheKey = `dynamic_questions_${language}`;
    const cacheTimeout = 5 * 60 * 1000; // 5 minutes for more frequent changes

    try {
      const cached = storage.getItem(cacheKey);
      let shouldGenerateNew = true;

      if (cached && cached.questions && cached.timestamp) {
        // Use cached questions if they're still fresh
        if (Date.now() - cached.timestamp < cacheTimeout) {
          setQuestions(cached.questions);
          shouldGenerateNew = false;
        }
      }

      if (shouldGenerateNew) {
        const newQuestions = getRandomQuestions(language, count);
        setQuestions(newQuestions);
        
        // Cache the new questions
        storage.setItem(cacheKey, {
          questions: newQuestions,
          timestamp: Date.now()
        });
      }
    } catch (error) {
      console.error('Error handling dynamic questions cache:', error);
      const fallbackQuestions = getRandomQuestions(language, count);
      setQuestions(fallbackQuestions);
    }
  }, [language, count, lastRefresh]);

  const refreshQuestions = () => {
    if (typeof window !== 'undefined') {
      const cacheKey = `dynamic_questions_${language}`;
      storage.removeItem(cacheKey);
    }
    setLastRefresh(Date.now());
  };

  return { questions, refreshQuestions };
};
