import React from "react";
import { TrendingUp, Users, DollarSign, BarChart3 } from "lucide-react";

const AnalyticsPage = () => {
  const metrics = [
    {
      title: "Total Revenue",
      value: "$2.4M",
      change: "+12.5%",
      changeType: "positive",
      icon: DollarSign,
    },
    {
      title: "Active Contacts",
      value: "1,247",
      change: "+8.2%",
      changeType: "positive",
      icon: Users,
    },
    {
      title: "Conversion Rate",
      value: "24.8%",
      change: "-2.1%",
      changeType: "negative",
      icon: TrendingUp,
    },
    {
      title: "Active Deals",
      value: "156",
      change: "+15.3%",
      changeType: "positive",
      icon: BarChart3,
    },
  ];

  const chartData = [
    { month: "Jan", revenue: 120000, deals: 45 },
    { month: "Feb", revenue: 150000, deals: 52 },
    { month: "Mar", revenue: 180000, deals: 61 },
    { month: "Apr", revenue: 220000, deals: 78 },
    { month: "May", revenue: 250000, deals: 89 },
    { month: "Jun", revenue: 280000, deals: 95 },
  ];

  const maxRevenue = Math.max(...chartData.map((d) => d.revenue));
  const maxDeals = Math.max(...chartData.map((d) => d.deals));

  return (
    <div className="p-6 h-full overflow-y-auto">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Analytics Dashboard
        </h2>
        <p className="text-sm text-gray-500">
          Track your business performance and insights.
        </p>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {metrics.map((metric, index) => (
          <div
            key={index}
            className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 bg-primary-50 rounded-lg">
                <metric.icon className="w-5 h-5 text-primary-600" />
              </div>
              <span
                className={`text-xs font-medium ${
                  metric.changeType === "positive"
                    ? "text-green-600"
                    : "text-red-600"
                }`}
              >
                {metric.change}
              </span>
            </div>
            <div className="space-y-1">
              <p className="text-2xl font-bold text-gray-900">{metric.value}</p>
              <p className="text-sm text-gray-500">{metric.title}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Revenue Trend
          </h3>
          <div className="space-y-4">
            {chartData.map((data, index) => (
              <div key={index} className="flex items-center gap-4">
                <div className="w-12 text-sm font-medium text-gray-600">
                  {data.month}
                </div>
                <div className="flex-1">
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className="bg-primary-600 h-3 rounded-full transition-all duration-300"
                      style={{ width: `${(data.revenue / maxRevenue) * 100}%` }}
                    ></div>
                  </div>
                </div>
                <div className="w-20 text-sm font-semibold text-gray-900 text-right">
                  ${(data.revenue / 1000).toFixed(0)}K
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Deals Chart */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Deals by Month
          </h3>
          <div className="space-y-4">
            {chartData.map((data, index) => (
              <div key={index} className="flex items-center gap-4">
                <div className="w-12 text-sm font-medium text-gray-600">
                  {data.month}
                </div>
                <div className="flex-1">
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className="bg-secondary-600 h-3 rounded-full transition-all duration-300"
                      style={{ width: `${(data.deals / maxDeals) * 100}%` }}
                    ></div>
                  </div>
                </div>
                <div className="w-20 text-sm font-semibold text-gray-900 text-right">
                  {data.deals}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Additional Insights */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <h4 className="text-sm font-semibold text-gray-900 mb-3">
            Top Industries
          </h4>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Technology</span>
              <span className="text-sm font-medium text-gray-900">42%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Manufacturing</span>
              <span className="text-sm font-medium text-gray-900">28%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Consulting</span>
              <span className="text-sm font-medium text-gray-900">18%</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <h4 className="text-sm font-semibold text-gray-900 mb-3">
            Lead Sources
          </h4>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Website</span>
              <span className="text-sm font-medium text-gray-900">35%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Referrals</span>
              <span className="text-sm font-medium text-gray-900">28%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Social Media</span>
              <span className="text-sm font-medium text-gray-900">22%</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <h4 className="text-sm font-semibold text-gray-900 mb-3">
            Deal Stages
          </h4>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">New</span>
              <span className="text-sm font-medium text-gray-900">45%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Qualified</span>
              <span className="text-sm font-medium text-gray-900">30%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Won</span>
              <span className="text-sm font-medium text-gray-900">25%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPage;
