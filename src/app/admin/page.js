"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Settings,
  Database,
  BarChart3,
  Users,
  MessageSquare,
  Download,
  Upload,
  Save,
  AlertCircle,
  CheckCircle,
  Trash2,
  Plus,
} from "lucide-react";
import { analytics, storage } from "@/lib/utils";

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState("overview");
  const [analyticsData, setAnalyticsData] = useState([]);
  const [knowledgeItems, setKnowledgeItems] = useState([]);
  const [newKnowledgeItem, setNewKnowledgeItem] = useState({
    title: "",
    content: "",
  });
  const [saveStatus, setSaveStatus] = useState(null);

  useEffect(() => {
    // Load analytics data
    const data = analytics.getAnalytics();
    setAnalyticsData(data);

    // Load knowledge base items (dummy data for demo)
    const savedItems = storage.getItem("adminKnowledgeBase", [
      {
        id: 1,
        title: "Rights during arrest",
        content:
          "Citizens have specific rights when being arrested including the right to remain silent, right to legal representation, and right to be informed of charges.",
        category: "Legal Rights",
        language: "English",
      },
      {
        id: 2,
        title: "RTI Application Process",
        content:
          "The Right to Information Act allows citizens to request information from public authorities. Applications can be filed online or offline with a nominal fee.",
        category: "Government Services",
        language: "English",
      },
    ]);
    setKnowledgeItems(savedItems);
  }, []);

  const tabs = [
    { id: "overview", label: "Overview", icon: BarChart3 },
    { id: "analytics", label: "Analytics", icon: Users },
    { id: "knowledge", label: "Knowledge Base", icon: Database },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  const handleAddKnowledgeItem = () => {
    if (!newKnowledgeItem.title || !newKnowledgeItem.content) {
      setSaveStatus({ type: "error", message: "Please fill in all fields" });
      return;
    }

    const newItem = {
      id: Date.now(),
      ...newKnowledgeItem,
      category: "Custom",
      language: "English",
      createdAt: new Date().toISOString(),
    };

    const updatedItems = [...knowledgeItems, newItem];
    setKnowledgeItems(updatedItems);
    storage.setItem("adminKnowledgeBase", updatedItems);
    setNewKnowledgeItem({ title: "", content: "" });
    setSaveStatus({
      type: "success",
      message: "Knowledge item added successfully",
    });

    setTimeout(() => setSaveStatus(null), 3000);
  };

  const handleDeleteKnowledgeItem = (id) => {
    const updatedItems = knowledgeItems.filter((item) => item.id !== id);
    setKnowledgeItems(updatedItems);
    storage.setItem("adminKnowledgeBase", updatedItems);
    setSaveStatus({ type: "success", message: "Knowledge item deleted" });
    setTimeout(() => setSaveStatus(null), 3000);
  };

  const exportData = () => {
    const data = {
      analytics: analyticsData,
      knowledgeBase: knowledgeItems,
      exportDate: new Date().toISOString(),
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `civic-rights-admin-export-${
      new Date().toISOString().split("T")[0]
    }.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const getOverviewStats = () => {
    const totalQuestions = analyticsData.filter(
      (event) => event.event === "question_asked"
    ).length;
    const totalResponses = analyticsData.filter(
      (event) => event.event === "chat_response_received"
    ).length;
    const totalErrors = analyticsData.filter(
      (event) => event.event === "chat_error"
    ).length;
    const languageDistribution = analyticsData.reduce((acc, event) => {
      if (event.properties?.language) {
        acc[event.properties.language] =
          (acc[event.properties.language] || 0) + 1;
      }
      return acc;
    }, {});

    return {
      totalQuestions,
      totalResponses,
      totalErrors,
      languageDistribution,
    };
  };

  const stats = getOverviewStats();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Admin Dashboard
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Manage your Civic Rights FAQ Bot system and monitor performance
          </p>
        </motion.div>

        {/* Status Message */}
        {saveStatus && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`mb-6 p-4 rounded-lg flex items-center gap-3 ${
              saveStatus.type === "success"
                ? "bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400"
                : "bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400"
            }`}
          >
            {saveStatus.type === "success" ? (
              <CheckCircle className="w-5 h-5" />
            ) : (
              <AlertCircle className="w-5 h-5" />
            )}
            {saveStatus.message}
          </motion.div>
        )}

        {/* Tabs */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow mb-8">
          <div className="border-b border-gray-200 dark:border-gray-700">
            <nav className="flex space-x-8 px-6">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 border-b-2 font-medium text-sm flex items-center gap-2 transition-colors ${
                    activeTab === tab.id
                      ? "border-blue-500 text-blue-600 dark:text-blue-400"
                      : "border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>

          <div className="p-6">
            {/* Overview Tab */}
            {activeTab === "overview" && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                  System Overview
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
                    <MessageSquare className="w-8 h-8 text-blue-600 dark:text-blue-400 mb-2" />
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">
                      {stats.totalQuestions}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      Total Questions
                    </div>
                  </div>

                  <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
                    <CheckCircle className="w-8 h-8 text-green-600 dark:text-green-400 mb-2" />
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">
                      {stats.totalResponses}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      Successful Responses
                    </div>
                  </div>

                  <div className="bg-red-50 dark:bg-red-900/20 rounded-lg p-4">
                    <AlertCircle className="w-8 h-8 text-red-600 dark:text-red-400 mb-2" />
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">
                      {stats.totalErrors}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      Errors
                    </div>
                  </div>

                  <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4">
                    <Database className="w-8 h-8 text-purple-600 dark:text-purple-400 mb-2" />
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">
                      {knowledgeItems.length}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      Knowledge Items
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                    Language Usage
                  </h3>
                  <div className="space-y-2">
                    {Object.entries(stats.languageDistribution).map(
                      ([lang, count]) => (
                        <div key={lang} className="flex justify-between">
                          <span className="text-gray-600 dark:text-gray-400">
                            {lang}
                          </span>
                          <span className="font-medium text-gray-900 dark:text-white">
                            {count}
                          </span>
                        </div>
                      )
                    )}
                  </div>
                </div>
              </motion.div>
            )}

            {/* Analytics Tab */}
            {activeTab === "analytics" && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <div className="flex justify-between items-center">
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                    Analytics Data
                  </h2>
                  <button
                    onClick={exportData}
                    className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    Export Data
                  </button>
                </div>

                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 max-h-96 overflow-y-auto">
                  {analyticsData.length === 0 ? (
                    <p className="text-gray-600 dark:text-gray-400 text-center py-8">
                      No analytics data available yet. Start using the chatbot
                      to see data here.
                    </p>
                  ) : (
                    <div className="space-y-2">
                      {analyticsData
                        .slice(-20)
                        .reverse()
                        .map((event, index) => (
                          <div
                            key={index}
                            className="bg-white dark:bg-gray-800 rounded p-3 text-sm"
                          >
                            <div className="flex justify-between items-start">
                              <div>
                                <span className="font-medium text-gray-900 dark:text-white">
                                  {event.event}
                                </span>
                                {event.properties && (
                                  <div className="text-gray-600 dark:text-gray-400 mt-1">
                                    {JSON.stringify(event.properties, null, 2)}
                                  </div>
                                )}
                              </div>
                              <span className="text-gray-500 dark:text-gray-400 text-xs">
                                {new Date(event.timestamp).toLocaleString()}
                              </span>
                            </div>
                          </div>
                        ))}
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {/* Knowledge Base Tab */}
            {activeTab === "knowledge" && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                  Knowledge Base Management
                </h2>

                {/* Add New Item Form */}
                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-6">
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
                    Add New Knowledge Item
                  </h3>

                  <div className="space-y-4">
                    <input
                      type="text"
                      placeholder="Title"
                      value={newKnowledgeItem.title}
                      onChange={(e) =>
                        setNewKnowledgeItem({
                          ...newKnowledgeItem,
                          title: e.target.value,
                        })
                      }
                      className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                    />

                    <textarea
                      placeholder="Content"
                      value={newKnowledgeItem.content}
                      onChange={(e) =>
                        setNewKnowledgeItem({
                          ...newKnowledgeItem,
                          content: e.target.value,
                        })
                      }
                      rows={4}
                      className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                    />

                    <button
                      onClick={handleAddKnowledgeItem}
                      className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                      Add Item
                    </button>
                  </div>
                </div>

                {/* Knowledge Items List */}
                <div className="space-y-4">
                  {knowledgeItems.map((item) => (
                    <div
                      key={item.id}
                      className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700"
                    >
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-900 dark:text-white">
                            {item.title}
                          </h4>
                          <p className="text-gray-600 dark:text-gray-400 mt-1">
                            {item.content}
                          </p>
                          <div className="flex gap-2 mt-2">
                            <span className="text-xs bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 px-2 py-1 rounded">
                              {item.category}
                            </span>
                            <span className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-400 px-2 py-1 rounded">
                              {item.language}
                            </span>
                          </div>
                        </div>

                        <button
                          onClick={() => handleDeleteKnowledgeItem(item.id)}
                          className="ml-4 p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Settings Tab */}
            {activeTab === "settings" && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                  System Settings
                </h2>

                <div className="space-y-6">
                  <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
                    <h3 className="font-medium text-yellow-800 dark:text-yellow-400 mb-2">
                      API Configuration
                    </h3>
                    <p className="text-yellow-700 dark:text-yellow-500 text-sm mb-3">
                      Configure your Google Gemini API key in the .env.local
                      file for AI functionality.
                    </p>
                    <div className="text-sm font-mono bg-yellow-100 dark:bg-yellow-900/40 p-2 rounded">
                      GOOGLE_GEMINI_API_KEY=your_api_key_here
                    </div>
                  </div>

                  <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                    <h3 className="font-medium text-blue-800 dark:text-blue-400 mb-2">
                      Demo Mode
                    </h3>
                    <p className="text-blue-700 dark:text-blue-500 text-sm">
                      This admin panel is a demonstration interface. In a
                      production environment, implement proper authentication
                      and authorization.
                    </p>
                  </div>

                  <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                    <h3 className="font-medium text-gray-900 dark:text-white mb-4">
                      Data Management
                    </h3>

                    <div className="flex gap-4">
                      <button
                        onClick={exportData}
                        className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        <Download className="w-4 h-4" />
                        Export All Data
                      </button>

                      <button
                        onClick={() => {
                          if (
                            confirm(
                              "Are you sure you want to clear all analytics data? This cannot be undone."
                            )
                          ) {
                            localStorage.removeItem("civicRightsAnalytics");
                            setAnalyticsData([]);
                            setSaveStatus({
                              type: "success",
                              message: "Analytics data cleared",
                            });
                            setTimeout(() => setSaveStatus(null), 3000);
                          }
                        }}
                        className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                        Clear Analytics
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
