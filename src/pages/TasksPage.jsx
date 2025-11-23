import React, { useState } from "react";
import { Plus, CheckSquare, Clock, AlertCircle } from "lucide-react";

const TasksPage = () => {
  const [activeTab, setActiveTab] = useState("All Tasks");

  const tasks = [
    {
      id: 1,
      title: "Follow up with SpaceX contact",
      description: "Send proposal for enterprise license",
      status: "To Do",
      priority: "High",
      dueDate: "2024-12-01",
      assignee: "You",
    },
    {
      id: 2,
      title: "Prepare Q4 marketing materials",
      description: "Create presentation for partnership discussion",
      status: "In Progress",
      priority: "Medium",
      dueDate: "2024-11-25",
      assignee: "You",
    },
    {
      id: 3,
      title: "Review contract terms",
      description: "Legal review of Globex expansion contract",
      status: "Done",
      priority: "High",
      dueDate: "2024-11-20",
      assignee: "Legal Team",
    },
    {
      id: 4,
      title: "Schedule demo call",
      description: "Demo TechFlow platform to potential client",
      status: "To Do",
      priority: "Medium",
      dueDate: "2024-11-28",
      assignee: "Sales Team",
    },
    {
      id: 5,
      title: "Update CRM database",
      description: "Clean up duplicate contacts and companies",
      status: "In Progress",
      priority: "Low",
      dueDate: "2024-12-05",
      assignee: "You",
    },
  ];

  const statusConfig = {
    "To Do": { color: "bg-gray-100 text-gray-800", icon: CheckSquare },
    "In Progress": { color: "bg-blue-100 text-blue-800", icon: Clock },
    Done: { color: "bg-green-100 text-green-800", icon: CheckSquare },
  };

  const priorityConfig = {
    Low: "bg-gray-100 text-gray-700",
    Medium: "bg-yellow-100 text-yellow-700",
    High: "bg-red-100 text-red-700",
  };

  const filteredTasks = tasks.filter((task) => {
    switch (activeTab) {
      case "All Tasks":
        return true;
      case "To Do":
        return task.status === "To Do";
      case "In Progress":
        return task.status === "In Progress";
      case "Done":
        return task.status === "Done";
      default:
        return true;
    }
  });

  return (
    <div className="p-6 h-full flex flex-col">
      <div className="flex-1 bg-white rounded-2xl shadow-sm border border-gray-200 flex flex-col overflow-hidden">
        <div className="p-5 border-b border-gray-100">
          {/* Header */}
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-lg font-bold text-gray-900">Tasks</h2>
            </div>
            <button className="inline-flex items-center gap-2 rounded-lg bg-secondary-600 px-4 py-2 text-xs font-semibold text-white shadow-md shadow-secondary-200 hover:bg-secondary-700 transition-colors">
              <Plus className="w-4 h-4" />
              <span>Add Task</span>
            </button>
          </div>

          {/* Tabs */}
          <div className="inline-flex items-center p-1 bg-gray-50 rounded-lg border border-gray-100">
            {["All Tasks", "To Do", "In Progress", "Done"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`rounded-md px-4 py-1.5 text-xs font-medium transition-all ${
                  activeTab === tab
                    ? "bg-white text-gray-900 shadow-sm border border-gray-200"
                    : "text-gray-500 hover:text-gray-900 hover:bg-gray-100/50"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Tasks List */}
        <div className="flex-1 overflow-auto">
          <div className="divide-y divide-gray-50">
            {filteredTasks.map((task) => {
              const StatusIcon = statusConfig[task.status].icon;
              return (
                <div
                  key={task.id}
                  className="p-5 hover:bg-gray-50/50 transition-colors"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 mt-1">
                      <StatusIcon className="w-5 h-5 text-gray-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="text-sm font-semibold text-gray-900 mb-1">
                            {task.title}
                          </h3>
                          <p className="text-sm text-gray-600 mb-3">
                            {task.description}
                          </p>
                          <div className="flex items-center gap-4 text-xs text-gray-500">
                            <span>
                              Due: {new Date(task.dueDate).toLocaleDateString()}
                            </span>
                            <span>Assignee: {task.assignee}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 ml-4">
                          <span
                            className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                              priorityConfig[task.priority]
                            }`}
                          >
                            {task.priority}
                          </span>
                          <span
                            className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                              statusConfig[task.status].color
                            }`}
                          >
                            {task.status}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TasksPage;
