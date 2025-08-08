"use client";

import { motion } from "framer-motion";
import { Languages } from "lucide-react";
import { useLanguageContext } from "@/contexts/LanguageContext";
import { languages } from "@/data/knowledgeBase";
import { useState } from "react";

export const LanguageToggle = () => {
  const { language, changeLanguage } = useLanguageContext();
  const [isHovered, setIsHovered] = useState(false);

  const handleLanguageChange = (e) => {
    changeLanguage(e.target.value);
  };

  return (
    <motion.div
      className="flex items-center gap-2 relative group"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Shimmer effect background */}
      <div className="absolute inset-0 -m-1 bg-gradient-to-r from-transparent via-blue-200/20 dark:via-purple-300/20 to-transparent rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-shimmer" 
           style={{
             background: 'linear-gradient(90deg, transparent, rgba(59, 130, 246, 0.1) 50%, transparent)',
             animation: isHovered ? 'shimmer 1.5s ease-in-out infinite' : 'none'
           }} />
      
      {/* Language icon with enhanced styling */}
      <motion.div
        whileHover={{ scale: 1.1, rotate: 5 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: "spring", stiffness: 400, damping: 17 }}
        className="relative z-10"
      >
        <Languages className="w-5 h-5 text-blue-600 dark:text-blue-400 group-hover:text-blue-700 dark:group-hover:text-blue-300 transition-colors duration-200 drop-shadow-sm" />
      </motion.div>
      
      {/* Enhanced select with shimmer border */}
      <motion.select
        value={language}
        onChange={handleLanguageChange}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="relative z-10 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 hover:border-blue-400 dark:hover:border-blue-500 hover:shadow-md dark:hover:shadow-blue-500/10 cursor-pointer text-gray-700 dark:text-gray-300 hover:text-blue-700 dark:hover:text-blue-300"
      >
        {Object.entries(languages).map(([key, lang]) => (
          <option key={key} value={key} className="bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300">
            {lang.nativeName}
          </option>
        ))}
      </motion.select>
      
      {/* Additional shimmer overlay for select */}
      <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-transparent via-blue-100/30 dark:via-purple-200/20 to-transparent rounded-r-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      
      <style jsx>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          50% { transform: translateX(100%); }
          100% { transform: translateX(100%); }
        }
        
        .animate-shimmer {
          animation: shimmer 2s ease-in-out infinite;
        }
        
        /* Enhanced focus styles for accessibility */
        select:focus {
          box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.3);
        }
        
        /* Dark mode specific styles */
        .dark select:focus {
          box-shadow: 0 0 0 3px rgba(147, 51, 234, 0.3);
        }
        
        /* Smooth transitions for option elements */
        option {
          transition: background-color 0.2s ease;
        }
        
        /* Custom scrollbar for select dropdown */
        select::-webkit-scrollbar {
          width: 6px;
        }
        
        select::-webkit-scrollbar-track {
          background: #f1f1f1;
          border-radius: 3px;
        }
        
        .dark select::-webkit-scrollbar-track {
          background: #374151;
        }
        
        select::-webkit-scrollbar-thumb {
          background: #c1c1c1;
          border-radius: 3px;
        }
        
        .dark select::-webkit-scrollbar-thumb {
          background: #6b7280;
        }
        
        select::-webkit-scrollbar-thumb:hover {
          background: #a1a1a1;
        }
        
        .dark select::-webkit-scrollbar-thumb:hover {
          background: #9ca3af;
        }
      `}</style>
    </motion.div>
  );
};
