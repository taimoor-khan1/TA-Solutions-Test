import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api/currency';

export const currencyService = {
  async getCurrencies() {
    try {
      const response = await axios.get(`${API_BASE_URL}/currencies`);
      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || error.message || 'Failed to fetch currencies';
      throw new Error(message);
    }
  },

  async convertCurrency(amount, fromCurrency, toCurrency, date = null) {
    try {
      const params = {
        amount: amount.toString(),
        from: fromCurrency,
        to: toCurrency,
      };
      
      if (date) {
        params.date = date;
      }
      
      const response = await axios.get(`${API_BASE_URL}/convert`, { params });
      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || error.message || 'Conversion failed';
      throw new Error(message);
    }
  },
};

