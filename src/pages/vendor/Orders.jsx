import React, { useState, useEffect } from "react";
import orderService from "../../services/orderService";
import OrderCard from "../../components/cards/OrderCard";
import Toast from "../../components/ui/Toast";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [filter, setFilter] = useState("active");
  const [toast, setToast] = useState(null);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const data = await orderService.getVendorOrders();
        setOrders(data);
      } catch (err) {
        console.error("Failed to load orders", err);
      }
    };
    fetchOrders();
  }, []);

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await orderService.updateStatus(orderId, newStatus);
      setOrders(
        orders.map((o) =>
          o._id === orderId ? { ...o, status: newStatus } : o,
        ),
      );
      setToast({ type: "success", message: `Order marked as ${newStatus}` });
    } catch (error) {
      console.error(error);
      setToast({ type: "error", message: "Failed to update order status." });
    }
  };

  const filteredOrders = orders.filter((order) => {
    if (filter === "active")
      return ["pending", "preparing", "ready"].includes(order.status);
    if (filter === "completed")
      return ["delivered", "cancelled"].includes(order.status);
    return true;
  });

  return (
    <div className="fade-in space-y-6">
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-white tracking-tight">
          Incoming Orders
        </h1>
        <div className="flex bg-gray-800 rounded-lg p-1">
          <button
            onClick={() => setFilter("active")}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${filter === "active" ? "bg-cyan-600 text-white shadow-lg" : "text-gray-400 hover:text-white"}`}
          >
            Active
          </button>
          <button
            onClick={() => setFilter("completed")}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${filter === "completed" ? "bg-cyan-600 text-white shadow-lg" : "text-gray-400 hover:text-white"}`}
          >
            Completed
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredOrders.length > 0 ? (
          filteredOrders.map((order) => (
            <OrderCard
              key={order._id}
              order={order}
              onStatusChange={handleStatusChange}
            />
          ))
        ) : (
          <div className="col-span-full text-center py-12 text-gray-500">
            No orders found in this category.
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;
