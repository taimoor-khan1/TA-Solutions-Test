const STORAGE_KEY = 'currency_conversion_history';

export const storageService = {
  getHistory() {
    try {
      const history = localStorage.getItem(STORAGE_KEY);
      return history ? JSON.parse(history) : [];
    } catch (error) {
      console.error('Error reading from localStorage:', error);
      return [];
    }
  },

  saveHistory(history) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
    } catch (error) {
      console.error('Error saving to localStorage:', error);
    }
  },

  addConversion(conversion) {
    const history = this.getHistory();
    const newEntry = {
      ...conversion,
      timestamp: new Date().toISOString(),
      id: Date.now().toString(),
    };
    history.unshift(newEntry);
    // Keep only last 100 conversions
    const limitedHistory = history.slice(0, 100);
    this.saveHistory(limitedHistory);
    return newEntry;
  },
};

