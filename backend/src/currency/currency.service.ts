import { Injectable } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class CurrencyService {
  private readonly apiKey = '4E0VK7BnkdeUuh1vegAt808v2IUjzUR6lxcvBMT2';
  private readonly baseUrl = 'https://api.freecurrencyapi.com/v1';

  async getCurrencies(): Promise<any> {
    try {
      const response = await axios.get(`${this.baseUrl}/currencies`, {
        params: {
          apikey: this.apiKey,
        },
      });
      return response.data;
    } catch (error) {
      throw new Error('Failed to fetch currencies');
    }
  }

  async getLatestRates(baseCurrency: string): Promise<any> {
    try {
      const response = await axios.get(`${this.baseUrl}/latest`, {
        params: {
          apikey: this.apiKey,
          base_currency: baseCurrency,
        },
      });
      return response.data;
    } catch (error) {
      throw new Error('Failed to fetch latest exchange rates');
    }
  }

  async getHistoricalRates(baseCurrency: string, date: string): Promise<any> {
    try {
      const response = await axios.get(`${this.baseUrl}/historical`, {
        params: {
          apikey: this.apiKey,
          base_currency: baseCurrency,
          date: date,
        },
      });
      return response.data;
    } catch (error) {
      throw new Error('Failed to fetch historical exchange rates');
    }
  }

  async convertCurrency(
    amount: number,
    fromCurrency: string,
    toCurrency: string,
    date?: string,
  ): Promise<any> {
    try {
      let rates;
      
      if (date) {
        const historicalData = await this.getHistoricalRates(fromCurrency, date);
        rates = historicalData.data;
      } else {
        const latestData = await this.getLatestRates(fromCurrency);
        rates = latestData.data;
      }

      const rate = rates[toCurrency];
      if (!rate) {
        throw new Error(`Exchange rate not found for ${toCurrency}`);
      }

      const convertedAmount = amount * rate;

      return {
        amount,
        fromCurrency,
        toCurrency,
        rate,
        convertedAmount,
        date: date || new Date().toISOString().split('T')[0],
      };
    } catch (error) {
      throw new Error(`Failed to convert currency: ${error.message}`);
    }
  }
}

