"use client";

import { motion } from "framer-motion";
import {
  Scale,
  Globe,
  Users,
  Brain,
  Shield,
  MessageCircle,
  Target,
  Heart,
  BookOpen,
  CheckCircle,
} from "lucide-react";
import Link from "next/link";

export default function AboutPage() {
  const sdgGoals = [
    "Promote peaceful and inclusive societies for sustainable development",
    "Provide access to justice for all",
    "Build effective, accountable and inclusive institutions at all levels",
  ];

  const howItWorks = [
    {
      step: 1,
      title: "Ask Your Question",
      description:
        "Type your civic rights question in English, Hindi, or Marathi",
      icon: MessageCircle,
    },
    {
      step: 2,
      title: "AI Processing",
      description:
        "Our AI assistant analyzes your question using the knowledge base",
      icon: Brain,
    },
    {
      step: 3,
      title: "Get Instant Answer",
      description:
        "Receive accurate, easy-to-understand information about your rights",
      icon: CheckCircle,
    },
  ];

  const features = [
    {
      icon: Globe,
      title: "Multilingual Support",
      description:
        "Available in English, Hindi, and Marathi to reach more citizens across India",
    },
    {
      icon: Shield,
      title: "Accurate Information",
      description:
        "Based on authentic legal sources and current Indian laws and regulations",
    },
    {
      icon: Users,
      title: "Accessible to All",
      description:
        "Designed for citizens from all backgrounds and education levels",
    },
    {
      icon: BookOpen,
      title: "Comprehensive Coverage",
      description:
        "Covers arrest rights, RTI, consumer protection, voting, and more",
    },
  ];

  const faqs = [
    {
      question: "Is this legal advice?",
      answer:
        "No, this bot provides general information only. For specific legal advice, please consult a qualified lawyer.",
    },
    {
      question: "How accurate is the information?",
      answer:
        "The information is based on current Indian laws and regulations. However, laws may vary by state and can change over time.",
    },
    {
      question: "Can I trust the AI responses?",
      answer:
        "The AI is trained on a curated knowledge base of civic rights. While generally accurate, always verify important information with legal experts.",
    },
    {
      question: "What if I need immediate legal help?",
      answer:
        "For urgent legal matters, contact your local legal aid services, police (100), or relevant helplines immediately.",
    },
  ];

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-3 bg-blue-100 dark:bg-blue-900/20 rounded-full px-6 py-3 mb-6">
            <Scale className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            <span className="text-blue-600 dark:text-blue-400 font-medium">
              About Our Mission
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Empowering Citizens Through Knowledge
          </h1>

          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            We believe that every citizen should have easy access to information
            about their civic and legal rights. Our AI-powered chatbot makes
            this knowledge accessible to all.
          </p>
        </motion.div>

        {/* SDG 16 Section */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-2xl p-8 mb-16"
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Target className="w-8 h-8 text-blue-600" />
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Supporting SDG 16
                </h2>
              </div>

              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Our platform directly contributes to UN Sustainable Development
                Goal 16: Peace, Justice and Strong Institutions by promoting
                access to justice and building inclusive institutions.
              </p>

              <ul className="space-y-3">
                {sdgGoals.map((goal, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700 dark:text-gray-300">
                      {goal}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </div>

            <div className="text-center">
              <motion.div
                className="bg-white dark:bg-gray-800 rounded-full w-48 h-48 mx-auto flex items-center justify-center shadow-lg"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <div className="text-center">
                  <Scale className="w-16 h-16 text-blue-600 mx-auto mb-2" />
                  <div className="text-3xl font-bold text-blue-600">16</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    SDG Goal
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.section>

        {/* How It Works */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-12">
            How Our Chatbot Works
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {howItWorks.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="bg-blue-100 dark:bg-blue-900/20 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                </div>

                <div className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mx-auto mb-4">
                  {item.step}
                </div>

                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {item.title}
                </h3>

                <p className="text-gray-600 dark:text-gray-400">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Features */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-12">
            Why Choose Our Platform
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="bg-purple-100 dark:bg-purple-900/20 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                </div>

                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {feature.title}
                </h3>

                <p className="text-gray-600 dark:text-gray-400">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* FAQ */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-12">
            Frequently Asked Questions
          </h2>

          <div className="max-w-4xl mx-auto space-y-6">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow"
              >
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  {faq.question}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* CTA */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-center"
        >
          <Heart className="w-12 h-12 text-white mx-auto mb-4" />

          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Learn Your Rights?
          </h2>

          <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of citizens who are empowering themselves with
            knowledge about their civic rights. Start your conversation with our
            AI assistant today.
          </p>

          <Link href="/chat">
            <motion.button
              className="bg-white text-blue-600 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-blue-50 transition-colors inline-flex items-center gap-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Start Chatting Now
              <MessageCircle className="w-5 h-5" />
            </motion.button>
          </Link>
        </motion.section>
      </div>
    </div>
  );
}
