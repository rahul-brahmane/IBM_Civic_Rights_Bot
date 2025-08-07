'use client';

import { useState, useRef, useEffect } from 'react';
import { Send, History, X } from 'lucide-react';
import { useLanguageContext } from '@/contexts/LanguageContext';
import { validateQuestion, sanitizeInput, storage } from '@/lib/utils';

export const ChatInput = ({ onSendMessage, disabled = false }) => {
  const [message, setMessage] = useState('');
  const [isValid, setIsValid] = useState(true);
  const [validationError, setValidationError] = useState('');
  const [searchHistory, setSearchHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);
  const textareaRef = useRef(null);
  const historyRef = useRef(null);
  const { t, currentLanguage } = useLanguageContext();

  // Load search history on component mount
  useEffect(() => {
    const savedHistory = storage.getItem('chatSearchHistory', []);
    setSearchHistory(savedHistory);
  }, []);

  // Close history dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (historyRef.current && !historyRef.current.contains(event.target)) {
        setShowHistory(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const validation = validateQuestion(message);
    if (!validation.isValid) {
      setIsValid(false);
      setValidationError(validation.error);
      return;
    }

    const sanitizedMessage = sanitizeInput(validation.question);
    
    // Add to search history
    const updatedHistory = [sanitizedMessage, ...searchHistory.filter(item => item !== sanitizedMessage)].slice(0, 10);
    setSearchHistory(updatedHistory);
    storage.setItem('chatSearchHistory', updatedHistory);

    onSendMessage(sanitizedMessage);
    setMessage('');
    setIsValid(true);
    setValidationError('');
    setShowHistory(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const handleInputChange = (e) => {
    setMessage(e.target.value);
    if (!isValid) {
      setIsValid(true);
      setValidationError('');
    }
  };

  const selectFromHistory = (historicalMessage) => {
    setMessage(historicalMessage);
    setShowHistory(false);
    textareaRef.current?.focus();
  };

  const clearHistory = () => {
    setSearchHistory([]);
    storage.removeItem('chatSearchHistory');
    setShowHistory(false);
  };

  const placeholderText = {
    english: t('chatPlaceholder'),
    hindi: t('chatPlaceholder'),
    marathi: t('chatPlaceholder')
  };

  return (
    <div className="border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 p-4">
      <form onSubmit={handleSubmit} className="max-w-4xl mx-auto">
        <div className="relative">
          <div className="flex gap-3">
            <div className="flex-1 relative" ref={historyRef}>
              <div className="flex">
                <textarea
                  ref={textareaRef}
                  value={message}
                  onChange={handleInputChange}
                  onKeyPress={handleKeyPress}
                  placeholder={placeholderText[currentLanguage] || t('chatPlaceholder')}
                  className={`flex-1 resize-none border rounded-l-xl px-4 py-3 focus:outline-none focus:ring-2 transition-colors min-h-[50px] max-h-32 ${
                    isValid
                      ? 'border-gray-300 dark:border-gray-600 focus:ring-blue-500 dark:focus:ring-blue-400'
                      : 'border-red-300 dark:border-red-600 focus:ring-red-500 dark:focus:ring-red-400'
                  } bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400`}
                  disabled={disabled}
                  rows={1}
                  style={{
                    resize: 'none',
                    overflow: 'hidden'
                  }}
                  onInput={(e) => {
                    e.target.style.height = 'auto';
                    e.target.style.height = Math.min(e.target.scrollHeight, 128) + 'px';
                  }}
                />
                
                {searchHistory.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setShowHistory(!showHistory)}
                    className="px-3 border-t border-b border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
                    title={t('searchHistory') || 'Search History'}
                  >
                    <History className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                  </button>
                )}
              </div>

              {/* Search History Dropdown */}
              {showHistory && searchHistory.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg z-50 max-h-60 overflow-y-auto">
                  <div className="p-2 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      {t('searchHistory') || 'Search History'}
                    </span>
                    <button
                      onClick={clearHistory}
                      className="text-xs text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-200 flex items-center gap-1"
                    >
                      <X className="w-3 h-3" />
                      {t('clearHistory') || 'Clear'}
                    </button>
                  </div>
                  <div className="py-1">
                    {searchHistory.map((item, index) => (
                      <button
                        key={index}
                        onClick={() => selectFromHistory(item)}
                        className="w-full text-left px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-sm text-gray-700 dark:text-gray-300"
                      >
                        <div className="truncate">{item}</div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <button
              type="submit"
              disabled={disabled || !message.trim()}
              className={`px-6 py-3 rounded-r-xl font-medium transition-all duration-200 flex items-center justify-center min-w-[80px] ${
                disabled || !message.trim()
                  ? 'bg-gray-300 dark:bg-gray-600 text-gray-500 dark:text-gray-400 cursor-not-allowed'
                  : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transform hover:scale-105'
              }`}
            >
              {disabled ? (
                <div className="w-5 h-5 border-2 border-gray-400 border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <>
                  <Send className="w-5 h-5 mr-2" />
                  {t('send')}
                </>
              )}
            </button>
          </div>

          {!isValid && validationError && (
            <p className="text-red-600 dark:text-red-400 text-sm mt-2">
              {validationError}
            </p>
          )}
        </div>
      </form>
    </div>
  );
};
