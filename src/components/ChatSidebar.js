"use client";

import { motion } from "framer-motion";
import { MessageCircle, Trash2, Download } from "lucide-react";
import { exampleQuestions } from "@/data/knowledgeBase";
import { useLanguage, useChatHistory } from "@/hooks";

export const ChatSidebar = ({ onQuestionSelect, className = "" }) => {
  const { language } = useLanguage();
  const { chatHistory, clearHistory } = useChatHistory();

  const questions = exampleQuestions[language] || exampleQuestions.english;

  const handleExport = () => {
    const chatData = JSON.stringify(chatHistory, null, 2);
    const blob = new Blob([chatData], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `civic-rights-chat-${
      new Date().toISOString().split("T")[0]
    }.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <motion.div
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.3 }}
      className={`bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 ${className}`}
    >
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-2 mb-4">
          <MessageCircle className="w-5 h-5 text-blue-600" />
          <h3 className="font-semibold text-gray-900 dark:text-white">
            Example Questions
          </h3>
        </div>

        <div className="space-y-2">
          {questions.map((question, index) => (
            <motion.button
              key={index}
              onClick={() => onQuestionSelect(question)}
              className="w-full text-left p-3 rounded-lg bg-gray-50 dark:bg-gray-700 hover:bg-blue-50 dark:hover:bg-blue-900/20 text-sm text-gray-700 dark:text-gray-300 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {question}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Chat History Controls */}
      {chatHistory.length > 0 && (
        <div className="p-4">
          <h4 className="font-medium text-gray-900 dark:text-white mb-3">
            Chat History ({chatHistory.length} messages)
          </h4>

          <div className="space-y-2">
            <button
              onClick={handleExport}
              className="flex items-center gap-2 w-full p-2 text-sm text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
            >
              <Download className="w-4 h-4" />
              Export Chat
            </button>

            <button
              onClick={clearHistory}
              className="flex items-center gap-2 w-full p-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
            >
              <Trash2 className="w-4 h-4" />
              Clear History
            </button>
          </div>
        </div>
      )}

      {/* Legal Disclaimer */}
      <div className="p-4 border-t border-gray-200 dark:border-gray-700">
        <div className="text-xs text-gray-600 dark:text-gray-400 space-y-2">
          <p className="font-medium">⚖️ Legal Disclaimer:</p>
          <p>
            This tool provides general information only. For specific legal
            advice, consult a qualified lawyer.
          </p>
        </div>
      </div>
    </motion.div>
  );
};
