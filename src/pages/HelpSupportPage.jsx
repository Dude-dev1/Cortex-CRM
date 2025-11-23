import React, { useState } from "react";
import {
  Search,
  Book,
  MessageCircle,
  HelpCircle,
  ChevronRight,
  ExternalLink,
} from "lucide-react";

const HelpSupportPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("getting-started");

  const categories = [
    { id: "getting-started", label: "Getting Started", icon: Book },
    { id: "contacts", label: "Managing Contacts", icon: MessageCircle },
    { id: "deals", label: "Deals & Pipeline", icon: HelpCircle },
    { id: "analytics", label: "Analytics", icon: HelpCircle },
  ];

  const articles = {
    "getting-started": [
      {
        title: "Welcome to CRM Pro",
        description: "Learn the basics of using our CRM platform",
        content:
          "Get started with an overview of the main features and navigation.",
      },
      {
        title: "Setting up your profile",
        description: "Configure your account and preferences",
        content:
          "Learn how to update your profile information and notification settings.",
      },
      {
        title: "Importing data",
        description:
          "Bring your existing contacts and companies into the system",
        content:
          "Step-by-step guide for importing CSV files and connecting integrations.",
      },
    ],
    contacts: [
      {
        title: "Adding new contacts",
        description: "How to create and manage contact records",
        content:
          "Learn how to add individual contacts and bulk import options.",
      },
      {
        title: "Contact segmentation",
        description: "Organize contacts with tags and filters",
        content:
          "Use filters and tags to segment your contact database effectively.",
      },
      {
        title: "Contact communication",
        description: "Track emails, calls, and meetings",
        content:
          "Log all interactions with contacts for better relationship management.",
      },
    ],
    deals: [
      {
        title: "Creating deals",
        description: "Add opportunities to your pipeline",
        content:
          "Learn how to create new deals and assign them to team members.",
      },
      {
        title: "Pipeline management",
        description: "Move deals through different stages",
        content: "Understand the deal stages and how to update deal progress.",
      },
      {
        title: "Deal forecasting",
        description: "Predict revenue based on pipeline data",
        content: "Use analytics to forecast future revenue from your deals.",
      },
    ],
    analytics: [
      {
        title: "Understanding metrics",
        description: "Key performance indicators explained",
        content: "Learn what each metric means and how to interpret the data.",
      },
      {
        title: "Custom reports",
        description: "Create reports tailored to your needs",
        content: "Build custom dashboards and export data for presentations.",
      },
      {
        title: "Data visualization",
        description: "Charts and graphs for better insights",
        content: "Master the different chart types and when to use them.",
      },
    ],
  };

  const filteredArticles =
    articles[activeCategory]?.filter(
      (article) =>
        article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.description.toLowerCase().includes(searchQuery.toLowerCase())
    ) || [];

  return (
    <div className="p-6 h-full flex flex-col">
      <div className="flex-1 bg-white rounded-2xl shadow-sm border border-gray-200 flex overflow-hidden">
        {/* Sidebar */}
        <div className="w-64 border-r border-gray-100 p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-6">
            Help & Support
          </h2>

          {/* Search */}
          <div className="mb-6">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search help..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-sm"
              />
            </div>
          </div>

          {/* Categories */}
          <nav className="space-y-2">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-colors ${
                    activeCategory === category.id
                      ? "bg-primary-50 text-primary-700"
                      : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-sm font-medium">{category.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Contact Support */}
          <div className="mt-8 p-4 bg-gray-50 rounded-lg">
            <h3 className="text-sm font-semibold text-gray-900 mb-2">
              Need more help?
            </h3>
            <p className="text-xs text-gray-600 mb-3">
              Contact our support team for personalized assistance.
            </p>
            <button className="w-full px-3 py-2 bg-primary-600 text-white text-xs rounded-lg hover:bg-primary-700">
              Contact Support
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 p-6 overflow-auto">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              {categories.find((cat) => cat.id === activeCategory)?.label}
            </h1>
            <p className="text-gray-600">
              Find answers to common questions and learn how to use our CRM
              effectively.
            </p>
          </div>

          <div className="space-y-4">
            {filteredArticles.map((article, index) => (
              <div
                key={index}
                className="border border-gray-200 rounded-lg p-4 hover:shadow-sm transition-shadow"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {article.title}
                    </h3>
                    <p className="text-gray-600 mb-3">{article.description}</p>
                    <p className="text-sm text-gray-700">{article.content}</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400 flex-shrink-0 ml-4" />
                </div>
              </div>
            ))}
          </div>

          {filteredArticles.length === 0 && searchQuery && (
            <div className="text-center py-12">
              <HelpCircle className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                No results found
              </h3>
              <p className="text-gray-600">
                Try adjusting your search terms or browse our categories.
              </p>
            </div>
          )}

          {/* Quick Links */}
          <div className="mt-8 p-6 bg-gray-50 rounded-lg">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Quick Links
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <a
                href="#"
                className="flex items-center gap-2 text-primary-600 hover:text-primary-700"
              >
                <ExternalLink className="w-4 h-4" />
                <span className="text-sm">Video Tutorials</span>
              </a>
              <a
                href="#"
                className="flex items-center gap-2 text-primary-600 hover:text-primary-700"
              >
                <ExternalLink className="w-4 h-4" />
                <span className="text-sm">API Documentation</span>
              </a>
              <a
                href="#"
                className="flex items-center gap-2 text-primary-600 hover:text-primary-700"
              >
                <ExternalLink className="w-4 h-4" />
                <span className="text-sm">Community Forum</span>
              </a>
              <a
                href="#"
                className="flex items-center gap-2 text-primary-600 hover:text-primary-700"
              >
                <ExternalLink className="w-4 h-4" />
                <span className="text-sm">Release Notes</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HelpSupportPage;
