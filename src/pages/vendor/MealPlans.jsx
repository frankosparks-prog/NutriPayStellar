import React, { useState, useEffect } from "react";
import mealService from "../../services/mealService";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import Modal from "../../components/ui/Modal";
import Toast from "../../components/ui/Toast";
import { Plus, Edit, Trash2, Utensils } from "lucide-react";

const MealPlans = () => {
  const [plans, setPlans] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    description: "",
    features: "", // comma separated for simplicity
  });

  useEffect(() => {
    const fetchPlans = async () => {
      try {
        const data = await mealService.getVendorPlans();
        setPlans(
          data.map((p) => ({
            ...p,
            features: p.meals ? p.meals.map((m) => m.meal || m) : [],
          })),
        );
      } catch (err) {
        console.error("Failed to load vendor plans", err);
      }
    };
    fetchPlans();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const planPayload = {
        name: formData.name,
        price: Number(formData.price),
        description: formData.description,
        meals: formData.features.split(",").map((f) => ({ meal: f.trim() })),
      };
      await mealService.createPlan(planPayload);
      setToast({ type: "success", message: "Meal Plan Created Successfully!" });
      setIsModalOpen(false);
      // refresh
      const data = await mealService.getVendorPlans();
      setPlans(
        data.map((p) => ({
          ...p,
          features: p.meals ? p.meals.map((m) => m.meal || m) : [],
        })),
      );
    } catch (error) {
      setToast({ type: "error", message: "Failed to create plan." });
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

      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-white tracking-tight">
          Manage Meal Plans
        </h1>
        <Button onClick={() => setIsModalOpen(true)}>
          <Plus size={20} className="mr-2" />
          Create New Plan
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {plans.map((plan) => (
          <Card
            key={plan._id}
            className="relative group hover:border-cyan-500/50 transition-colors"
          >
            <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity flex space-x-2">
              <button className="p-2 bg-gray-800 rounded-full hover:bg-blue-600/20 hover:text-blue-400 transition-colors">
                <Edit size={16} />
              </button>
              <button className="p-2 bg-gray-800 rounded-full hover:bg-red-600/20 hover:text-red-400 transition-colors">
                <Trash2 size={16} />
              </button>
            </div>

            <div className="flex items-center mb-4">
              <div className="p-3 bg-orange-500/10 rounded-xl mr-4">
                <Utensils className="text-orange-400" size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">{plan.name}</h3>
                <span className="text-cyan-400 font-bold">
                  {plan.price} XLM
                </span>
              </div>
            </div>
            <p className="text-gray-400 text-sm mb-4">{plan.description}</p>
            <div className="flex flex-wrap gap-2">
              {plan.features.map((feature, idx) => (
                <span
                  key={idx}
                  className="px-2 py-1 bg-gray-800 rounded text-xs text-gray-300"
                >
                  {feature}
                </span>
              ))}
            </div>
          </Card>
        ))}
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Create New Meal Plan"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Plan Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <Input
            label="Price (XLM)"
            name="price"
            type="number"
            value={formData.price}
            onChange={handleChange}
            required
          />
          <div className="mb-4">
            <label className="block text-cyan-300 text-sm font-bold mb-2 tracking-wider uppercase">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="w-full bg-gray-900/50 text-white border border-gray-700 rounded-lg px-4 py-3 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-colors"
              rows="3"
            ></textarea>
          </div>
          <Input
            label="Features (comma separated)"
            name="features"
            value={formData.features}
            onChange={handleChange}
            placeholder="e.g. Lunch, Drink, Delivery"
          />

          <div className="flex justify-end pt-4">
            <Button
              variant="secondary"
              onClick={() => setIsModalOpen(false)}
              className="mr-3"
              type="button"
            >
              Cancel
            </Button>
            <Button type="submit">Create Plan</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default MealPlans;
