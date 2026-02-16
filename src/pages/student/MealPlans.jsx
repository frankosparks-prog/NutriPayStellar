import React, { useEffect, useState } from "react";
import mealService from "../../services/mealService";
import MealCard from "../../components/cards/MealCard";
import Toast from "../../components/ui/Toast";

const MealPlans = () => {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    const loadPlans = async () => {
      try {
        const data = await mealService.getAllPlans();
        if (Array.isArray(data) && data.length) {
          const mapped = data.map((p) => ({
            _id: p._id,
            name: p.name,
            price: p.price,
            description: p.description,
            features: p.meals ? p.meals.map((m) => m.meal || m) : [],
            image: p.image || null,
          }));
          setPlans(mapped);
        } else {
          setPlans([]);
        }
      } catch (err) {
        console.error("Failed to load plans", err);
        setPlans([]);
      } finally {
        setLoading(false);
      }
    };

    loadPlans();
  }, []);

  const handleSubscribe = async (planId) => {
    try {
      await mealService.subscribe(planId);
      setToast({
        type: "success",
        message: "Successfully subscribed to plan!",
      });
    } catch (error) {
      console.error(error);
      setToast({
        type: "error",
        message: "Failed to subscribe. Check your balance.",
      });
    }
  };

  if (loading)
    return (
      <div className="text-white flex justify-center items-center h-full">
        Loading Plans...
      </div>
    );

  return (
    <div className="fade-in">
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">
            Select Your Fuel
          </h1>
          <p className="text-gray-400 mt-1">
            Choose a meal plan that fits your lifestyle and budget.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {plans.map((plan) => (
          <MealCard key={plan._id} plan={plan} onSubscribe={handleSubscribe} />
        ))}
        {plans.length === 0 && (
          <div className="col-span-full text-center py-12 text-gray-500">
            No meal plans available.
          </div>
        )}
      </div>
    </div>
  );
};

export default MealPlans;
