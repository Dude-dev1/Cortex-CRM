import React, { useState } from "react";
import {
  Bell,
  Check,
  X,
  Mail,
  User,
  DollarSign,
  AlertTriangle,
} from "lucide-react";

const NotificationsPage = () => {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: "deal",
      title: "New Deal Opportunity",
      message: "SpaceX Enterprise License deal moved to Negotiation stage",
      time: "2 hours ago",
      read: false,
      icon: DollarSign,
    },
    {
      id: 2,
      type: "contact",
      title: "Contact Updated",
      message: "Roger Kinnaird's email was updated",
      time: "4 hours ago",
      read: false,
      icon: User,
    },
    {
      id: 3,
      type: "task",
      title: "Task Due Soon",
      message: "Follow up with SpaceX contact is due tomorrow",
      time: "6 hours ago",
      read: false,
      icon: AlertTriangle,
    },
    {
      id: 4,
      type: "email",
      title: "New Email Received",
      message: "You received an email from santinomarsh23@gmail.com",
      time: "1 day ago",
      read: true,
      icon: Mail,
    },
    {
      id: 5,
      type: "system",
      title: "System Update",
      message: "CRM system has been updated to version 2.1.0",
      time: "2 days ago",
      read: true,
      icon: Bell,
    },
  ]);

  const markAsRead = (id) => {
    setNotifications(
      notifications.map((notif) =>
        notif.id === id ? { ...notif, read: true } : notif
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map((notif) => ({ ...notif, read: true })));
  };

  const deleteNotification = (id) => {
    setNotifications(notifications.filter((notif) => notif.id !== id));
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  const typeColors = {
    deal: "text-green-600 bg-green-50",
    contact: "text-blue-600 bg-blue-50",
    task: "text-orange-600 bg-orange-50",
    email: "text-purple-600 bg-purple-50",
    system: "text-gray-600 bg-gray-50",
  };

  return (
    <div className="p-6 h-full flex flex-col">
      <div className="flex-1 bg-white rounded-2xl shadow-sm border border-gray-200 flex flex-col overflow-hidden">
        <div className="p-5 border-b border-gray-100">
          {/* Header */}
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-3">
              <h2 className="text-lg font-bold text-gray-900">Notifications</h2>
              {unreadCount > 0 && (
                <span className="inline-flex items-center justify-center rounded-full bg-primary-100 text-xs font-semibold px-2 py-1 text-primary-700">
                  {unreadCount} unread
                </span>
              )}
            </div>
            {unreadCount > 0 && (
              <button
                onClick={markAllAsRead}
                className="text-sm text-primary-600 hover:text-primary-700 font-medium"
              >
                Mark all as read
              </button>
            )}
          </div>
        </div>

        {/* Notifications List */}
        <div className="flex-1 overflow-auto">
          <div className="divide-y divide-gray-50">
            {notifications.length === 0 ? (
              <div className="p-8 text-center">
                <Bell className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <h3 className="text-sm font-medium text-gray-900 mb-1">
                  No notifications
                </h3>
                <p className="text-sm text-gray-500">You're all caught up!</p>
              </div>
            ) : (
              notifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`p-5 hover:bg-gray-50/50 transition-colors ${
                    !notification.read
                      ? "bg-blue-50/30 border-l-4 border-blue-500"
                      : ""
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`flex-shrink-0 p-2 rounded-lg ${
                        typeColors[notification.type]
                      }`}
                    >
                      <notification.icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="text-sm font-semibold text-gray-900 mb-1">
                            {notification.title}
                          </h3>
                          <p className="text-sm text-gray-600 mb-2">
                            {notification.message}
                          </p>
                          <span className="text-xs text-gray-500">
                            {notification.time}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 ml-4">
                          {!notification.read && (
                            <button
                              onClick={() => markAsRead(notification.id)}
                              className="p-1 text-blue-600 hover:text-blue-700 rounded"
                              title="Mark as read"
                            >
                              <Check className="w-4 h-4" />
                            </button>
                          )}
                          <button
                            onClick={() => deleteNotification(notification.id)}
                            className="p-1 text-gray-400 hover:text-gray-600 rounded"
                            title="Delete"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotificationsPage;
