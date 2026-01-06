import { Controller, Get, Query, HttpException, HttpStatus } from '@nestjs/common';
import { CurrencyService } from './currency.service';

@Controller('api/currency')
export class CurrencyController {
  constructor(private readonly currencyService: CurrencyService) {}

  @Get('currencies')
  async getCurrencies() {
    try {
      return await this.currencyService.getCurrencies();
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to fetch currencies',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Get('latest')
  async getLatestRates(@Query('base') baseCurrency: string) {
    if (!baseCurrency) {
      throw new HttpException('Base currency is required', HttpStatus.BAD_REQUEST);
    }
    try {
      return await this.currencyService.getLatestRates(baseCurrency);
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to fetch latest rates',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Get('historical')
  async getHistoricalRates(
    @Query('base') baseCurrency: string,
    @Query('date') date: string,
  ) {
    if (!baseCurrency || !date) {
      throw new HttpException('Base currency and date are required', HttpStatus.BAD_REQUEST);
    }
    try {
      return await this.currencyService.getHistoricalRates(baseCurrency, date);
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to fetch historical rates',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Get('convert')
  async convertCurrency(
    @Query('amount') amount: string,
    @Query('from') fromCurrency: string,
    @Query('to') toCurrency: string,
    @Query('date') date?: string,
  ) {
    const amountNum = parseFloat(amount);
    if (isNaN(amountNum) || amountNum < 0) {
      throw new HttpException('Invalid amount', HttpStatus.BAD_REQUEST);
    }
    if (!fromCurrency || !toCurrency) {
      throw new HttpException('From and to currencies are required', HttpStatus.BAD_REQUEST);
    }
    try {
      return await this.currencyService.convertCurrency(
        amountNum,
        fromCurrency,
        toCurrency,
        date,
      );
    } catch (error) {
      throw new HttpException(
        error.message || 'Conversion failed',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}

