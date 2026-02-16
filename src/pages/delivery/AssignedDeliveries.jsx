import React, { useState, useEffect } from "react";
import orderService from "../../services/orderService";
import DeliveryCard from "../../components/cards/DeliveryCard";
import Toast from "../../components/ui/Toast";

const AssignedDeliveries = () => {
  const [deliveries, setDeliveries] = useState([]);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    const fetchDeliveries = async () => {
      try {
        const data = await orderService.getAssignedDeliveries();
        setDeliveries(data);
      } catch (err) {
        console.error("Failed to load deliveries", err);
      }
    };
    fetchDeliveries();
  }, []);

  const handleComplete = async (deliveryId) => {
    try {
      await orderService.completeDelivery(deliveryId);
      setDeliveries(deliveries.filter((d) => d._id !== deliveryId));
      setToast({ type: "success", message: "Delivery marked as complete!" });
    } catch (error) {
      setToast({ type: "error", message: "Failed to complete delivery." });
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
        Assigned Deliveries
      </h1>
      <p className="text-gray-400">Deliveries pending for today.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {deliveries.length > 0 ? (
          deliveries.map((delivery) => (
            <DeliveryCard
              key={delivery._id}
              delivery={delivery}
              onComplete={handleComplete}
            />
          ))
        ) : (
          <div className="col-span-full flex flex-col items-center justify-center py-12 text-gray-500">
            <p className="text-lg">No pending deliveries!</p>
            <p className="text-sm">Great job keeping up.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AssignedDeliveries;
