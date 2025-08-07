'use client';

import { Header } from '@/components';
import { useLanguageContext } from '@/contexts/LanguageContext';
import { Scale, Users, Shield, Target, Globe, MessageCircle } from 'lucide-react';

export default function AboutPage() {
  const { t } = useLanguageContext();

  const sdgGoals = [
    {
      icon: Scale,
      title: 'Peace & Justice',
      description: 'Promote peaceful and inclusive societies for sustainable development'
    },
    {
      icon: Shield,
      title: 'Strong Institutions',
      description: 'Provide access to justice for all and build effective institutions'
    },
    {
      icon: Users,
      title: 'Equal Access',
      description: 'Ensure equal access to justice and fundamental freedoms'
    },
    {
      icon: Target,
      title: 'Reduce Violence',
      description: 'Significantly reduce all forms of violence and related deaths'
    }
  ];

  const features = [
    {
      icon: MessageCircle,
      title: 'AI-Powered Responses',
      description: 'Get instant answers using Google Gemini AI technology'
    },
    {
      icon: Globe,
      title: 'Multilingual Support',
      description: 'Available in English, Hindi, and Marathi languages'
    },
    {
      icon: Shield,
      title: 'Legal Knowledge Base',
      description: 'Curated information about Indian civic rights and legal procedures'
    },
    {
      icon: Users,
      title: 'Accessible Design',
      description: 'Simple, user-friendly interface for all citizens'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <Header />
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl">
              <Scale className="w-12 h-12 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            About Civic Rights FAQ Bot
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Empowering Indian citizens with knowledge about their civic rights and legal protections 
            through AI-powered assistance, supporting SDG 16 goals.
          </p>
        </div>

        {/* SDG 16 Section */}
        <section className="mb-16">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                Supporting SDG 16
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300">
                Peace, Justice and Strong Institutions
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {sdgGoals.map((goal, index) => {
                const Icon = goal.icon;
                return (
                  <div key={index} className="text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      {goal.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 text-sm">
                      {goal.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-12">
            How It Works
          </h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">1</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                Ask Your Question
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Type your civic rights question in English, Hindi, or Marathi. Our AI understands context and provides relevant information.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
              <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl font-bold text-purple-600 dark:text-purple-400">2</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                AI Processing
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Google Gemini AI analyzes your question against our curated knowledge base of Indian civic rights and legal procedures.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
              <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl font-bold text-green-600 dark:text-green-400">3</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                Get Answers
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Receive clear, accurate answers in your preferred language with suggestions for further action if needed.
              </p>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-12">
            Key Features
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                        {feature.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Legal Disclaimer */}
        <section className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-yellow-800 dark:text-yellow-200 mb-3">
            Important Legal Disclaimer
          </h3>
          <p className="text-yellow-700 dark:text-yellow-300 text-sm leading-relaxed">
            This chatbot provides general information about civic rights in India and is not a substitute for professional legal advice. 
            For specific legal matters, please consult with a qualified lawyer or legal expert. The information provided here is for 
            educational purposes only and should not be considered as legal counsel.
          </p>
        </section>

        {/* CTA Section */}
        <section className="text-center mt-16">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
            <h2 className="text-3xl font-bold mb-4">
              Ready to Learn About Your Rights?
            </h2>
            <p className="text-xl text-blue-100 mb-6">
              Start asking questions and get informed about your civic rights today.
            </p>
            <a
              href="/chat"
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-blue-600 font-semibold rounded-xl hover:bg-gray-100 transition-all transform hover:scale-105 shadow-lg"
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              Start Chatting
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
