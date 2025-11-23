import React from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Bell,
  CheckSquare2,
  BadgeDollarSign,
  Users,
  BarChart3,
  Building2,
  Settings,
  LifeBuoy,
  Search,
} from "lucide-react";
import contacts from "../../mockContacts.js";
import companies from "../../mockCompanies.js";

const Sidebar = () => {
  const navItemClass = ({ isActive }) =>
    `flex items-center gap-2 rounded-lg px-2 py-1.5 cursor-pointer transition-colors ${
      isActive
        ? "bg-primary-50 text-primary-700 font-medium"
        : "text-gray-600 hover:bg-gray-50"
    }`;

  return (
    <aside className="w-64 bg-white border-r border-gray-100 px-5 py-6 flex flex-col gap-6 h-full">
      {/* Profile */}
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-full bg-pink-500 text-white flex items-center justify-center text-sm font-semibold">
          OJ
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-gray-900 truncate">
            Johnson Owusu
          </p>
          <p className="text-xs text-gray-500 truncate">
            owusujohnson@gmail.com
          </p>
        </div>
      </div>

      {/* Search */}
      <div>
        <div className="relative">
          <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-gray-400">
            <Search className="w-3.5 h-3.5" />
          </span>
          <input
            type="text"
            placeholder="Search"
            className="w-full rounded-full border border-gray-200 bg-gray-50 pl-9 pr-3 py-1.5 text-xs text-gray-700 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-100 focus:border-primary-400"
          />
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 flex flex-col justify-between text-sm overflow-y-auto">
        <div className="space-y-6">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-gray-400 mb-2">
              Main Menu
            </p>
            <ul className="space-y-1">
              <li>
                <NavLink to="/" className={navItemClass}>
                  <LayoutDashboard className="w-4 h-4 text-gray-400" />
                  <span>Dashboard</span>
                </NavLink>
              </li>
              <li>
                <NavLink to="/notifications" className={navItemClass}>
                  <Bell className="w-4 h-4 text-gray-400" />
                  <span>Notifications</span>
                </NavLink>
              </li>
              <li>
                <NavLink to="/tasks" className={navItemClass}>
                  <CheckSquare2 className="w-4 h-4 text-gray-400" />
                  <span>Tasks</span>
                </NavLink>
              </li>
              <li>
                <NavLink to="/deals" className={navItemClass}>
                  <BadgeDollarSign className="w-4 h-4 text-gray-400" />
                  <span>Deals</span>
                </NavLink>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-gray-400 mb-2">
              Records
            </p>
            <ul className="space-y-1">
              <li>
                <NavLink to="/contacts" className={navItemClass}>
                  <Users className="w-4 h-4 text-gray-400" />
                  <span className="flex-1">Contacts</span>
                  <span className="inline-flex items-center justify-center rounded-full bg-primary-100 text-[10px] font-semibold px-1.5 py-0.5 text-primary-700">
                    {contacts.length}
                  </span>
                </NavLink>
              </li>
              <li>
                <NavLink to="/analytics" className={navItemClass}>
                  <BarChart3 className="w-4 h-4 text-gray-400" />
                  <span>Analytics</span>
                </NavLink>
              </li>
              <li>
                <NavLink to="/companies" className={navItemClass}>
                  <Building2 className="w-4 h-4 text-gray-400" />
                  <span className="flex-1">Companies</span>
                  <span className="inline-flex items-center justify-center rounded-full bg-primary-100 text-[10px] font-semibold px-1.5 py-0.5 text-primary-700">
                    {companies.length}
                  </span>
                </NavLink>
              </li>
            </ul>
          </div>
        </div>

        <div className="space-y-2 text-xs text-gray-500 mt-4">
          <NavLink to="/settings" className={navItemClass}>
            <Settings className="w-3.5 h-3.5" />
            <span>Settings</span>
          </NavLink>
          <button className="w-full flex items-center gap-2 rounded-lg px-2 py-1.5 hover:bg-gray-50">
            <LifeBuoy className="w-3.5 h-3.5" />
            <span>Help &amp; Getting Started</span>
          </button>
        </div>
      </nav>
    </aside>
  );
};

export default Sidebar;
