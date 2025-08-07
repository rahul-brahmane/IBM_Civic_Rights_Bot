"use client";

import { motion } from "framer-motion";
import { Languages } from "lucide-react";
import { useLanguageContext } from "@/contexts/LanguageContext";
import { languages } from "@/data/knowledgeBase";

export const LanguageToggle = () => {
  const { language, changeLanguage } = useLanguageContext();

  const handleLanguageChange = (e) => {
    changeLanguage(e.target.value);
  };

  return (
    <motion.div
      className="flex items-center gap-2"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Languages className="w-5 h-5 text-blue-600 dark:text-blue-400" />
      <select
        value={language}
        onChange={handleLanguageChange}
        className="bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
      >
        {Object.entries(languages).map(([key, lang]) => (
          <option key={key} value={key}>
            {lang.nativeName}
          </option>
        ))}
      </select>
    </motion.div>
  );
};
