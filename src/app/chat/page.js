"use client";

import { useState, useRef, useEffect } from "react";
import { AlertTriangle, Menu, X, Plus } from "lucide-react";
import {
  ChatMessage,
  ChatInput,
  TypingIndicator,
  LoadingSpinner,
} from "@/components";
import { useLanguage, useDynamicSampleQuestions } from "@/hooks";
import { useLanguageContext } from "@/contexts/LanguageContext";
import { generateChatId, analytics, detectLanguage } from "@/lib/utils";
import { languages } from "@/data/knowledgeBase";

export default function ChatPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isTyping, setIsTyping] = useState(false);
  const [newMessageIds, setNewMessageIds] = useState(new Set());
  const isProcessingRef = useRef(false); // Immediate protection against rapid clicks

  const { language } = useLanguage();
  const { t } = useLanguageContext();
  const { questions: sampleQuestions, refreshQuestions } = useDynamicSampleQuestions(language);
  // Simple messages state that persists across interactions
  const [messages, setMessages] = useState([]);
  const [isInitialized, setIsInitialized] = useState(false);

  // Initialize messages from localStorage on component mount
  useEffect(() => {
    if (!isInitialized) {
      const savedMessages = JSON.parse(
        localStorage.getItem("civicRightsChatMessages") || "[]"
      );
      console.log("🏁 Loading saved messages:", savedMessages.length);
      setMessages(savedMessages);
      setIsInitialized(true);
    }
  }, [isInitialized]);

  // Save messages to localStorage whenever messages change
  useEffect(() => {
    if (isInitialized) {
      localStorage.setItem("civicRightsChatMessages", JSON.stringify(messages));
      console.log("💾 Saved", messages.length, "messages to localStorage");
    }
  }, [messages, isInitialized]);

  const messagesEndRef = useRef(null);
  const messagesContainerRef = useRef(null);

  // Removed all auto-scroll functionality - user controls scrolling
  // No useEffect for auto-scrolling

  const handleSendMessage = async (question) => {
    // Immediate protection against rapid clicks using ref
    if (isLoading || isProcessingRef.current) {
      console.log("Message blocked: already processing a request");
      return;
    }

    // Set immediate flag to prevent race conditions
    isProcessingRef.current = true;

    // Auto-detect language from the question
    const detectedLanguage = detectLanguage(question);
    const selectedLanguage = ["English", "Hindi", "Marathi"].includes(
      detectedLanguage
    )
      ? detectedLanguage
      : languages[language]?.name || "English";

    const userMessage = {
      id: generateChatId(),
      type: "user",
      content: question,
      timestamp: new Date().toISOString(),
      language: selectedLanguage,
    };

    // Add user message immediately and make it visible
    console.log(
      "➕ Adding user message:",
      userMessage.content.substring(0, 30),
      "..."
    );
    setMessages((prev) => [...prev, userMessage]);
    setNewMessageIds((prev) => {
      const newSet = new Set([...prev, userMessage.id]);
      console.log(
        "Added user message ID to newMessageIds:",
        userMessage.id,
        "Total IDs:",
        newSet.size
      );
      return newSet;
    });

    // Set loading state to prevent new questions
    setIsLoading(true);
    setIsTyping(true);
    setError(null);
    console.log("Request started, isLoading set to true");

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          question,
          language: selectedLanguage,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to get response");
      }

      const botMessage = {
        id: generateChatId(),
        type: "bot",
        content: data.response,
        timestamp: data.timestamp,
        language: selectedLanguage,
        fallback: data.fallback,
        notice: data.notice,
      };

      // Complete the response immediately
      console.log(
        "✅ Adding bot response:",
        data.response.substring(0, 30),
        "..."
      );
      setIsTyping(false);
      setMessages((prev) => [...prev, botMessage]);
      setNewMessageIds((prev) => {
        const newSet = new Set([...prev, botMessage.id]);
        console.log(
          "Added bot message ID to newMessageIds:",
          botMessage.id,
          "Total IDs:",
          newSet.size
        );
        return newSet;
      });
      setIsLoading(false); // Allow new questions only after response is complete
      isProcessingRef.current = false; // Reset immediate protection flag
      console.log("Response completed, isLoading set to false");

      analytics.trackEvent("chat_response_received", {
        language: selectedLanguage,
        questionLength: question.length,
        responseLength: data.response.length,
      });
    } catch (error) {
      console.error("Chat error:", error);
      setIsTyping(false);
      setIsLoading(false);
      isProcessingRef.current = false; // Reset immediate protection flag
      setError(error.message);
      console.log("Error occurred, isLoading set to false");

      const errorMessage = {
        id: generateChatId(),
        type: "bot",
        content:
          "Sorry, I encountered an error. Please try again or contact legal aid services for immediate assistance.",
        error: error.message,
        timestamp: new Date().toISOString(),
        language: selectedLanguage,
      };

      setMessages((prev) => [...prev, errorMessage]);
      setNewMessageIds((prev) => new Set([...prev, errorMessage.id]));

      analytics.trackEvent("chat_error", {
        error: error.message,
        language: selectedLanguage,
      });
    }
  };

  const handleRetry = () => {
    if (isLoading || isProcessingRef.current) return; // Prevent retry if already loading
    setError(null);
    const lastUserMessage = [...messages]
      .reverse()
      .find((msg) => msg.type === "user");
    if (lastUserMessage) {
      handleSendMessage(lastUserMessage.content);
    }
  };

  const handleNewChat = () => {
    setMessages([]);
    setNewMessageIds(new Set());
    setError(null);
    localStorage.removeItem("civicRightsChatMessages");
  };

  return (
    <div className="h-screen flex bg-gray-50 dark:bg-gray-900">
      {/* Main Chat Area - Full width without sidebar */}
      <div className="flex-1 flex flex-col">
        {/* Remove sidebar complexity for now */}
        {/* Chat Header */}
        <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 p-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              {/* New Chat Button */}
              <button
                onClick={handleNewChat}
                className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900/30 hover:bg-blue-200 dark:hover:bg-blue-900/50 transition-colors"
                title={t("newChat")}
              >
                <Plus className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              </button>

              <div>
                <h1 className="text-xl font-semibold text-gray-900 dark:text-white">
                  {t("chatTitle")}
                </h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {t("chatSubtitle")}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto" ref={messagesContainerRef}>
          {messages.length === 0 ? (
            <div className="h-full flex items-center justify-center p-8">
              <div className="text-center max-w-lg">
                <div className="bg-gradient-to-br from-blue-500 to-purple-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <div className="text-3xl">⚖️</div>
                </div>

                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                  {t("welcomeTitle")}
                </h2>

                <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                  {t("welcomeMessage")}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-md mx-auto">
                  {(sampleQuestions || []).map((question, index) => (
                    <button
                      key={index}
                      onClick={() =>
                        !(isLoading || isProcessingRef.current) &&
                        handleSendMessage(question)
                      }
                      disabled={isLoading || isProcessingRef.current}
                      className={`p-3 text-sm border rounded-lg transition-colors text-left ${
                        isLoading || isProcessingRef.current
                          ? "bg-gray-100 dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-400 dark:text-gray-500 cursor-not-allowed"
                          : "bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700"
                      }`}
                    >
                      {question}
                    </button>
                  ))}
                </div>
                
                {/* Dynamic questions refresh button */}
                <div className="mt-4 text-center">
                  <button
                    onClick={refreshQuestions}
                    disabled={isLoading || isProcessingRef.current}
                    className={`inline-flex items-center gap-2 px-4 py-2 text-sm rounded-lg transition-colors ${
                      isLoading || isProcessingRef.current
                        ? "bg-gray-100 dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-400 dark:text-gray-500 cursor-not-allowed"
                        : "bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30 border border-blue-200 dark:border-blue-800"
                    }`}
                  >
                    <Plus className="w-4 h-4" />
                    {t("refreshQuestions")}
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-0">
              {console.log(
                "Rendering messages:",
                messages.length,
                "messages"
              ) || ""}
              {messages.map((message) => (
                <ChatMessage
                  key={message.id}
                  message={message}
                  isHistorical={!newMessageIds.has(message.id)}
                />
              ))}

              {isTyping && <TypingIndicator />}

              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        {/* Error Display */}
        {error && (
          <div className="mx-4 mb-4 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg flex items-center justify-between">
            <div className="flex items-center gap-3">
              <AlertTriangle className="w-5 h-5 text-red-500" />
              <div>
                <p className="text-red-700 dark:text-red-400 font-medium">
                  {t("errorTitle")}
                </p>
                <p className="text-red-600 dark:text-red-500 text-sm">
                  {error}
                </p>
              </div>
            </div>

            <button
              onClick={handleRetry}
              disabled={isLoading}
              className={`px-3 py-1 rounded transition-colors text-sm ${
                isLoading
                  ? "bg-gray-400 text-gray-200 cursor-not-allowed"
                  : "bg-red-600 text-white hover:bg-red-700"
              }`}
            >
              {t("retry")}
            </button>
          </div>
        )}

        {/* Chat Input */}
        <ChatInput
          onSendMessage={handleSendMessage}
          isLoading={isLoading}
          language={language}
        />
      </div>
    </div>
  );
}
