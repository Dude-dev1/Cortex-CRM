import React from "react";
import logo from "../../assets/crm.avif";
import { NavLink } from "react-router-dom";
import { Bell, Settings } from "lucide-react";

const Header = () => {
  return (
    <header className="h-16 flex items-center justify-between px-6 border-b border-gray-100 bg-white shadow-sm z-10 relative">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <img src={logo} alt="Logo" className="w-8 h-8 rounded-lg" />
          <div>
            <p className="text-sm font-bold text-gray-900 tracking-tight">
              Cortex CRM
            </p>
            <p className="text-[10px] text-gray-500 uppercase tracking-wider font-medium">
              Workspace
            </p>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 px-3 py-1 text-[10px] font-medium text-gray-600 hover:bg-gray-50 transition-colors bg-white">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-success-500 shadow-[0_0_4px_rgba(34,197,94,0.4)]" />
          <span>All systems operational</span>
        </button>

        <div className="h-6 w-px bg-gray-200 mx-1"></div>

        <div className="flex items-center gap-1 text-gray-500">
          <NavLink to="/notifications">
            <button className="relative rounded-lg p-2 hover:bg-gray-50 hover:text-primary-600 transition-colors">
              <Bell className="w-4.5 h-4.5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-danger-500 border-2 border-white rounded-full"></span>
            </button>
          </NavLink>
          <NavLink to="/settings">
            <button className="rounded-lg p-2 hover:bg-gray-50 hover:text-primary-600 transition-colors">
              <Settings className="w-4.5 h-4.5" />
            </button>
          </NavLink>
        </div>
      </div>
    </header>
  );
};

export default Header;
