"use client";

import { useState, useEffect, useRef } from "react";
import { Send, Loader2, History, X } from "lucide-react";
import { validateQuestion, sanitizeInput } from "@/lib/utils";
import { useLanguageContext } from "@/contexts/LanguageContext";

export const ChatInput = ({ onSendMessage, isLoading, language }) => {
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [searchHistory, setSearchHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);
  const historyRef = useRef(null);
  const { t } = useLanguageContext();

  // Load search history from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("civicRightsSearchHistory");
    if (saved) {
      try {
        setSearchHistory(JSON.parse(saved));
      } catch (error) {
        console.error("Error loading search history:", error);
      }
    }
  }, []);

  // Save search history to localStorage
  const saveSearchHistory = (newHistory) => {
    try {
      localStorage.setItem(
        "civicRightsSearchHistory",
        JSON.stringify(newHistory)
      );
      setSearchHistory(newHistory);
    } catch (error) {
      console.error("Error saving search history:", error);
    }
  };

  // Add question to search history
  const addToHistory = (question) => {
    const trimmed = question.trim();
    if (!trimmed) return;

    const newHistory = [
      trimmed,
      ...searchHistory.filter((item) => item !== trimmed),
    ].slice(0, 10); // Keep only last 10 searches

    saveSearchHistory(newHistory);
  };

  // Close history when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (historyRef.current && !historyRef.current.contains(event.target)) {
        setShowHistory(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (isLoading || isSubmitting) {
      console.log("ChatInput: Submission blocked - already processing");
      return;
    }

    const validation = validateQuestion(message);
    if (!validation.isValid) {
      setError(validation.error);
      return;
    }

    setIsSubmitting(true);

    const sanitizedMessage = sanitizeInput(validation.question);
    addToHistory(sanitizedMessage); // Add to search history
    onSendMessage(sanitizedMessage);
    setMessage("");
    setError("");
    setShowHistory(false);

    setTimeout(() => {
      setIsSubmitting(false);
    }, 500);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey && !isLoading && !isSubmitting) {
      e.preventDefault();
      e.stopPropagation();
      handleSubmit(e);
    }
  };

  const handleHistorySelect = (historyItem) => {
    setMessage(historyItem);
    setShowHistory(false);
    setError("");
  };

  const clearHistory = () => {
    setSearchHistory([]);
    localStorage.removeItem("civicRightsSearchHistory");
    setShowHistory(false);
  };

  const placeholderText = {
    english: t("chatPlaceholder"),
    hindi: t("chatPlaceholder"),
    marathi: t("chatPlaceholder"),
  };

  return (
    <div className="border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 p-4">
      <form onSubmit={handleSubmit} className="max-w-4xl mx-auto">
        <div className="relative">
          <div className="flex gap-3">
            <div className="flex-1 relative" ref={historyRef}>
              <div className="flex">
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  onFocus={() =>
                    searchHistory.length > 0 && setShowHistory(true)
                  }
                  placeholder={
                    isLoading
                      ? t("waitingForResponse")
                      : placeholderText[language] || placeholderText.english
                  }
                  className={`w-full p-3 border rounded-l-lg resize-none focus:outline-none focus:ring-2 focus:border-transparent transition-colors ${
                    isLoading || isSubmitting
                      ? "border-orange-300 dark:border-orange-600 bg-orange-50 dark:bg-orange-900/20 text-gray-600 dark:text-gray-400 cursor-not-allowed"
                      : "border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-blue-500"
                  } placeholder-gray-500 dark:placeholder-gray-400`}
                  rows={message.includes("\n") ? 3 : 1}
                  disabled={isLoading || isSubmitting}
                  maxLength={500}
                />

                {/* History Button */}
                <button
                  type="button"
                  onClick={() => setShowHistory(!showHistory)}
                  disabled={
                    isLoading || isSubmitting || searchHistory.length === 0
                  }
                  className={`px-3 border-t border-b border-r rounded-r-lg transition-colors ${
                    isLoading || isSubmitting || searchHistory.length === 0
                      ? "border-orange-300 dark:border-orange-600 bg-orange-50 dark:bg-orange-900/20 text-gray-400 cursor-not-allowed"
                      : showHistory
                      ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400"
                      : "border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-600"
                  }`}
                  title={t("searchHistory")}
                >
                  <History className="w-4 h-4" />
                </button>
              </div>

              {/* Search History Dropdown */}
              {showHistory && searchHistory.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-lg shadow-lg z-50 max-h-60 overflow-y-auto">
                  <div className="p-2 border-b border-gray-200 dark:border-gray-600 flex justify-between items-center">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      {t("searchHistory")}
                    </span>
                    <button
                      type="button"
                      onClick={clearHistory}
                      className="text-xs text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 flex items-center gap-1"
                    >
                      <X className="w-3 h-3" />
                      {t("clear")}
                    </button>
                  </div>
                  {searchHistory.map((item, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => handleHistorySelect(item)}
                      className="w-full text-left p-3 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-900 dark:text-gray-100 text-sm border-b border-gray-100 dark:border-gray-700 last:border-b-0"
                    >
                      <div className="truncate">{item}</div>
                    </button>
                  ))}
                </div>
              )}

              {error && (
                <div className="mt-2 text-sm text-red-600 dark:text-red-400">
                  {error}
                </div>
              )}

              <div className="mt-2 flex justify-between items-center text-xs">
                <span
                  className={
                    isLoading || isSubmitting
                      ? "text-orange-600 dark:text-orange-400 font-medium"
                      : "text-gray-500 dark:text-gray-400"
                  }
                >
                  {isLoading || isSubmitting
                    ? t("waitingForResponse")
                    : t("enterToSend")}
                </span>
                <span className="text-gray-500 dark:text-gray-400">
                  {message.length}/500
                </span>
              </div>
            </div>

            {/* Enhanced Send Button */}
            <button
              type="submit"
              disabled={isLoading || isSubmitting || !message.trim()}
              className={`px-6 py-3 rounded-xl font-medium text-white transition-all duration-200 flex items-center gap-2 shadow-lg min-w-[100px] justify-center ${
                isLoading || isSubmitting || !message.trim()
                  ? "bg-gray-400 dark:bg-gray-600 cursor-not-allowed shadow-none"
                  : "bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 hover:shadow-xl hover:scale-105 active:scale-95"
              }`}
            >
              {isLoading || isSubmitting ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <Send className="w-5 h-5" />
              )}
              <span className="hidden sm:inline font-semibold">
                {t("sendButton")}
              </span>
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};
