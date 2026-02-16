import api from './api';

const walletService = {
  getBalance: async () => {
    const response = await api.get('/wallet/balance');
    return response.data;
  },
  getTransactions: async () => {
    const response = await api.get('/wallet/transactions');
    return response.data;
  },
  fundStudent: async (studentId, amount) => {
    const response = await api.post('/sponsor/fund-wallet', { studentId, amount });
    return response.data;
  }
};

export default walletService;
