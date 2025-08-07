"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  MessageSquare,
  Plus,
  Trash2,
  Calendar,
  MoreHorizontal,
} from "lucide-react";
import { useState } from "react";
import { formatTimestamp } from "@/lib/utils";
import { useLanguageContext } from "@/contexts/LanguageContext";

export const ChatSessionSidebar = ({
  sessions,
  currentSession,
  onNewSession,
  onSwitchSession,
  onDeleteSession,
}) => {
  const [hoveredSession, setHoveredSession] = useState(null);
  const { t } = useLanguageContext();

  const formatSessionDate = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = (now - date) / (1000 * 60 * 60);

    if (diffInHours < 24) {
      return t("today");
    } else if (diffInHours < 48) {
      return t("yesterday");
    } else if (diffInHours < 168) {
      return `${Math.floor(diffInHours / 24)} ${t("daysAgo")}`;
    } else {
      return date.toLocaleDateString();
    }
  };

  const groupSessionsByDate = () => {
    const groups = {};
    sessions.forEach((session) => {
      const date = formatSessionDate(session.updatedAt);
      if (!groups[date]) groups[date] = [];
      groups[date].push(session);
    });
    return groups;
  };

  const sessionGroups = groupSessionsByDate();

  return (
    <div className="h-full bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <motion.button
          onClick={onNewSession}
          className="w-full flex items-center gap-3 px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <Plus className="w-4 h-4" />
          <span className="font-medium">{t("newChat")}</span>
        </motion.button>
      </div>

      {/* Sessions List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {Object.entries(sessionGroups).map(([dateGroup, groupSessions]) => (
          <div key={dateGroup}>
            <h3 className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
              {dateGroup}
            </h3>

            <div className="space-y-1">
              {groupSessions.map((session) => (
                <motion.div
                  key={session.id}
                  className={`group relative rounded-lg transition-all duration-200 ${
                    currentSession?.id === session.id
                      ? "bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800"
                      : "hover:bg-gray-50 dark:hover:bg-gray-700/50"
                  }`}
                  onMouseEnter={() => setHoveredSession(session.id)}
                  onMouseLeave={() => setHoveredSession(null)}
                  whileHover={{ scale: 1.01 }}
                >
                  <button
                    onClick={() => onSwitchSession(session.id)}
                    className="w-full text-left p-3 pr-10"
                  >
                    <div className="flex items-start gap-3">
                      <MessageSquare
                        className={`w-4 h-4 mt-0.5 flex-shrink-0 ${
                          currentSession?.id === session.id
                            ? "text-blue-600 dark:text-blue-400"
                            : "text-gray-400 dark:text-gray-500"
                        }`}
                      />

                      <div className="flex-1 min-w-0">
                        <h4
                          className={`text-sm font-medium truncate ${
                            currentSession?.id === session.id
                              ? "text-blue-900 dark:text-blue-100"
                              : "text-gray-900 dark:text-white"
                          }`}
                        >
                          {session.title}
                        </h4>

                        <div className="flex items-center gap-2 mt-1">
                          <span
                            className={`text-xs ${
                              currentSession?.id === session.id
                                ? "text-blue-600 dark:text-blue-400"
                                : "text-gray-500 dark:text-gray-400"
                            }`}
                          >
                            {session.messages.length} {t("messagesCount")}
                          </span>

                          <span
                            className={`text-xs ${
                              currentSession?.id === session.id
                                ? "text-blue-500 dark:text-blue-400"
                                : "text-gray-400 dark:text-gray-500"
                            }`}
                          >
                            {formatTimestamp(session.updatedAt)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </button>

                  {/* Delete Button */}
                  <AnimatePresence>
                    {hoveredSession === session.id && (
                      <motion.button
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        onClick={(e) => {
                          e.stopPropagation();
                          onDeleteSession(session.id);
                        }}
                        className="absolute right-2 top-3 p-1.5 rounded hover:bg-red-100 dark:hover:bg-red-900/20 text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition-colors"
                        title="Delete conversation"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </motion.button>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </div>
        ))}

        {sessions.length === 0 && (
          <div className="text-center py-8">
            <MessageSquare className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-3" />
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              {t("noConversations")}
            </p>
            <p className="text-gray-400 dark:text-gray-500 text-xs mt-1">
              {t("startNewChat")}
            </p>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-gray-200 dark:border-gray-700">
        <div className="text-xs text-gray-500 dark:text-gray-400 text-center">
          <p>💬 {t("appTitle")}</p>
          <p>{t("appSubtitle")}</p>
        </div>
      </div>
    </div>
  );
};
