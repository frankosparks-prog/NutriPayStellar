import React, { useEffect, useState } from "react";
import Card from "../../components/ui/Card";
import { Calendar, Clock, MapPin } from "lucide-react";
import api from "../../services/api";

const DeliverySchedule = () => {
  const [schedule, setSchedule] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await api.get("/student/schedule");
        setSchedule(
          data.map((d, idx) => ({
            id: d._id || idx,
            day: new Date(d.scheduledDate).toLocaleDateString(),
            meal:
              d.items && d.items.length
                ? d.items.map((i) => i.name).join(", ")
                : "Meal",
            time: new Date(d.scheduledDate).toLocaleTimeString(),
            location: d.location || "Campus",
            status: d.status,
          })),
        );
      } catch (err) {
        console.error("Failed to load schedule", err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) return <div className="text-white">Loading schedule...</div>;

  return (
    <div className="fade-in space-y-6">
      <h1 className="text-3xl font-bold text-white tracking-tight">
        Weekly Delivery Schedule
      </h1>

      <div className="grid gap-4">
        {schedule.map((item) => (
          <Card
            key={item.id}
            className="flex flex-col md:flex-row items-start md:items-center justify-between p-4 bg-gray-900/40 border border-gray-800 hover:border-gray-700 transition-colors"
          >
            <div className="flex items-center mb-4 md:mb-0">
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center mr-4 ${
                  item.status === "delivered"
                    ? "bg-green-500/10 text-green-400"
                    : "bg-blue-500/10 text-blue-400"
                }`}
              >
                <Calendar size={24} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">{item.day}</h3>
                <div className="text-gray-400 text-sm">{item.meal}</div>
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-4 md:gap-8 text-sm text-gray-300">
              <div className="flex items-center">
                <Clock size={16} className="mr-2 text-gray-500" />
                {item.time}
              </div>
              <div className="flex items-center">
                <MapPin size={16} className="mr-2 text-gray-500" />
                {item.location}
              </div>
              <div className="flex items-center">
                <span
                  className={`px-2 py-1 rounded text-xs font-medium border ${
                    item.status === "delivered"
                      ? "bg-green-500/10 text-green-400 border-green-500/20"
                      : "bg-yellow-500/10 text-yellow-400 border-yellow-500/20"
                  }`}
                >
                  {item.status}
                </span>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default DeliverySchedule;
