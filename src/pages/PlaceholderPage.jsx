import React from "react";

const PlaceholderPage = ({ title }) => {
  return (
    <div className="p-6 h-full">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 h-full flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">{title}</h2>
          <p className="text-gray-500">This page is under construction.</p>
        </div>
      </div>
    </div>
  );
};

export default PlaceholderPage;
