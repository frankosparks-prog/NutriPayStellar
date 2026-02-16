import api from './api';

const mealService = {
  getAllPlans: async () => {
    const response = await api.get('/mealplans'); // public approved meal plans
    return response.data;
  },
  createPlan: async (planData) => {
    const response = await api.post('/vendor/mealplans', planData);
    return response.data;
  },
  getVendorPlans: async () => {
    const response = await api.get('/vendor/mealplans');
    return response.data;
  },
  subscribe: async (planId) => {
    const response = await api.post('/student/select-plan', { planId });
    return response.data;
  },
  optOut: async () => {
    const response = await api.post('/student/opt-out');
    return response.data;
  }
};

export default mealService;
