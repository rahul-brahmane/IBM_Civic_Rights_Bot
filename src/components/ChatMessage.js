"use client";

import { motion } from "framer-motion";
import { User, Bot, Copy, Trash2 } from "lucide-react";
import { useTypingEffect } from "@/hooks";
import { useLanguageContext } from "@/contexts/LanguageContext";
import { formatTimestamp } from "@/lib/utils";

export const ChatMessage = ({ message, onDelete, isHistorical = false }) => {
  const { t } = useLanguageContext();
  const { displayText, isTyping } = useTypingEffect(
    message.type === "bot" && !isHistorical ? message.content : "",
    30
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message.content);
      // You could add a toast notification here
    } catch (error) {
      console.error("Failed to copy text:", error);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`flex gap-3 p-4 ${
        message.type === "user"
          ? "bg-blue-50 dark:bg-blue-900/30 border-l-4 border-blue-500 shadow-sm"
          : "bg-gray-50 dark:bg-gray-800/50"
      }`}
    >
      {/* Avatar */}
      <div
        className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
          message.type === "user"
            ? "bg-blue-600 text-white"
            : "bg-purple-600 text-white"
        }`}
      >
        {message.type === "user" ? (
          <User className="w-4 h-4" />
        ) : (
          <Bot className="w-4 h-4" />
        )}
      </div>

      {/* Message Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-1">
          <span className="text-sm font-medium text-gray-900 dark:text-white">
            {message.type === "user" ? t("you") : t("assistant")}
          </span>
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-500 dark:text-gray-400">
              {formatTimestamp(message.timestamp)}
            </span>
            <button
              onClick={handleCopy}
              className="p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
              title={t("copyMessage")}
            >
              <Copy className="w-3 h-3 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300" />
            </button>
            {onDelete && (
              <button
                onClick={() => onDelete(message.id)}
                className="p-1 rounded hover:bg-red-100 dark:hover:bg-red-900/20 transition-colors"
                title={t("deleteMessage")}
              >
                <Trash2 className="w-3 h-3 text-red-500 hover:text-red-700" />
              </button>
            )}
          </div>
        </div>

        <div className="prose prose-sm max-w-none dark:prose-invert">
          {message.type === "bot" ? (
            <div className="whitespace-pre-wrap">
              {isHistorical ? message.content : displayText}
              {!isHistorical && isTyping && (
                <motion.span
                  animate={{ opacity: [1, 0] }}
                  transition={{ duration: 0.5, repeat: Infinity }}
                  className="inline-block w-2 h-4 bg-purple-600 ml-1"
                />
              )}
            </div>
          ) : (
            <p className="text-gray-900 dark:text-gray-100 whitespace-pre-wrap font-medium">
              {message.content}
            </p>
          )}
        </div>

        {message.error && (
          <div className="mt-2 p-2 bg-red-100 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded text-sm text-red-700 dark:text-red-400">
            {message.error}
          </div>
        )}

        {message.notice && (
          <div className="mt-2 p-2 bg-blue-100 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded text-sm text-blue-700 dark:text-blue-400">
            ℹ️ {message.notice}
          </div>
        )}
      </div>
    </motion.div>
  );
};
