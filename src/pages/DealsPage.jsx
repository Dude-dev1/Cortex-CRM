import React, { useState } from "react";
import { Plus, MoreVertical, DollarSign } from "lucide-react";
import Modal from "../components/ui/Modal";

const DealsPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newDeal, setNewDeal] = useState({
    name: "",
    value: "",
    stage: "New",
    company: "",
  });

  const stages = ["New", "Qualified", "Negotiation", "Won"];
  const [deals, setDeals] = useState([
    {
      id: 1,
      name: "SpaceX Enterprise License",
      value: "$120,000",
      stage: "Negotiation",
      company: "SpaceX",
    },
    {
      id: 2,
      name: "Q4 Marketing Partnership",
      value: "$45,000",
      stage: "Qualified",
      company: "Acme Corp",
    },
    {
      id: 3,
      name: "Start-up Plan Upgrade",
      value: "$5,000",
      stage: "New",
      company: "TechFlow",
    },
    {
      id: 4,
      name: "Global Expansion Contract",
      value: "$250,000",
      stage: "Won",
      company: "Globex",
    },
    {
      id: 5,
      name: "Consulting Services",
      value: "$15,000",
      stage: "Qualified",
      company: "ConsultCo",
    },
  ]);

  return (
    <div className="p-6 h-full overflow-x-auto">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Deals Pipeline</h2>
          <p className="text-sm text-gray-500">Track your opportunities.</p>
        </div>
        <button
          className="inline-flex items-center gap-2 rounded-lg bg-slate-400 px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-slate-600"
          onClick={() => setIsModalOpen(true)}
        >
          <Plus className="w-4 h-4" />
          <span>Add Deal</span>
        </button>
      </div>

      <div className="flex gap-6 h-[calc(100%-4rem)] min-w-[1000px]">
        {stages.map((stage) => (
          <div
            key={stage}
            className="flex-1 flex flex-col bg-gray-50/50 rounded-xl border border-gray-200/60"
          >
            <div className="p-4 border-b border-gray-100 flex justify-between items-center">
              <h3 className="font-semibold text-gray-700 text-sm uppercase tracking-wide">
                {stage}
              </h3>
              <span className="bg-white px-2 py-0.5 rounded-md text-xs font-bold text-gray-500 border border-gray-100 shadow-sm">
                {deals.filter((d) => d.stage === stage).length}
              </span>
            </div>
            <div className="p-3 space-y-3 overflow-y-auto flex-1">
              {deals
                .filter((d) => d.stage === stage)
                .map((deal) => (
                  <div
                    key={deal.id}
                    className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-all cursor-pointer group"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-[10px] font-medium text-gray-400 uppercase tracking-wider">
                        {deal.company}
                      </span>
                      <button className="text-gray-300 hover:text-gray-600 opacity-0 group-hover:opacity-100 transition-opacity">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </div>
                    <h4 className="font-bold text-gray-900 text-sm mb-3">
                      {deal.name}
                    </h4>
                    <div className="flex items-center gap-1 text-success-600 font-bold text-sm bg-success-50 w-fit px-2 py-1 rounded">
                      <DollarSign className="w-3.5 h-3.5" />
                      {deal.value}
                    </div>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Add New Deal"
        onConfirm={() => {
          if (newDeal.name && newDeal.value && newDeal.company) {
            const newId = Math.max(...deals.map((d) => d.id)) + 1;
            setDeals([...deals, { ...newDeal, id: newId }]);
            setIsModalOpen(false);
            setNewDeal({ name: "", value: "", stage: "New", company: "" });
          }
        }}
        confirmText="Add Deal"
      >
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Deal Name
            </label>
            <input
              type="text"
              value={newDeal.name}
              onChange={(e) => setNewDeal({ ...newDeal, name: e.target.value })}
              className="mt-1 block p-4 w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              placeholder="Enter deal name"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Value
            </label>
            <input
              type="text"
              value={newDeal.value}
              onChange={(e) =>
                setNewDeal({ ...newDeal, value: e.target.value })
              }
              className="mt-1 block p-4 w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              placeholder="e.g. $10,000"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Company
            </label>
            <input
              type="text"
              value={newDeal.company}
              onChange={(e) =>
                setNewDeal({ ...newDeal, company: e.target.value })
              }
              className="mt-1 block p-4 w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              placeholder="Enter company name"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Stage
            </label>
            <select
              value={newDeal.stage}
              onChange={(e) =>
                setNewDeal({ ...newDeal, stage: e.target.value })
              }
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
            >
              {stages.map((stage) => (
                <option key={stage} value={stage}>
                  {stage}
                </option>
              ))}
            </select>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default DealsPage;
