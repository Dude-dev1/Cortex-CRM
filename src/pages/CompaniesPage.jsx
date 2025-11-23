import React, { useState } from "react";
import companies from "../mockCompanies.js";
import {
  ArrowUpDown,
  Filter,
  MoreHorizontal,
  Plus,
  Upload,
} from "lucide-react";

const statusStyles = {
  Active: "bg-green-50 text-green-700 border border-green-100",
};

const CompaniesPage = () => {
  const [activeTab, setActiveTab] = useState("All Companies");
  const [currentPage, setCurrentPage] = useState(1);
  const [menuOpen, setMenuOpen] = useState(null);
  const itemsPerPage = 7;

  const onTabChange = (tab) => {
    setActiveTab(tab);
    setCurrentPage(1);
  };

  const filteredCompanies = companies.filter((c) => {
    switch (activeTab) {
      case "All Companies":
        return true;
      case "Active":
        return c.status === "Active";
      default:
        return true;
    }
  });

  const totalItems = filteredCompanies.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const paginatedCompanies = filteredCompanies.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );
  const start = (currentPage - 1) * itemsPerPage + 1;
  const end = Math.min(currentPage * itemsPerPage, totalItems);

  return (
    <div className="p-6 h-full flex flex-col">
      <div className="flex-1 bg-white rounded-2xl shadow-sm border border-gray-200 flex flex-col overflow-hidden">
        <div className="p-5 border-b border-gray-100">
          {/* Header row */}
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-lg font-bold text-gray-900">Companies</h2>
            </div>

            <div className="flex items-center gap-3">
              <button className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-50 transition-colors">
                <Upload className="w-4 h-4 text-gray-500" />
                <span>Import / Export</span>
              </button>
              <button className="inline-flex items-center gap-2 rounded-lg bg-secondary-600 px-4 py-2 text-xs font-semibold text-white shadow-md shadow-secondary-200 hover:bg-secondary-700 transition-colors">
                <Plus className="w-4 h-4" />
                <span>Add Company</span>
              </button>
            </div>
          </div>

          {/* Tabs + search + controls */}
          <div className="inline-flex items-center p-1 bg-gray-50 rounded-lg border border-gray-100">
            {["All Companies", "Active"].map((tab) => (
              <button
                key={tab}
                onClick={() => onTabChange(tab)}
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

        {/* Table */}
        <div className="flex-1 overflow-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50/50 sticky top-0 z-10">
              <tr>
                <th className="py-3 px-4 text-[11px] font-semibold uppercase tracking-wide text-gray-400 border-b border-gray-100">
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      className="h-3.5 w-3.5 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                    />
                    <span>Company Name</span>
                  </div>
                </th>
                <th className="py-3 px-4 text-[11px] font-semibold uppercase tracking-wide text-gray-400 border-b border-gray-100">
                  Industry
                </th>
                <th className="py-3 px-4 text-[11px] font-semibold uppercase tracking-wide text-gray-400 border-b border-gray-100">
                  Location
                </th>
                <th className="py-3 px-4 text-[11px] font-semibold uppercase tracking-wide text-gray-400 border-b border-gray-100">
                  Employees
                </th>
                <th className="py-3 px-4 text-[11px] font-semibold uppercase tracking-wide text-gray-400 border-b border-gray-100">
                  Revenue
                </th>
                <th className="py-3 px-4 text-[11px] font-semibold uppercase tracking-wide text-gray-400 border-b border-gray-100 text-right pr-8">
                  Status
                </th>
                <th className="py-3 px-4 border-b border-gray-100 w-10"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {paginatedCompanies.map((company) => (
                <tr
                  key={company.name}
                  className="hover:bg-gray-50/80 transition-colors group"
                >
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        className="h-3.5 w-3.5 rounded border-gray-300 text-primary-600 focus:ring-primary-500 opacity-0 group-hover:opacity-100 transition-opacity"
                      />
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-100 to-blue-200 border border-white shadow-sm text-blue-600 flex items-center justify-center text-xs font-bold">
                          {company.name.charAt(0)}
                        </div>
                        <span className="font-medium text-xs text-gray-900">
                          {company.name}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-xs text-gray-500">
                    {company.industry}
                  </td>
                  <td className="py-3 px-4 text-xs text-gray-500">
                    {company.location}
                  </td>
                  <td className="py-3 px-4 text-xs text-gray-500 font-mono">
                    {company.employees.toLocaleString()}
                  </td>
                  <td className="py-3 px-4 text-xs text-gray-500">
                    {company.revenue}
                  </td>
                  <td className="py-3 px-4 text-right pr-8">
                    <span
                      className={`inline-flex items-center justify-center rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide ${
                        statusStyles[company.status]
                      }`}
                    >
                      {company.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <div className="relative">
                      <button
                        onClick={() =>
                          setMenuOpen(
                            menuOpen === company.name ? null : company.name
                          )
                        }
                        className="text-gray-400 hover:text-gray-600 p-1 rounded-full hover:bg-gray-100 transition-colors"
                      >
                        <MoreHorizontal className="w-4 h-4" />
                      </button>
                      {menuOpen === company.name && (
                        <div className="absolute right-0 top-full mt-1 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-50">
                          <button
                            className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                            onClick={() => {
                              console.log("View Details for", company.name);
                              setMenuOpen(null);
                            }}
                          >
                            View Details
                          </button>
                          <button
                            className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                            onClick={() => {
                              console.log("Edit for", company.name);
                              setMenuOpen(null);
                            }}
                          >
                            Edit
                          </button>
                          <button
                            className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                            onClick={() => {
                              console.log("Delete for", company.name);
                              setMenuOpen(null);
                            }}
                          >
                            Delete
                          </button>
                        </div>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer / pagination */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-gray-100 bg-white">
          <p className="text-xs text-gray-500">
            Showing{" "}
            <span className="font-semibold text-gray-900">
              {start.toString().padStart(2, "0")}
            </span>{" "}
            to{" "}
            <span className="font-semibold text-gray-900">
              {end.toString().padStart(2, "0")}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-gray-900">
              {totalItems.toString().padStart(2, "0")}
            </span>{" "}
            entries
          </p>

          <div className="flex items-center gap-2">
            <button
              className="px-3 py-1.5 rounded-lg border border-gray-200 text-xs font-medium text-gray-600 hover:bg-gray-50 transition-colors disabled:opacity-50"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(currentPage - 1)}
            >
              ← Previous
            </button>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
                .slice(0, totalPages)
                .map((num) => (
                  <button
                    key={num}
                    onClick={() => setCurrentPage(num)}
                    className={`w-7 h-7 rounded-lg text-xs font-medium flex items-center justify-center transition-colors ${
                      currentPage === num
                        ? "bg-primary-600 text-white shadow-sm"
                        : "text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    {num}
                  </button>
                ))}
            </div>
            <button
              className="px-3 py-1.5 rounded-lg border border-gray-200 text-xs font-medium text-gray-600 hover:bg-gray-50 transition-colors disabled:opacity-50"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(currentPage + 1)}
            >
              Next →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompaniesPage;
