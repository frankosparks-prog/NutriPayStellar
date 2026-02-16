import React, { useEffect, useState } from "react";
import Card from "../../components/ui/Card";
import { Bell, Info, AlertTriangle } from "lucide-react";
import api from "../../services/api";

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await api.get("/notifications");
        setNotifications(data);
      } catch (err) {
        console.error("Failed to load notifications", err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) return <div className="text-white">Loading...</div>;

  return (
    <div className="fade-in space-y-6">
      <h1 className="text-3xl font-bold text-white tracking-tight">
        Notifications
      </h1>

      <div className="space-y-4">
        {notifications.map((notif, idx) => (
          <Card
            key={idx}
            className="bg-gray-900/40 relative overflow-hidden group"
          >
            <div
              className={`absolute left-0 top-0 bottom-0 w-1 ${
                notif.type === "transaction" ? "bg-cyan-500" : "bg-yellow-500"
              }`}
            ></div>
            <div className="flex items-start p-2">
              <div
                className={`mt-1 mr-4 p-2 rounded-full ${
                  notif.type === "transaction"
                    ? "bg-cyan-500/10 text-cyan-400"
                    : "bg-yellow-500/10 text-yellow-400"
                }`}
              >
                {notif.type === "transaction" ? (
                  <Info size={20} />
                ) : (
                  <AlertTriangle size={20} />
                )}
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <h3 className="text-lg font-medium text-white">
                    {notif.title}
                  </h3>
                  <span className="text-xs text-gray-500">
                    {new Date(notif.time).toLocaleString()}
                  </span>
                </div>
                <p className="text-gray-400 mt-1 text-sm">{notif.message}</p>
              </div>
            </div>
          </Card>
        ))}
        {notifications.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            <Bell size={48} className="mx-auto mb-4 opacity-50" />
            No new notifications
          </div>
        )}
      </div>
    </div>
  );
};

export default Notifications;
