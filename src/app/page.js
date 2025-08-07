'use client';

import { Header, Footer } from '@/components';
import { useLanguageContext } from '@/contexts/LanguageContext';
import { Scale, MessageCircle, Shield, Users, Gavel, FileText } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  const { t } = useLanguageContext();

  const features = [
    {
      icon: MessageCircle,
      title: 'AI-Powered Chat',
      description: 'Get instant answers to your civic rights questions using advanced AI',
      color: 'from-blue-500 to-purple-600'
    },
    {
      icon: Shield,
      title: 'Legal Rights Info',
      description: 'Comprehensive information about your legal rights in India',
      color: 'from-green-500 to-teal-600'
    },
    {
      icon: Users,
      title: 'Community Support',
      description: 'Connect with others and share experiences about civic issues',
      color: 'from-orange-500 to-red-600'
    },
    {
      icon: Gavel,
      title: 'Justice & Peace',
      description: 'Supporting SDG 16 - Peace, Justice and Strong Institutions',
      color: 'from-purple-500 to-pink-600'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <Header />
      
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-purple-600 to-teal-600 opacity-10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-8">
            <div className="p-4 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl">
              <Scale className="w-16 h-16 text-white" />
            </div>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
            Know Your <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Civic Rights</span>
          </h1>
          
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
            AI-powered FAQ bot helping you understand your civic and legal rights in India. 
            Supporting SDG 16 - Peace, Justice, and Strong Institutions.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/chat"
              className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all transform hover:scale-105 shadow-lg"
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              Start Chatting
            </Link>
            
            <Link
              href="/about"
              className="inline-flex items-center justify-center px-8 py-4 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 font-semibold rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-all"
            >
              <FileText className="w-5 h-5 mr-2" />
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Empowering Citizens with Knowledge
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Our platform provides easy access to information about your civic rights, 
              legal procedures, and government services.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="bg-gray-50 dark:bg-gray-900 p-6 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
                >
                  <div className={`w-12 h-12 bg-gradient-to-r ${feature.color} rounded-lg flex items-center justify-center mb-4`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Learn About Your Rights?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Start a conversation with our AI assistant and get personalized answers to your questions.
          </p>
          <Link
            href="/chat"
            className="inline-flex items-center justify-center px-8 py-4 bg-white text-blue-600 font-semibold rounded-xl hover:bg-gray-100 transition-all transform hover:scale-105 shadow-lg"
          >
            <MessageCircle className="w-5 h-5 mr-2" />
            Ask Your First Question
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
