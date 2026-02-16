import React, { useState, useEffect } from "react";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import Toast from "../../components/ui/Toast";
import { Check, X, ClipboardList } from "lucide-react";
import api from "../../services/api";

const Approvals = () => {
  const [pendingItems, setPendingItems] = useState([]);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await api.get("/admin/pending");
        const items = [];
        data.vendors.forEach((v) =>
          items.push({
            id: v._id,
            type: "vendor",
            name: v.user.name || v.user.email,
            description: v.user.email,
            date: v.createdAt,
          }),
        );
        data.mealPlans.forEach((p) =>
          items.push({
            id: p._id,
            type: "mealplan",
            name: p.name,
            description: p.description,
            date: p.createdAt,
          }),
        );
        setPendingItems(items);
      } catch (err) {
        console.error("Failed to load pending items", err);
      }
    };
    load();
  }, []);

  const handleApprove = async (item) => {
    try {
      if (item.type === "mealplan") {
        await api.post("/admin/approve/mealplan", {
          planId: item.id,
          status: "approved",
        });
      } else if (item.type === "vendor") {
        await api.post("/admin/approve/vendor", {
          vendorId: item.id,
          status: "approved",
        });
      }
      setPendingItems(pendingItems.filter((i) => i.id !== item.id));
      setToast({ type: "success", message: "Item approved successfully." });
    } catch (err) {
      console.error(err);
      setToast({ type: "error", message: "Failed to approve item." });
    }
  };

  const handleReject = async (item) => {
    try {
      if (item.type === "mealplan") {
        await api.post("/admin/approve/mealplan", {
          planId: item.id,
          status: "rejected",
        });
      } else if (item.type === "vendor") {
        await api.post("/admin/approve/vendor", {
          vendorId: item.id,
          status: "rejected",
        });
      }
      setPendingItems(pendingItems.filter((i) => i.id !== item.id));
      setToast({ type: "info", message: "Item rejected." });
    } catch (err) {
      console.error(err);
      setToast({ type: "error", message: "Failed to reject item." });
    }
  };

  return (
    <div className="fade-in space-y-6">
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      <h1 className="text-3xl font-bold text-white tracking-tight">
        Pending Approvals
      </h1>

      <div className="space-y-4">
        {pendingItems.length > 0 ? (
          pendingItems.map((item) => (
            <Card
              key={item.id}
              className="flex flex-col md:flex-row justify-between items-start md:items-center p-6 bg-gray-900/60 border border-gray-800"
            >
              <div className="flex items-start mb-4 md:mb-0">
                <div className="p-3 bg-blue-500/20 rounded-xl mr-4 text-blue-400">
                  <ClipboardList size={24} />
                </div>
                <div>
                  <div className="flex items-center mb-1">
                    <h3 className="text-xl font-bold text-white mr-3">
                      {item.type}
                    </h3>
                    <span className="text-sm text-gray-500">{item.date}</span>
                  </div>
                  <h4 className="text-lg text-cyan-400 font-medium">
                    {item.name}
                  </h4>
                  <p className="text-gray-400 mt-1">{item.description}</p>
                </div>
              </div>
              <div className="flex space-x-3 w-full md:w-auto">
                <button
                  onClick={() => handleReject(item.id)}
                  className="flex-1 md:flex-none px-4 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-lg flex items-center justify-center transition-colors"
                >
                  <X size={18} className="mr-2" /> Reject
                </button>
                <button
                  onClick={() => handleApprove(item.id)}
                  className="flex-1 md:flex-none px-4 py-2 bg-green-500/10 hover:bg-green-500/20 text-green-400 rounded-lg flex items-center justify-center transition-colors"
                >
                  <Check size={18} className="mr-2" /> Approve
                </button>
              </div>
            </Card>
          ))
        ) : (
          <div className="text-center py-16 text-gray-500 bg-gray-900/40 rounded-xl border border-gray-800 border-dashed">
            Currently no items pending approval.
          </div>
        )}
      </div>
    </div>
  );
};

export default Approvals;
