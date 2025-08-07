'use client';

import { Scale, Heart, Globe } from 'lucide-react';
import Link from 'next/link';
import { useLanguageContext } from '@/contexts/LanguageContext';

export const Footer = () => {
  const { t } = useLanguageContext();

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg">
                <Scale className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                  Civic Rights FAQ
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  SDG 16 Initiative
                </p>
              </div>
            </div>
            <p className="text-gray-600 dark:text-gray-400 text-sm max-w-sm">
              Empowering Indian citizens with knowledge about their civic rights and legal protections 
              through AI-powered assistance.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Quick Links
            </h4>
            <nav className="space-y-2">
              <Link 
                href="/" 
                className="block text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                Home
              </Link>
              <Link 
                href="/chat" 
                className="block text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                Chat Assistant
              </Link>
              <Link 
                href="/about" 
                className="block text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                About SDG 16
              </Link>
              <Link 
                href="/admin" 
                className="block text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                Admin Dashboard
              </Link>
            </nav>
          </div>

          {/* Legal & Support */}
          <div>
            <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Legal & Support
            </h4>
            <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <p>
                <strong>Disclaimer:</strong> This chatbot provides general information only 
                and is not a substitute for professional legal advice.
              </p>
              <p>
                For specific legal matters, please consult with a qualified lawyer.
              </p>
              <div className="flex items-center gap-2 mt-3">
                <Globe className="w-4 h-4" />
                <span>Available in English, Hindi & Marathi</span>
              </div>
            </div>
          </div>
        </div>

        {/* SDG 16 Banner */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-6 mb-6">
          <div className="flex items-center justify-center text-center">
            <div className="text-white">
              <h3 className="text-xl font-bold mb-2">
                Supporting SDG 16
              </h3>
              <p className="text-blue-100">
                Peace, Justice and Strong Institutions
              </p>
              <p className="text-blue-200 text-sm mt-2">
                Promoting peaceful and inclusive societies, providing access to justice for all, 
                and building effective, accountable institutions.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400 text-sm mb-4 md:mb-0">
              <span>© {currentYear} Civic Rights FAQ Bot.</span>
              <span>Built with</span>
              <Heart className="w-4 h-4 text-red-500" />
              <span>for SDG 16.</span>
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Powered by Google Gemini AI
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
