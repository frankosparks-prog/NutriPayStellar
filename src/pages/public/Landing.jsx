import React, { useEffect, useState } from "react";
import mealService from "../../services/mealService";

const Hero = () => (
  <section className="bg-gradient-to-r from-yellow-400 via-red-300 to-pink-400 text-gray-900 py-16">
    <div className="max-w-6xl mx-auto px-4 text-center">
      <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
        NutriPay — Meal subscriptions for students
      </h1>
      <p className="text-lg md:text-xl mb-6">
        Reliable, cashless meals with sponsor funding and vendor automation.
      </p>
      <div className="flex justify-center">
        <a
          href="/login"
          className="bg-white text-gray-900 font-semibold px-6 py-3 rounded-lg shadow"
        >
          Get Started
        </a>
      </div>
    </div>
  </section>
);

const PlanCard = ({ plan }) => (
  <div className="bg-white rounded-lg shadow-md overflow-hidden">
    <img
      src={
        plan.image ||
        "https://images.unsplash.com/photo-1604908177522-0c7f9c5f3f6a?auto=format&fit=crop&w=800&q=60"
      }
      alt={plan.name}
      className="w-full h-40 object-cover"
    />
    <div className="p-4">
      <h3 className="font-semibold text-lg">{plan.name}</h3>
      <p className="text-sm text-gray-600 mt-2">
        {plan.description || "Delicious meals crafted by local vendors."}
      </p>
      <div className="mt-4 flex items-center justify-between">
        <span className="text-xl font-bold">₦{plan.price}</span>
        <button className="bg-green-600 text-white px-3 py-1 rounded">
          Subscribe
        </button>
      </div>
    </div>
  </div>
);

const Landing = () => {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await mealService.getAllPlans();
        setPlans(data);
      } catch (err) {
        console.error("Failed to load plans", err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Hero />
      <main className="max-w-6xl mx-auto px-4 py-10">
        <h2 className="text-2xl font-semibold mb-6">Popular Meal Plans</h2>
        {loading ? (
          <p>Loading meal plans...</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {plans.length ? (
              plans.map((p) => <PlanCard key={p._id} plan={p} />)
            ) : (
              <div className="text-center col-span-full">
                No approved meal plans yet.
              </div>
            )}
          </div>
        )}

        <section className="mt-12 bg-white rounded-lg p-6 shadow">
          <h3 className="text-xl font-semibold mb-2">About NutriPay</h3>
          <p className="text-gray-700">
            NutriPay connects students, sponsors and vendors — powered by
            Stellar for secure, auditable payments and automated daily
            deductions. Vendors get accurate demand forecasts; students enjoy
            hassle-free meals.
          </p>
        </section>
      </main>
    </div>
  );
};

export default Landing;
