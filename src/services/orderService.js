import api from './api';

const orderService = {
  getVendorOrders: async () => {
    const response = await api.get('/vendor/orders');
    return response.data;
  },
  getAssignedDeliveries: async () => {
    const response = await api.get('/delivery/assigned');
    return response.data;
  },
  completeDelivery: async (deliveryId) => {
    const response = await api.post('/delivery/complete', { deliveryId });
    return response.data;
  },
  updateStatus: async (orderId, status) => {
    // Assuming we implement a specific route for this or reuse something
    const response = await api.put(`/vendor/orders/${orderId}`, { status });
    return response.data;
  }
};

export default orderService;
