"use client";

import { motion } from "framer-motion";
import { Heart, Globe, Scale, Github } from "lucide-react";

export const Footer = () => {
  return (
    <motion.footer
      className="bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 py-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8">
          {/* SDG Information */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Scale className="w-6 h-6 text-blue-600" />
              <h3 className="font-semibold text-gray-900 dark:text-white">
                SDG 16 Initiative
              </h3>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Built for SDG 16 – Peace, Justice and Strong Institutions.
              Empowering citizens with knowledge of their civic rights.
            </p>
            <div className="flex items-center space-x-2 text-blue-600 dark:text-blue-400">
              <Globe className="w-4 h-4" />
              <span className="text-sm">
                Supporting UN Sustainable Development Goals
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-gray-900 dark:text-white">
              Quick Access
            </h3>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <li>
                <a
                  href="tel:100"
                  className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  Emergency: 100
                </a>
              </li>
              <li>
                <a
                  href="tel:181"
                  className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  Women Helpline: 181
                </a>
              </li>
              <li>
                <a
                  href="tel:1098"
                  className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  Child Helpline: 1098
                </a>
              </li>
              <li>
                <a
                  href="https://rtionline.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  RTI Online Portal
                </a>
              </li>
            </ul>
          </div>

          {/* Legal Disclaimer */}
          <div className="space-y-4">
            <h3 className="font-semibold text-gray-900 dark:text-white">
              Important Notice
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              This is an informational tool. For specific legal advice, please
              consult a qualified lawyer or legal expert.
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Information is based on Indian laws and may vary by state.
            </p>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
              <span>Made with</span>
              <Heart className="w-4 h-4 text-red-500" />
              <span>for civic empowerment</span>
            </div>

            <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400">
              <span>© 2025 Civic Rights FAQ Bot</span>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-1 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>Open Source</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </motion.footer>
  );
};
