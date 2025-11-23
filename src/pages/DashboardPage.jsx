import React from "react";
import {
  Users,
  DollarSign,
  CheckSquare,
  TrendingUp,
  ArrowUpRight,
} from "lucide-react";

const StatCard = ({ title, value, change, icon: Icon, color }) => (
  <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-start justify-between">
    <div>
      <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">
        {title}
      </p>
      <h3 className="text-2xl font-bold text-gray-900 mt-2">{value}</h3>
      <div className="flex items-center gap-1 mt-2">
        <span className="text-success-600 text-xs font-medium flex items-center">
          <TrendingUp className="w-3 h-3 mr-1" />
          {change}
        </span>
        <span className="text-gray-400 text-xs">vs last month</span>
      </div>
    </div>
    <div className={`p-3 rounded-lg ${color}`}>
      <Icon className="w-5 h-5 text-white" />
    </div>
  </div>
);

const DashboardPage = () => {
  return (
    <div className="p-6 h-full overflow-y-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-sm text-gray-500">
          Welcome back, Owusu! Here's what's happening today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          title="Total Contacts"
          value="1,482"
          change="+12%"
          icon={Users}
          color="bg-primary-500"
        />
        <StatCard
          title="Total Revenue"
          value="$48,200"
          change="+8%"
          icon={DollarSign}
          color="bg-success-500"
        />
        <StatCard
          title="Active Deals"
          value="24"
          change="+2"
          icon={TrendingUp}
          color="bg-warning-500"
        />
        <StatCard
          title="Tasks Pending"
          value="12"
          change="-4"
          icon={CheckSquare}
          color="bg-danger-500"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-gray-900">Recent Activity</h3>
            <button className="text-primary-600 text-xs font-semibold hover:text-primary-700 flex items-center">
              View All <ArrowUpRight className="w-3.5 h-3.5 ml-1" />
            </button>
          </div>
          <div className="space-y-6">
            {[
              {
                user: "Roger Kinnaird",
                action: "created a new deal",
                target: "SpaceX Enterprise License",
                time: "2 hours ago",
                avatar: "RK",
                color: "bg-blue-100 text-blue-700",
              },
              {
                user: "Santino Marsh",
                action: "commented on",
                target: "Q4 Marketing Plan",
                time: "4 hours ago",
                avatar: "SM",
                color: "bg-purple-100 text-purple-700",
              },
              {
                user: "Curry Marie",
                action: "closed a task",
                target: "Update client database",
                time: "Yesterday",
                avatar: "CM",
                color: "bg-green-100 text-green-700",
              },
            ].map((item, i) => (
              <div key={i} className="flex gap-4">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${item.color}`}
                >
                  {item.avatar}
                </div>
                <div>
                  <p className="text-sm text-gray-900">
                    <span className="font-semibold">{item.user}</span>{" "}
                    {item.action}{" "}
                    <span className="font-medium text-primary-600">
                      {item.target}
                    </span>
                  </p>
                  <p className="text-xs text-gray-500 mt-1">{item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Tasks */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
          <h3 className="font-bold text-gray-900 mb-6">Tasks for Today</h3>
          <div className="space-y-3">
            {[
              { title: "Call Dr. Boisson", time: "10:00 AM", tag: "Call" },
              { title: "Team Meeting", time: "11:30 AM", tag: "Meeting" },
              { title: "Review Q3 Report", time: "2:00 PM", tag: "Review" },
              { title: "Email Veronica", time: "4:30 PM", tag: "Email" },
            ].map((task, i) => (
              <div
                key={i}
                className="flex items-center p-3 border border-gray-100 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className="w-2 h-2 rounded-full bg-primary-500 mr-3"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">
                    {task.title}
                  </p>
                  <p className="text-xs text-gray-500">{task.time}</p>
                </div>
                <span className="text-[10px] font-semibold bg-gray-100 text-gray-600 px-2 py-1 rounded">
                  {task.tag}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
